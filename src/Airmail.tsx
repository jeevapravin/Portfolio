import { useLayoutEffect, useRef, type MouseEvent } from 'react'

// The illustration, stationery and flying note share the same postage and folds.
export function Stamp() {
  return (
    <svg aria-hidden className="stamp" width="175" height="95" viewBox="0 0 175 95" fill="none">
      <g transform="rotate(7 125 47)">
        <path fill="#c7dce3" stroke="#294a5e" d="M90 7h71v80H90z" />
        <path d="M94 11h63v72H94z" stroke="#fff9e7" strokeWidth="6" strokeDasharray="3 2" />
        <path d="M98 60l16-19 10 9 7-9 22 18v15H98z" fill="#769795" />
        <circle cx="140" cy="28" r="8" fill="#fc6534" />
        <path d="M115 27v-8m0 0h3" stroke="#192b36" strokeWidth="2" />
        <rect
          x="103"
          y="27"
          width="37"
          height="29"
          rx="6"
          fill="#fff6da"
          stroke="#2b3d45"
          strokeWidth="2"
        />
        <circle cx="118" cy="41" r="10" fill="#21323d" />
        <circle cx="115" cy="38" r="3" fill="white" />
        <path d="M132 37h5m-5 4h4m-4 4h3" stroke="#e36734" strokeWidth="2" />
        <text
          x="126"
          y="72"
          fontFamily="monospace"
          textAnchor="middle"
          fontSize="9"
          fontWeight="bold"
          fill="#102c39"
        >
          INDIA
        </text>
      </g>
      <g stroke="#2f4349" opacity=".84" transform="rotate(-13 74 51)">
        <circle cx="74" cy="51" r="29" />
        <circle cx="74" cy="51" r="25" strokeWidth=".7" />
        <path d="M50 43h48M50 58h48M3 36q12-6 22 0t21 0M3 43q12-6 22 0t19 0M3 50q12-6 22 0t19 0M3 57q12-6 22 0t19 0" />
        <g fill="#263d46" fontFamily="monospace" fontSize="8" stroke="none" textAnchor="middle">
          <text x="74" y="39">
            MAA
          </text>
          <text x="74" y="54" fontSize="10">
            CHENNAI
          </text>
          <text x="74" y="68">
            ✦
          </text>
        </g>
      </g>
    </svg>
  )
}
function Stationery() {
  return (
    <g className="note-ink" fill="#293d4c" fontFamily="monospace">
      <path d="M18 24H122" stroke="#274962" strokeWidth="1.5" />
      <text x="18" y="40" fontSize="10" letterSpacing="1.3">
        AIR MAIL · IN
      </text>
      <path
        d="M18 90H302M18 124H302M18 158H302M18 192H302M18 226H302"
        stroke="#b9c4c5"
        strokeWidth=".9"
      />
      <g transform="translate(170 6) scale(.82)">
        <Stamp />
      </g>
    </g>
  )
}
export function Postbox({ open }: { open: () => void }) {
  return (
    <button
      type="button"
      className="envelope air-pocket"
      aria-label="Open the contact form"
      onClick={open}
    >
      <svg
        viewBox="0 0 420 295"
        aria-hidden="true"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      >
        <ellipse cx="220" cy="262" rx="138" ry="10" opacity=".16" fill="currentColor" />
        <path fill="var(--ink)" d="M184 180h40v80h-40zM152 256h104v9H152z" />
        <path d="M85 208V104a65 65 0 0 1 65-65H283a65 65 0 0 1 65 65v104z" fill="var(--sage)" />
        <path d="M85 208V104a65 65 0 0 1 130 0v104z" fill="var(--sky)" />
        <path className="post-slot" fill="var(--ink)" d="M99 112V99h102v13z" />
        <path className="flag" d="M268 150V12h54v31h-43v107z" fill="var(--orange)" />
        <circle cx="273" cy="146" r="12" fill="var(--paper)" />
        <g className="letter sheet-source">
          <path d="M20 142l79-36h101l-65 36Z" fill="var(--paper)" />
          <path d="M20 142l88-13 27 13m-57-25 30 12 60-11" />
          <path d="M154 124l-23 13h-15l22-13z" fill="var(--orange)" />
        </g>
        <text x="111" y="185" fontSize="14" fill="currentColor" stroke="none">
          JP — 11
        </text>
      </svg>{' '}
    </button>
  )
}

const clamp = (v: number) => Math.min(1, Math.max(0, v))
function smooth(x: number) {
  const u = clamp(x)
  return u * u * (3 - 2 * u)
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t

// These five facets end in the exact 96 x 75 coordinates of the hero courier.
const facets = [
  [
    [160, 128, 320, 0, 0, 250],
    [28, 38, 96, 0, 23, 60],
  ],
  [
    [320, 0, 320, 250, 160, 128],
    [96, 0, 65, 64, 34, 49],
  ],
  [
    [0, 250, 160, 128, 320, 0],
    [23, 60, 34, 49, 96, 0],
  ],
  [
    [0, 0, 320, 0, 0, 250],
    [0, 15, 96, 0, 28, 38],
  ],
  [
    [0, 250, 320, 0, 320, 250],
    [28, 38, 96, 0, 65, 64],
  ],
]
const shades = ['#9b3522', '#ff7645', '#ce4026', '#ff9c67', '#f9512c']
export function PaperFlight({ end }: { end: () => void }) {
  const ref = useRef<HTMLDialogElement>(null),
    skip = useRef(() => {})
  useLayoutEffect(() => {
    const stage = ref.current!,
      source = document.querySelector('.sheet-source')!,
      hero = document.querySelector<HTMLElement>('#home')!
    const from = source.getBoundingClientRect(),
      paper = stage.querySelector<SVGSVGElement>('.flying-note')!
    const sky = stage.querySelector<HTMLElement>('.lift-sky')!,
      clouds = stage.querySelectorAll<SVGElement>('.draft-clouds')
    const folds = paper.querySelectorAll('polygon'),
      ink = paper.querySelector<SVGGElement>('.flight-ink')!
    const pen = paper.querySelector<SVGPathElement>('.sign')!,
      nib = paper.querySelector<SVGGElement>('.nib')!,
      length = pen.getTotalLength()
    const rocket = document.querySelector<HTMLElement>('.courier-layer .flight')!
    const start = performance.now()
    let frame = 0,
      reacting = false,
      landed = false
    function home() {
      if (landed) return
      landed = true
      history.replaceState(null, '', '/#home')
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    function finish() {
      home()
      stage.close()
      hero.tabIndex = -1
      hero.focus({ preventScroll: true })
      end()
    }
    function key(e: KeyboardEvent) {
      if (['Escape', 'Home', 'Enter', ' '].includes(e.key)) {
        e.preventDefault()
        finish()
      }
    }
    skip.current = finish
    stage.showModal()
    document.documentElement.classList.add('returning')
    window.addEventListener('keydown', key)
    function fly(now: number) {
      const s = (now - start) / 1000,
        lift = smooth(s / 0.67),
        arrival = smooth((s - 5.74) / 1.78)
      const w = innerWidth,
        h = innerHeight,
        width = Math.min(w * 0.71, h * 0.49, 400)
      const cover = smooth((s - 0.12) / 0.82) * (1 - smooth((s - 4.8) / 1.4))
      sky.style.opacity = String(cover)
      clouds.forEach(
        (c, i) => (c.style.transform = 'translateY(' + (s - 2.4) * (12 + i * 14) + 'vh)'),
      )
      if (s > 1.5) home()
      if (!reacting && s > 6.92) {
        reacting = true
        const bot = document.querySelector<HTMLElement>('.observer')
        if (bot) bot.dataset.response = String(now)
      }
      const dest = rocket.getBoundingClientRect()
      const t = clamp((s - 2.81) / 3.66)
      const drift = Math.sin(Math.PI * t) * Math.sin(t * Math.PI * 2.05) * w * 0.18
      const x = mix(
        mix(from.x + from.width / 2, w * 0.5, lift) + drift,
        dest.x + dest.width / 2,
        arrival,
      )
      const y = mix(
        mix(from.y + from.height / 2, h * 0.53, lift) - t * h * 0.24 + Math.sin(t * 9) * h * 0.047,
        dest.y + dest.height / 2,
        arrival,
      )
      const size = mix(
        mix(from.width * 0.94, width, lift) * (1 - 0.47 * t),
        rocket.offsetWidth,
        arrival,
      )
      const angle = mix(mix(-3, -5, lift) + Math.sin(t * Math.PI * 2) * 17, -8, arrival)
      paper.style.transform =
        'translate3d(' +
        x +
        'px,' +
        y +
        'px,0) rotate(' +
        angle +
        'deg) rotateX(' +
        Math.sin(t * 9) * 24 * (1 - arrival) +
        'deg) scale(' +
        size / 320 +
        ')'
      const writing = clamp((s - 0.68) / 2.08),
        pos = pen.getPointAtLength(length * writing)
      pen.style.strokeDashoffset = String(1 - writing)
      nib.setAttribute('transform', 'translate(' + pos.x + ' ' + pos.y + ')')
      nib.style.opacity = String(smooth((s - 0.31) / 0.2) * (1 - smooth((s - 2.72) / 0.3)))
      const fold = smooth((s - 4.98) / 1.28)
      ink.style.opacity = String(1 - smooth((s - 4.89) / 0.39))
      folds.forEach((face, i) => {
        const [a, b] = facets[i]
        const k = i === 3 ? smooth((s - 4.98) / 0.96) : fold
        face.setAttribute('points', a.map((v, j) => mix(v, (b[j] * 320) / 96, k)).join(' '))
        face.style.fill = 'color-mix(in srgb, ' + shades[i] + ' ' + fold * 100 + '%, #fffbee)'
      })
      if (s >= 7.58) {
        finish()
        return
      }
      frame = requestAnimationFrame(fly)
    }
    fly(start)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('keydown', key)
      document.documentElement.classList.remove('returning')
      stage.close()
    }
  }, [end])
  return (
    <dialog
      ref={ref}
      className="return-sky"
      aria-label="Flying back to the airfield"
      onCancel={(e) => {
        e.preventDefault()
        skip.current()
      }}
    >
      <div className="lift-sky" aria-hidden>
        <svg width="100%" height="100%" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
          <defs>
            <g id="bank">
              <path d="M0 110q26-24 54-20q38-59 99-26q68-121 167-11q62-12 100 32q55-3 78 25Z" />
              <path d="M112 123h220m17 0h52" stroke="currentColor" strokeWidth="2" />
            </g>
          </defs>
          <circle cx="790" cy="225" r="57" fill="#fff2c5" />
          <g className="draft-clouds" fill="currentColor" opacity=".64">
            <use href="#bank" x="54" y="144" />
            <use href="#bank" x="827" y="268" />
            <use href="#bank" x="135" y="457" />
          </g>
          <g className="draft-clouds" fill="currentColor">
            <use href="#bank" x="-123" y="260" />
            <use href="#bank" x="721" y="525" />
            <use href="#bank" x="57" y="648" />
          </g>
        </svg>
      </div>
      <svg className="flying-note" aria-hidden viewBox="0 0 320 250">
        {facets.map((_, i) => (
          <polygon key={i} />
        ))}
        <g className="flight-ink">
          <Stationery />
          <path
            className="sign"
            pathLength="1"
            strokeDasharray="1"
            stroke="#264057"
            strokeWidth="3.3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M102 111C122 83 64 97 82 114S108 141 85 149S54 138 72 132M108 137Q130 130 120 125T107 138Q107 152 125 138Q146 123 136 124T124 138Q126 151 145 136M161 125Q151 159 177 127L162 166Q151 182 153 162Q156 151 182 139C199 104 206 140 187 144Q176 143 185 126Q192 135 206 124Q193 160 221 125Q211 155 231 138M250 102L240 130M237 141l-1 2M81 177Q162 159 251 168"
          />
          <g className="nib">
            <path fill="#e5642c" d="M0 0L6-19 57-70Q63-70 68-59L17-8Z" />
            <path fill="#223345" d="M0 0L6-19 17-8ZM50-63L61-52 56-47 45-58Z" />
          </g>
        </g>
      </svg>
      <button type="button" onClick={() => skip.current()}>
        Skip flight ↑
      </button>
    </dialog>
  )
}
export function ReturnLink({
  paused,
  open,
  composer = false,
}: {
  paused: boolean
  open: (s: string) => void
  composer?: boolean
}) {
  function launch(e: MouseEvent<HTMLAnchorElement>) {
    if (!document.getElementById('home') || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    if (paused) {
      open('')
      history.replaceState(null, '', '/#home')
      window.scrollTo({ top: 0, behavior: 'instant' })
      const home = document.getElementById('home')!
      home.tabIndex = -1
      requestAnimationFrame(() => home.focus({ preventScroll: true }))
      return
    }
    open('flight')
  }
  return (
    <a href="/#home" className={composer ? 'note-return' : 'fly-home'} onClick={launch}>
      {composer && !paused ? 'Fly back to top' : 'Back to top'}
      <svg aria-hidden viewBox="0 0 96 75" width="29" height="23">
        <path fill="#9b3522" d="M28 38L96 0 23 60Z" />
        <path fill="#ff9c67" d="M0 15L96 0 28 38Z" />
        <path fill="#f9512c" d="M28 38L96 0 65 64Z" />
      </svg>
    </a>
  )
}
