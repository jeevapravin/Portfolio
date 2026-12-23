import { twoline2satrec, propagate, eciToEcf, ecfToLookAngles, gstime } from 'satellite.js'
const rad = Math.PI / 180
const site = { latitude: 13.083 * rad, longitude: 80.27 * rad, height: 0.01 }
const day = 86400000
export function passes(data: string, now = Date.now()) {
  const [l1, l2] = data.trim().split(/\r?\n/)
  if (!l1?.startsWith('1 25544') || !l2?.startsWith('2 25544')) return null
  const orbit = twoline2satrec(l1, l2)
  const epoch = (orbit.jdsatepoch - 2440587.5) * day
  if (!Number.isFinite(epoch) || Math.abs(now - epoch) > 4 * day) return null
  const peaks: { at: number; elevation: number; bearing: string }[] = []
  let peak = 0,
    at = 0,
    az = 0
  // Geometric passes, not optical visibility. Keep the first three culminations above 10°.
  for (let t = Math.floor(now / 15000) * 15000 - 600000; t < now + day * 2; t += 15000) {
    const date = new Date(t)
    const state = propagate(orbit, date)
    if (!state) return null
    const look = ecfToLookAngles(site, eciToEcf(state.position, gstime(date)))
    if (look.elevation > peak) {
      peak = look.elevation
      at = t
      az = look.azimuth
    }
    if (look.elevation <= 0 && peak) {
      if (peak >= 10 * rad && at >= now)
        peaks.push({
          at,
          elevation: Math.round(peak / rad),
          bearing: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.round(az / rad / 45) % 8],
        })
      if (peaks.length === 3) break
      peak = 0
    }
  }
  return { epoch, peaks }
}
