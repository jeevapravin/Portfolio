import { useState, useLayoutEffect, useEffect, useRef } from 'react'
import { Plane } from './AfterHours'
const cities: [string, string, number, number, string][] = [
  ['Switzerland', 'Zürich', 47.38, 8.54, 'Europe/Zurich'],
  ['Netherlands', 'Amsterdam', 52.37, 4.9, 'Europe/Amsterdam'],
  ['Germany', 'Berlin', 52.52, 13.4, 'Europe/Berlin'],
  ['Denmark', 'Copenhagen', 55.68, 12.57, 'Europe/Copenhagen'],
  ['Italy', 'Rome', 41.9, 12.5, 'Europe/Rome'],
  ['Iceland', 'Reykjavík', 64.15, -21.94, 'Atlantic/Reykjavik'],
  ['Canada', 'Toronto', 43.65, -79.38, 'America/Toronto'],
  ['United States', 'New York', 40.71, -74.01, 'America/New_York'],
  ['Australia', 'Sydney', -33.87, 151.21, 'Australia/Sydney'],
  ['Japan', 'Tokyo', 35.68, 139.69, 'Asia/Tokyo'],
]
type Props = { index: number; choose: (i: number) => void }
export function Destinations({ index, choose }: Props) {
  const [time, tick] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => tick(new Date()), 15000)
    return () => clearInterval(t)
  }, [])
  const [, city, , , zone] = cities[index]
  return (
    <div className="destinations">
      <label className="mono" htmlFor="country">
        Dream destinations · {index + 1} / {cities.length}
      </label>
      <div>
        <button
          aria-label="Previous destination"
          onClick={() => choose((index + cities.length - 1) % cities.length)}
        >
          ←
        </button>
        <select value={index} id="country" onChange={(e) => choose(+e.target.value)}>
          {cities.map(([name], i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
        <button aria-label="Next destination" onClick={() => choose((index + 1) % cities.length)}>
          →
        </button>
      </div>
      <p>
        {city} ·{' '}
        {time.toLocaleTimeString('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' })}{' '}
        local
      </p>
    </div>
  )
}
const rad = Math.PI / 180
const tilt = 20 * rad,
  s = Math.sin(tilt),
  c = Math.cos(tilt)
// Inverse orthographic projection. Cache the latitude and texture offset for
// each point on the near hemisphere. Longitude changes only during a flight.
export function Earth({ index, choose, paused }: { paused: boolean } & Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const angle = useRef(cities[index][3])
  const draw = useRef<() => void>(() => {})
  const touch = useRef(0)
  useLayoutEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext('2d')!
    const size = el.width,
      r = size / 2,
      frame = ctx.createImageData(size, size)
    const map = new Int32Array(size * size).fill(-1)
    const image = new Image()
    image.onload = () => {
      const texture = document.createElement('canvas')
      texture.width = 2048
      texture.height = 1024
      const surface = texture.getContext('2d')!
      surface.drawImage(image, 0, 0, 2048, 1024)
      const src = new Uint32Array(surface.getImageData(0, 0, 2048, 1024).data.buffer)
      const out = new Uint32Array(frame.data.buffer)
      for (let i = 0; i < map.length; i++) {
        const x = ((i % size) + 0.5 - r) / r,
          y = (r - Math.floor(i / size) - 0.5) / r
        const z = Math.sqrt(1 - x * x - y * y)
        if (!Number.isFinite(z)) continue
        const lat = Math.asin(y * c + z * s),
          lon = Math.atan2(x, z * c - y * s)
        map[i] =
          Math.floor(1024 * (0.5 - lat / Math.PI)) * 2048 +
          (Math.floor(1024 * (1 + lon / Math.PI)) & 2047)
      }
      draw.current = () => {
        const shift = Math.round((angle.current * 2048) / 360)
        for (let i = 0; i < map.length; i++) {
          const pos = map[i]
          if (pos !== -1) out[i] = src[(pos & ~2047) + ((pos + shift) & 2047)]
        }
        ctx.putImageData(frame, 0, 0)
        const pins = el.parentElement!.querySelectorAll<HTMLElement>('.atlas-pin')
        cities.forEach(([, , lat, lon], i) => {
          const a = lat * rad,
            b = (lon - angle.current) * rad
          const x = Math.cos(a) * Math.sin(b),
            z = Math.cos(a) * Math.cos(b),
            y = Math.sin(a)
          pins[i].hidden = y * s + z * c < 0.03
          pins[i].style.left = 50 + x * 50 + '%'
          pins[i].style.top = 50 - (y * c - z * s) * 50 + '%'
        })
      }
      draw.current()
    }
    image.src = '/earth.webp'
    return () => {
      image.onload = null
    }
  }, [])
  useLayoutEffect(() => {
    const from = angle.current,
      delta = ((((cities[index][3] - from) % 360) + 540) % 360) - 180
    const start = performance.now()
    let raf = 0
    function turn(now: number) {
      const t = paused ? 1 : Math.min(1, (now - start) / 980)
      angle.current = from + delta * t * t * (3 - 2 * t)
      draw.current()
      if (t < 1) raf = requestAnimationFrame(turn)
    }
    turn(start)
    return () => cancelAnimationFrame(raf)
  }, [index, paused])
  return (
    <div
      className="atlas"
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 45) choose((index + (dx < 0 ? 1 : 9)) % 10)
      }}
    >
      <canvas ref={canvas} width="640" height="640" aria-label="Earth with dream destinations" />
      {index === 0 && !paused && <Plane />}
      {cities.map(([country, city], i) => (
        <button
          key={country}
          className="atlas-pin"
          aria-label={city}
          aria-pressed={index === i}
          title={city}
          onClick={() => choose(i)}
        />
      ))}
    </div>
  )
}
