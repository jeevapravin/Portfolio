import { journey } from './journey'
import { Adventure, stops } from './Adventure'
import { useState, useLayoutEffect, useRef } from 'react'
import { chapters } from './Hero'
import { studies } from './data'
import { motion } from 'motion/react'
const points = [
  [62, 352],
  [178, 314],
  [288, 358],
  [430, 306],
  [360, 222],
  [238, 234],
  [112, 222],
  [52, 134],
  [164, 100],
  [276, 136],
  [365, 72],
  [438, 135],
]
const dioramas: Record<number, string> = {
  0: '/sequence/0-0.webp',
  6: '/models/0-0.webp',
  9: '/models/3-0.webp',
  10: '/sequence/0-53.webp',
}
function Landmark({ i }: { i: number }) {
  if (dioramas[i]) return <image href={dioramas[i]} x="-38" y="-53" width="76" height="76" />
  if (i === 5)
    return (
      <g strokeWidth="3" stroke="var(--ink)">
        <path d="M-16 9 0-41 16 9M-9-8H9M-6-20H6" fill="none" />
        <circle cy="-40" r="7" fill="var(--orange)" />
      </g>
    )
  if (i === 11)
    return (
      <g strokeWidth="2" stroke="#292a27">
        <path d="M-30-31H30V8H-30Z" fill="#fff1d4" />
        <path d="M-30-31 0-6 30-31" fill="none" />
        <circle r="6" cy="-8" fill="var(--orange)" />
      </g>
    )
  if (i === 7)
    return (
      <g fill="#20504c">
        <path d="M-35-8 0-27 35-8 0 11Z" />
        <path d="M-19-14 0-24 19-14 0-4Z" fill="#212731" />
        <path d="M-14-10v19L0 16 15 7V-10L0-3Z" fill="#fb692d" />
      </g>
    )
  return (
    <g>
      <path d="M-27 0V-31L0-44 27-31V0L0 13Z" fill="#fff3d9" />
      <path d="M0-16L27-31V0L0 13Z" fill="#84a0a1" />
      <path
        d="M-31-31L0-47 31-31 0-14Z"
        fill={['#ed603e', '#e95c3a', '#5597b9', '#637569', '#a6b5bf'][i] || '#db4d31'}
      />
      {i === 2 || i === 4 ? (
        <path d="M-21-18 0-7V-2L-21-12ZM-21-9 0 2V7L-21-3Z" fill="#293b43" />
      ) : (
        <path d="M-19 4V-17L-8-12V8" fill="#273449" />
      )}
      <path d="M7-12l6-3v9L7-3Zm10-5 6-3v9l-6 3Z" fill="var(--sunlit)" />
      {i === 3 && (
        <g stroke="#394747" strokeWidth="3">
          <path d="M0-31V-55" />
          <circle cy="-55" r="4" fill="#ff6735" />
        </g>
      )}
    </g>
  )
}
export function MapIndex({ close, paused }: { close: () => void; paused: boolean }) {
  const [active, focus] = useState(() => {
    if (location.pathname !== '/') {
      const index = studies.findIndex((p) => location.pathname.includes('/' + p.id))
      return index === 7 ? 8 : index >= 4 ? 6 : index >= 0 ? index + 2 : 0
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2)
      return chapters.length - 1
    return chapters.reduce(
      (match, [id], i) =>
        (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.48
          ? i
          : match,
      0,
    )
  })
  const [here, move] = useState(active)
  const [level, stage] = useState(-1)
  const [arrived, land] = useState(false)
  const [notice, tell] = useState('')
  const [route, fly] = useState<{ from: number; to: number } | null>(null)
  const playing = level >= 0
  const trail = useRef<SVGPathElement>(null)
  const rider = useRef<SVGGElement>(null)
  const launch = useRef<HTMLButtonElement>(null)
  const [x, y] = points[route?.from ?? here]
  const [tx, ty] = points[route?.to ?? here]
  const d =
    'M' +
    x +
    ' ' +
    y +
    ' Q' +
    ((x + tx) / 2 + (Math.abs(y - ty) > 120 ? 50 : 0)) +
    ' ' +
    Math.max(14, (y + ty) / 2 - 80) +
    ' ' +
    tx +
    ' ' +
    ty
  function travel(i: number) {
    focus(i)
    if (playing && level < stops.length) {
      if (arrived) return
      if (i !== stops[level].target) {
        tell('No signal at ' + chapters[i][1] + '. Try another landmark.')
        return
      }
      tell('On the way to ' + chapters[i][1] + '…')
    }
    fly({ from: here, to: i })
  }
  function via(e: React.MouseEvent<HTMLAnchorElement>, i: number) {
    if (e.metaKey || e.shiftKey || e.ctrlKey || e.altKey) return
    e.preventDefault()
    travel(i)
  }
  function begin(n: number) {
    fly(null)
    move(0)
    focus(0)
    tell('')
    land(false)
    stage(n)
    if (n < 0) requestAnimationFrame(() => launch.current?.focus())
  }
  // Read the actual drawn curve once so the rope and the traveller share one timebase.
  useLayoutEffect(() => {
    if (!route) return
    const path = trail.current!,
      bot = rider.current!,
      dialog = path.closest('dialog')!
    const length = path.getTotalLength(),
      duration = paused || route.from === route.to ? 0 : Math.min(910, 540 + length * 0.92)
    const start = performance.now()
    let frame = 0
    function draw(now: number) {
      if (dialog.dataset.exiting) return
      const u = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1
      const t = u * u * (3 - 2 * u),
        pos = path.getPointAtLength(length * t)
      path.style.strokeDashoffset = String(1 - t)
      bot.setAttribute(
        'transform',
        'translate(' +
          pos.x +
          ' ' +
          (pos.y - 18 - 5 * Math.sin(t * 5 * Math.PI)) +
          ') rotate(' +
          8 * Math.sin(t * 4 * Math.PI) +
          ')',
      )
      if (u < 1) {
        frame = requestAnimationFrame(draw)
        return
      }
      const dest = route!.to
      if (playing && level < stops.length) {
        move(dest)
        fly(null)
        land(true)
        tell('')
        return
      }
      const id = chapters[dest][0],
        url = '/#' + id
      if (location.pathname !== '/') {
        location.assign(url)
        return
      }
      close()
      requestAnimationFrame(() => journey(id, 1000))
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [route, paused, level])
  return (
    <>
      <h2 id="modal-title">{playing ? 'Observer’s Little Adventure' : 'Explore the map'}</h2>
      <div className="mapbody" data-playing={playing}>
        <div className="mapart">
          <svg viewBox="0 0 490 430" fill="none" aria-hidden>
            <rect width="490" height="430" fill="var(--distant)" />
            {Array.from({ length: 22 }, (_, i) => (
              <path
                key={i}
                d={'M0 ' + (10 + 20 * i) + 'h490'}
                stroke="var(--rule)"
                strokeDasharray="5 13"
                opacity=".5"
              />
            ))}
            <path
              d="M-20 332Q65 245 46 219T2 99L172 -9H308Q370 54 500 52V221Q402 160 386 186Q305 290 484 257V350L264 421L130 364Q80 427 -10 387Z"
              fill="var(--hill)"
              stroke="var(--grove)"
              strokeWidth="6"
            />
            <path
              d="M215-10Q183 118 311 167T140 262Q80 292 112 420"
              stroke="var(--distant)"
              strokeWidth="20"
            />
            {[
              [45, 276],
              [89, 178],
              [209, 55],
              [215, 173],
              [331, 301],
              [266, 293],
              [452, 217],
              [339, 117],
              [97, 76],
              [177, 381],
              [386, 367],
            ].map(([x, y], i) => (
              <g key={i} transform={'translate(' + x + ' ' + y + ')'} fill="var(--trees)">
                <path d="M-8 4 0-24 8 4ZM4 9 12-11 20 9Z" />
                <ellipse cy="5" rx="21" ry="5" opacity=".16" />
              </g>
            ))}
            <polyline
              points={points.map((p) => p.join(',')).join(' ')}
              stroke="var(--paper)"
              strokeWidth="8"
              strokeLinejoin="round"
            />
            <polyline
              points={points.map((p) => p.join(',')).join(' ')}
              stroke="currentColor"
              strokeDasharray="3 4"
            />
            {points.map(([x, y], i) => (
              <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
                <ellipse rx="39" ry="14" cy="7" fill="#16252b" opacity=".21" />
                <Landmark i={i} />
                <circle cx="29" cy="-30" r="13" fill={active === i ? '#f45b35' : '#222428'} />
                <text
                  x="29"
                  y="-25"
                  fill={active === i ? '#111' : 'white'}
                  textAnchor="middle"
                  fontSize="14"
                  fontFamily="monospace"
                >
                  {i}
                </text>
              </g>
            ))}
            <motion.circle
              initial={false}
              animate={{ cx: points[active][0], cy: points[active][1] - 11 }}
              transition={
                paused ? { duration: 0 } : { type: 'spring', stiffness: 165, damping: 21 }
              }
              r="41"
              stroke="var(--orange)"
              strokeWidth="2"
            />
            {route && (
              <path
                ref={trail}
                d={d}
                stroke="var(--orange)"
                pathLength="1"
                strokeDasharray="1"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
            )}
            <g
              opacity={route || here !== 0 ? 1 : 0}
              ref={rider}
              transform={'translate(' + x + ' ' + (y - 18) + ')'}
              style={{ pointerEvents: 'none' }}
            >
              <image x="-30" y="-48" width="60" height="60" href="/sequence/0-0.webp" />
            </g>
          </svg>
          {points.map(([x, y], i) => (
            <a
              key={i}
              tabIndex={-1}
              aria-label={chapters[i][1]}
              style={{ left: x / 4.9 + '%', top: (y - 9) / 4.3 + '%' }}
              href={'/#' + chapters[i][0]}
              onMouseEnter={() => focus(i)}
              onClick={(e) => via(e, i)}
            />
          ))}
          <div className="mono">
            {String(active).padStart(2, '0')} / {chapters[active][1]}
          </div>
        </div>
        {playing ? (
          <Adventure
            level={level}
            key={level + '-' + arrived}
            notice={notice}
            arrived={arrived}
            travel={travel}
            exit={() => begin(-1)}
            reset={() => begin(0)}
            advance={() => {
              fly(null)
              tell('')
              land(false)
              stage(level + 1)
            }}
          />
        ) : (
          <div className="maplist">
            {chapters.map(([id, label], i) => (
              <a
                href={'/#' + id}
                key={id}
                data-focus={active === i}
                onMouseEnter={() => focus(i)}
                onFocus={() => focus(i)}
                onClick={(e) => via(e, i)}
              >
                <span className="mono">{String(i).padStart(2, '0')}</span>
                {label}
              </a>
            ))}
          </div>
        )}
      </div>
      <div className="maplinks">
        {!playing && (
          <button ref={launch} className="launch" onClick={() => begin(0)}>
            Observer’s Little Adventure <span>→</span>
          </button>
        )}
        <a href="/resume.pdf" target="_blank" rel="noopener">
          Résumé ↗
        </a>
        <a href="mailto:jeevapravinhere@gmail.com">Email ↗</a>
      </div>
    </>
  )
}
