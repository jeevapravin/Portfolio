import type { IncomingMessage, ServerResponse } from 'node:http'
import { get } from 'node:https'

// One fixed upstream shared by local preview and production. Visitors never
// supply request parameters. Keep one in-flight request per server instance.
const feed = 'https://celestrak.org/NORAD/elements/gp.php?CATNR=25544&FORMAT=TLE'
let cached = '',
  retryAt = 0,
  pending: Promise<void> | undefined
function refresh() {
  return new Promise<void>((resolve, reject) => {
    const request = get(feed, { family: 4, signal: AbortSignal.timeout(32000) }, (response) => {
      if (response.statusCode !== 200) {
        response.resume()
        reject(new Error('Orbit feed unavailable'))
        return
      }
      let data = ''
      response.setEncoding('ascii')
      response.on('error', reject)
      response.on('data', (chunk) => {
        data += chunk
        if (data.length > 2048) response.destroy(new Error('Unexpected orbit response'))
      })
      response.on('end', () => {
        const lines = data.trim().split(/\r?\n/).slice(-2)
        if (
          lines.length !== 2 ||
          !lines.every((l, i) => l.length === 69 && l.startsWith(i + 1 + ' 25544'))
        ) {
          reject(new Error('Invalid orbit'))
          return
        }
        cached = lines.join('\n')
        retryAt = Date.now() + 4 * 3600000
        resolve()
      })
    })
    request.on('error', reject)
  })
}
export default async function orbit(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'GET') {
    res.writeHead(405).end()
    return
  }
  if (Date.now() > retryAt) {
    pending ??= refresh()
      .catch(() => {
        retryAt = Date.now() + 300000
      })
      .finally(() => {
        pending = undefined
      })
    await pending
  }
  res.setHeader('Content-Type', 'text/plain')
  res.setHeader('Cache-Control', cached ? 'public, s-maxage=14400, max-age=3600' : 'no-store')
  res.writeHead(cached ? 200 : 503).end(cached)
}
