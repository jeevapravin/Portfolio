import type { IncomingMessage, ServerResponse } from 'node:http'
import { email } from '../src/data.js'

const limits = new Map<string, { until: number; count: number }>()
function limited(key: string, max: number) {
  const now = Date.now()
  for (const [k, v] of limits) if (v.until <= now) limits.delete(k)
  const entry = limits.get(key) ?? { until: now + 60000, count: 0 }
  if (limits.size >= 3000 && !limits.has(key)) return true
  limits.set(key, entry)
  return ++entry.count > max
}
async function parse(req: IncomingMessage & { body?: unknown }) {
  let body = req.body
  if (body === undefined) {
    let bytes = 0
    const chunks: Buffer[] = []
    for await (const chunk of req) {
      bytes += chunk.length
      if (bytes > 16384) throw Error()
      chunks.push(chunk)
    }
    body = Buffer.concat(chunks).toString()
  }
  if (typeof body === 'string') body = JSON.parse(body)
  if (
    !body ||
    typeof body !== 'object' ||
    Array.isArray(body) ||
    JSON.stringify(body).length > 16384
  )
    throw Error()
  return body as Record<string, unknown>
}
const getText = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
export function handler(route: 'contact') {
  return async (req: IncomingMessage, res: ServerResponse) => {
    const send = (code: number, obj: object) => {
      res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify(obj))
    }
    if (req.method !== 'POST') return send(405, { error: 'POST required.' })
    if (req.headers['sec-fetch-site'] === 'cross-site')
      return send(403, { error: 'Cross-site request rejected.' })
    if (req.headers['content-type']?.split(';')[0].trim() !== 'application/json')
      return send(415, { error: 'JSON required.' })
    const address = process.env.VERCEL
      ? (req.headers['x-vercel-forwarded-for'] ?? req.headers['x-forwarded-for'])
      : req.socket.remoteAddress
    if (limited(route + String(address).split(',')[0], 5))
      return send(429, { error: 'Please wait a minute before trying again.' })
    const body = await parse(req).catch(() => null)
    if (!body || body.website) return send(400, { error: 'Invalid request.' })
    const message = getText(body.message)
    if (!message || message.length > 3000)
      return send(400, { error: 'Please check your message length.' })
    const post = (url: string, headers: Record<string, string>, payload: object) =>
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(18000),
      })
    try {
      const name = getText(body.name),
        reply = getText(body.email)
      if (
        !name ||
        name.length > 80 ||
        /[\r\n]/.test(name) ||
        reply.length > 254 ||
        !/^\S+@[^\s@]+\.[^\s@]+$/.test(reply) ||
        /[<>,;]|@.*@/.test(reply)
      )
        return send(400, { error: 'Check your name and email.' })
      const key = process.env.RESEND_API_KEY
      if (!key) return send(503, { fallback: true })
      const response = await post(
        'https://api.resend.com/emails',
        { Authorization: 'Bearer ' + key },
        {
          from: process.env.RESEND_FROM || 'JP Portfolio <onboarding@resend.dev>',
          to: email,
          reply_to: reply,
          subject: 'Portfolio letter from ' + name,
          text: message + '\n\n' + name + ' · ' + reply,
        },
      )
      const receipt = response.ok ? await response.json() : null
      return typeof receipt?.id === 'string' && receipt.id.trim()
        ? send(200, { success: true })
        : send(502, { fallback: true })
    } catch {
      /* Never return provider error details. */
    }
    send(502, { error: 'The service is unavailable.' })
  }
}
