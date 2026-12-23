import { useEffect, useState } from 'react'
import type { passes } from './passes'
const fallback = `1 25544U 98067A   26356.73675628  .00005924  00000+0  11184-3 0  9993
2 25544  51.6327  86.8760 0006763 156.4419 203.6881 15.49958811600985
`
const nasa = 'https://science.nasa.gov/specials/apps/voyager-vital-signs/table/'
const orbitLink = 'https://celestrak.org/NORAD/elements/gp.php?CATNR=25544&FORMAT=TLE'
const local = (time: number) =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(time)
function Station() {
  const [data, set] = useState<ReturnType<typeof passes>>()
  useEffect(() => {
    let live = true
    async function refresh() {
      const { passes } = await import('./passes').catch(() => ({ passes: () => null }))
      if (!live) return
      set(passes(fallback))
      try {
        const response = await fetch('/api/orbit', { signal: AbortSignal.timeout(36000) })
        if (response.ok) {
          const result = passes(await response.text())
          if (live && result) set(result)
        }
      } catch {
        /* Leave the dated local prediction or unavailable state. */
      }
    }
    void refresh()
    const timer = setInterval(refresh, 300000)
    return () => {
      live = false
      clearInterval(timer)
    }
  }, [])
  return (
    <div className="passes">
      <b>ISS over Chennai · IST</b>
      {data === undefined ? (
        'Calculating…'
      ) : data ? (
        <>
          {data.peaks.map((p) => (
            <div key={p.at}>
              <time>{local(p.at)}</time>
              <strong>
                {p.elevation}° {p.bearing}
              </strong>
            </div>
          ))}
          {!data.peaks.length && 'No peaks above 10° within 48 hours.'}
          <small>
            Predicted peaks, visibility varies. <a href={orbitLink}>CelesTrak ↗</a> · orbit from{' '}
            {local(data.epoch)} IST
          </small>
        </>
      ) : (
        <small>
          Fresh orbit unavailable. <a href="https://spotthestation.nasa.gov/">Check NASA ↗</a>
        </small>
      )}
    </div>
  )
}
function Voyager({ paused }: { paused: boolean }) {
  const [sent, start] = useState(0)
  const [fraction, set] = useState(0)
  useEffect(() => {
    if (!sent) return
    if (paused) {
      set(1)
      return
    }
    const timer = setInterval(() => {
      const t = Math.min(1, (performance.now() - sent) / 6000)
      set(t)
      if (t === 1) clearInterval(timer)
    }, 50)
    return () => clearInterval(timer)
  }, [paused, sent])
  const duration = Math.round(1443 * fraction)
  return (
    <div className="transmit">
      <b>Earth → Voyager 1</b>
      <div className="radio">
        <i style={{ left: fraction * 100 + '%' }} />
      </div>
      <button
        onClick={() => {
          set(0)
          start(performance.now())
        }}
      >
        {!sent ? 'Send a signal' : fraction === 1 ? 'Received · Replay' : 'In flight'} ↗
      </button>{' '}
      {Math.floor(duration / 60)}h {duration % 60}m
      <small>
        One-way simulation · 24h 03m in {paused ? 'one step' : '6 seconds'}.{' '}
        <a href={nasa}>NASA snapshot, Dec 2026 ↗</a>
      </small>
    </div>
  )
}
export function Sky({
  paused,
  mode,
  choose,
}: {
  paused: boolean
  mode: number
  choose: (v: number) => void
}) {
  return (
    <div className="sky-console">
      <div className="modes">
        {['Telescope', 'ISS passes', 'Voyager'].map((label, i) => (
          <button key={label} aria-pressed={i === mode} onClick={() => choose(i)}>
            {label}
          </button>
        ))}
      </div>
      {mode === 1 ? <Station /> : mode === 2 ? <Voyager paused={paused} /> : <Telescope />}
    </div>
  )
}
// Approximate equatorial coordinates (hours, degrees). Show a short observing
// list for this Chennai evening, independent of the scenic background.
const stars: [string, number, number][] = [
  ['Sirius', 6.75, -16.72],
  ['Arcturus', 14.26, 19.18],
  ['Vega', 18.62, 38.78],
  ['Capella', 5.28, 46],
  ['Altair', 19.85, 8.87],
  ['Antares', 16.49, -26.43],
  ['Betelgeuse', 5.92, 7.41],
  ['Spica', 13.42, -11.16],
  ['Deneb', 20.69, 45.28],
  ['Fomalhaut', 22.96, -29.62],
  ['Regulus', 10.14, 11.97],
]
function Telescope() {
  const [i, next] = useState(0)
  const rad = Math.PI / 180,
    lat = 13.083 * rad
  const t = Math.floor((Date.now() + 19800000) / 86400000) * 86400000 + 15.5 * 3600000
  const sidereal = 280.46061837 + 360.98564736629 * (t / 86400000 - 10957.5) + 80.27
  const targets = stars
    .map(([name, ra, dec]) => {
      const h = (sidereal - ra * 15) * rad,
        d = dec * rad
      const altitude =
        Math.asin(Math.sin(lat) * Math.sin(d) + Math.cos(lat) * Math.cos(d) * Math.cos(h)) / rad
      const azimuth =
        (180 +
          Math.atan2(Math.sin(h), Math.cos(h) * Math.sin(lat) - Math.tan(d) * Math.cos(lat)) /
            rad) %
        360
      return { name, altitude, azimuth }
    })
    .filter((t) => t.altitude > 10)
    .sort((a, b) => b.altitude - a.altitude)
  const target = targets[i % targets.length]
  if (!target) return <p>Chennai · 13° N</p>
  return (
    <div className="targets">
      <b>Chennai tonight · 21:00 IST</b>
      <p>
        {target.name} · {Math.round(target.altitude)}° up · {Math.round(target.azimuth)}° az.
      </p>
      <button onClick={() => next(i + 1)}>Next star →</button>
      <small>
        Estimated from{' '}
        <a href="https://astro101.wwu.edu/a101_brightstars.html">star coordinates ↗</a> · sky
        illustrated
      </small>
    </div>
  )
}
