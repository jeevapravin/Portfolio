import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'

const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
})
const { handler } = await vite.ssrLoadModule('/server/handler.ts')
after(() => vite.close())
delete process.env.RESEND_API_KEY
delete process.env.VERCEL
let requests = 0
const afterMock = []
globalThis.fetch = async (url, init) => {
  requests++
  afterMock.push(JSON.parse(init.body))
  if (url.includes('resend.com')) return Response.json({ id: 'test' })
  return Response.json({ candidates: [{ content: { parts: [{ text: 'Sample answer' }] } }] })
}
let counter = 0
async function run(route, body, ip = 'test-' + counter++, extra = {}) {
  let code
  let result
  await handler(route)(
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body,
      socket: { remoteAddress: ip },
      ...extra,
    },
    {
      writeHead(status) {
        code = status
      },
      end(payload) {
        result = JSON.parse(payload)
      },
    },
  )
  return { code, result }
}
const valid = { name: 'Local test', email: 'example@example.com', message: 'A test' }
test('Reject improper method, type, body, cross-site POST and spam', async () => {
  assert.equal((await run('contact', valid, undefined, { method: 'GET' })).code, 405)
  assert.equal((await run('contact', valid, undefined, { headers: {} })).code, 415)
  assert.equal(
    (await run('contact', valid, undefined, { headers: { 'sec-fetch-site': 'cross-site' } })).code,
    403,
  )
  for (const input of [
    '{',
    null,
    { ...valid, email: 'bad' },
    { ...valid, name: 'a\nb' },
    { ...valid, website: 'bot' },
    { ...valid, message: ' '.repeat(12) },
    { ...valid, message: 'x'.repeat(3001) },
  ])
    assert.equal((await run('contact', input)).code, 400)
  assert.equal(requests, 0)
})
test('Missing secrets never report a successful delivery', async () => {
  assert.deepEqual(await run('contact', valid), { code: 503, result: { fallback: true } })
  assert.equal(requests, 0)
})
test('Per-address limit caps contact submissions', async () => {
  for (let i = 0; i < 5; i++) assert.equal((await run('contact', valid, 'same')).code, 503)
  assert.equal((await run('contact', valid, 'same')).code, 429)
})
test('Resend receives a plain-text message and verified recipient', async () => {
  process.env.RESEND_API_KEY = 'mock'
  assert.equal((await run('contact', valid)).result.success, true)
  assert.equal(afterMock[0].reply_to, valid.email)
  assert.equal(afterMock[0].html, undefined)
  assert.equal(afterMock[0].to, 'jeevapravinhere@gmail.com')
  globalThis.fetch = async () => Response.json({})
  assert.equal((await run('contact', valid)).code, 502)
  globalThis.fetch = async () => Response.json({ error: 'private' }, { status: 403 })
  assert.deepEqual((await run('contact', valid)).result, { fallback: true })
})
