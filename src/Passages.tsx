import { journey, navigating, mapTransfer } from './journey'
import { wave } from './waves'
import { useLayoutEffect, useRef } from 'react'

// Each chapter owns its arrival. The screen coordinates are measured once per
// layout change. The timeline can run backwards or jump directly to a fragment.
const ids = [
  'goalmind',
  'knowledge-os',
  'hardware',
  'workshop',
  'stack',
  'leadership',
  'beyond',
  'gallery',
  'contact',
] as const
const clamp = (v: number) => Math.min(1, Math.max(0, v))
function smooth(x: number) {
  const t = clamp(x)
  return t * t * (3 - 2 * t)
}
function Question() {
  return (
    <div className="question-stage">
      <div className="echo-grid" />
      <div className="moving-plate">
        <div className="plate-skin">
          <div className="plate-face">
            <div className="scope mono">
              <span>03 / GoalMind</span>
              <span>Sample question</span>
            </div>
            <strong>
              How could a robot
              <br />
              navigate indoors?
            </strong>
            <svg viewBox="0 0 480 90" fill="none">
              {Array.from({ length: 13 }, (_, i) => (
                <path
                  key={i}
                  stroke="#94d0c2"
                  opacity=".62"
                  strokeWidth=".95"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset="var(--undrawn)"
                  d={wave([30, 167, 304, 450], 44, (i - 6) * 9)}
                />
              ))}
              {[30, 167, 304, 450].map((x, i) => (
                <circle
                  style={{
                    opacity: 'clamp(0, calc((1 - var(--undrawn)) * 42 - ' + (i * 14 - 1) + '), 1)',
                  }}
                  cx={x}
                  key={x}
                  cy="44"
                  r="7"
                  fill="#182e35"
                  stroke="#dae5d1"
                />
              ))}
            </svg>
          </div>
        </div>
        <div className="q-dot">?</div>
      </div>
    </div>
  )
}
function Circuit() {
  return (
    <div className="circuit-stage" hidden>
      <div className="etched">
        <svg viewBox="0 0 1000 700" preserveAspectRatio="none" fill="none">
          {Array.from({ length: 4 }, (_, j) => (
            <g
              key={j}
              transform={
                'translate(500 350) scale(' + (j % 2 ? -1 : 1) + ' ' + (j < 2 ? -1 : 1) + ')'
              }
            >
              {Array.from({ length: 8 }, (_, i) => (
                <g key={i} stroke={i === 2 ? '#d55328' : 'var(--wire)'}>
                  <path
                    d={
                      'M30 ' +
                      (i * 10 + 6) +
                      'H' +
                      (238 - i * 12) +
                      'l' +
                      (36 + i * 15) +
                      ' ' +
                      (36 + i * 15) +
                      'H570'
                    }
                    strokeWidth={i === 2 ? 3 : 1.35}
                    pathLength="1"
                    strokeDasharray="1"
                    strokeDashoffset="var(--undrawn)"
                  />
                  <circle cx={274 + i * 3} cy={42 + i * 25} r="4" fill="var(--pcb)" />
                </g>
              ))}
            </g>
          ))}
        </svg>
      </div>
      <div className="silicon">
        {[0, 90, 180, 270].map((angle) => (
          <i key={angle} style={{ transform: 'rotate(' + angle + 'deg)' }} />
        ))}
        <div className="die">
          <span className="chip-eye" />
        </div>
      </div>
    </div>
  )
}
export function Passages({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const root = ref.current!
    const items = ids.map((id) => ({ id, target: document.getElementById(id)!, top: 0, last: -1 }))
    const field = document.querySelector<HTMLElement>('#hardware .pinned')!
    const header = document.querySelector('header')!

    const consoleNode = document.querySelector<SVGCircleElement>(
      '.goalmind .instrument circle[cx="78"]',
    )
    const question = root.querySelector<HTMLElement>('.question-stage')!
    const chip = root.querySelector<HTMLElement>('.circuit-stage')!
    const page = root.querySelector<HTMLElement>('.file-flight')!
    const photo = root.querySelector<HTMLElement>('.proof-flight')!
    const copper = root.querySelector<SVGPathElement>('.copper')!
    const star = root.querySelector<SVGSVGElement>('.star-flight')!
    const nightView = document.querySelector<HTMLElement>('.night-view')
    const visibility = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.toggleAttribute('data-away', !e.isIntersecting)
    })
    document
      .querySelectorAll('main>section,.project:not(.landing)')
      .forEach((el) => visibility.observe(el))
    let raf = 0,
      width = 0,
      height = 0,
      head = 0,
      narrow = false

    const plates = document.querySelectorAll<SVGGElement>('.landing .doc-plate')
    const slot = document.querySelector<HTMLElement>('.verdict-slot')!
    const center = (selector: string, fx = 0.5, fy = 0.5) => {
      const rect = document.querySelector(selector)?.getBoundingClientRect()
      return rect
        ? [rect.left + rect.width * fx, rect.top + rect.height * fy]
        : [width / 2, height / 2]
    }
    const mix = (a: number, b: number, t: number) => a + (b - a) * t
    const progress = (y: number) => clamp((height - y) / (height - head))
    let previous = scrollY
    function fire() {
      if (mapTransfer) return
      const guided = navigating()
      if (!guided) journey('stack', 920, false)
      root.classList.add('booting')
      chip.hidden = false
      chip.onanimationend = (e) => {
        if (e.target !== chip) return
        chip.hidden = true
        root.classList.remove('booting')
      }
    }
    function update() {
      raf = 0
      const y = scrollY
      const forward = y > previous
      previous = y
      const entry = items[2].top - y,
        exit = items[3].top - y
      const bg = items.reduce((idx, item, i) => (item.top - y <= head * 0.65 ? i : idx), -1)
      const surface =
        [
          'var(--paper)',
          'var(--surface)',
          '#050d10',
          'var(--paper)',
          'var(--surface)',
          'var(--paper)',
          'transparent',
          'var(--paper)',
          'var(--surface)',
        ][bg] ?? 'var(--surface)'
      header.style.setProperty('--bar', surface)
      const atNight = items[6].top - y <= head * 0.5 && items[7].top - y > head * 0.5
      header.classList.toggle('over-hills', atNight)
      const crossing = !paused && ((entry > 0 && entry < height) || (exit > 0 && exit < height))
      header.classList.toggle('at-aperture', crossing)
      if (!crossing) header.classList.toggle('over-field', entry <= head * 0.5 && exit > head * 0.5)
      if (paused) return
      for (const item of items) {
        const { id, target, top } = item
        const raw =
            id === 'hardware' || id === 'workshop' || id === 'contact' || id === 'stack'
              ? clamp(1 - (top - y) / height)
              : progress(top - y),
          last = item.last
        if (raw === last) continue
        item.last = raw
        const p = smooth((raw - 0.035) / 0.92)
        const active = raw > 0 && raw < 1
        target.style.setProperty('--approach', String(1 - p))
        if (
          id === 'stack' &&
          forward &&
          last >= 0 &&
          last < 0.065 &&
          raw >= 0.065 &&
          raw < 1 &&
          !document.querySelector('dialog[open]')
        )
          fire()
        if (id === 'goalmind') {
          plates.forEach((node, i) => {
            const fall = smooth((raw - i * 0.055) / 0.19)
            node.style.translate = '0 ' + fall * 135 + 'px'
            node.style.opacity = String(1 - fall)
          })
          const r = clamp((raw - 0.21) / 0.78)
          question.hidden = r <= 0 || r >= 1
          if (!question.hidden) {
            const enter = smooth(r / 0.42),
              out = smooth((r - 0.61) / 0.39)
            const [x, y] = center('.landing .pipeline svg', 0.35, 0.46)
            const node = consoleNode?.getBoundingClientRect()
            const { style } = question
            style.setProperty(
              '--x',
              mix(mix(x, width * 0.5, enter), node ? node.x + node.width / 2 : width * 0.15, out) +
                'px',
            )
            style.setProperty(
              '--y',
              mix(
                mix(Math.max(90, y), height * 0.5, enter),
                node ? Math.min(height * 0.9, node.y + node.height / 2) : height * 0.45,
                out,
              ) + 'px',
            )
            style.setProperty('--enter', String(enter))
            style.setProperty('--out', String(out))
            style.setProperty('--peak', String(Math.sin(Math.PI * r)))
            style.setProperty('--reveal', String(smooth(Math.min(r, 1 - r) * 4)))
            style.setProperty('--shrink', String(smooth((r - 0.68) / 0.32)))
            style.setProperty('--undrawn', String(1 - smooth((r - 0.11) / 0.28)))
          }
        }
        if (id === 'knowledge-os') {
          const t = smooth(raw / 0.86)
          slot.style.visibility = t === 1 ? 'visible' : 'hidden'
          page.hidden = !active || t === 1
          if (!page.hidden) {
            const [a, b] = center('#goalmind .terminal', 0.84, 0.72)
            const box = slot.getBoundingClientRect()
            const turn = smooth((t - 0.42) / 0.45)
            const w = mix(Math.min(width * 0.21, 128), box.width, turn)
            const h = mix(Math.min(width * 0.26, 166), box.height, turn)
            const arc = Math.sin(t * Math.PI)
            Object.assign(page.style, {
              width: w + 'px',
              height: h + 'px',
              left: mix(a, box.x + box.width / 2, t) + arc * width * 0.09 + 'px',
              top:
                mix(
                  Math.max(head + 60, b + Math.min(0.32, raw) * height * 0.74),
                  box.y + box.height / 2,
                  t,
                ) -
                arc * height * 0.12 +
                'px',
              transform:
                'translate(-50%,-50%) rotate(' +
                -13 * arc +
                'deg) scale(' +
                (0.2 + 0.8 * smooth(t / 0.17)) +
                ')',
              opacity: String(smooth(raw / 0.125)),
            })
            page.style.setProperty('--spine', String(turn))
          }
        }
        if (id === 'leadership') {
          copper.style.visibility = active ? 'visible' : 'hidden'
          if (active) {
            const [x, y] = center('.board button[aria-pressed=true]', 0, 0.5)
            const dx = x - 8
            const [a, b] = center('.record .line', 0.5, 0)
            const bend = mix(center('.board', 0.5, 1)[1], b, 0.44)
            copper.setAttribute(
              'd',
              'M' +
                x +
                ' ' +
                y +
                ' H' +
                dx +
                ' V' +
                (bend - 18) +
                ' Q' +
                dx +
                ' ' +
                bend +
                ' ' +
                (dx - 9) +
                ' ' +
                bend +
                ' H' +
                (a + 6) +
                ' Q' +
                a +
                ' ' +
                bend +
                ' ' +
                a +
                ' ' +
                (bend + 9) +
                ' V' +
                b,
            )
            copper.style.strokeDashoffset = String(1 - smooth(raw / 0.83))
            copper.style.opacity = String(smooth((1 - raw) * 8))
          }
        }
        if (id === 'beyond') {
          star.style.visibility = active ? 'visible' : 'hidden'
          if (active) {
            const [a, b] = center('.record .climber', 0.33, 0.13)
            const [x, z] = center('.north-light')
            star.style.transform =
              'translate(' +
              mix(a, x, p) +
              'px,' +
              (mix(b, z, p) - Math.sin(Math.PI * p) * height * 0.16) +
              'px) scale(' +
              (0.12 + 0.57 * Math.sin(Math.PI * p)) +
              ')'
          }
        }
        if (id === 'gallery') nightView?.style.setProperty('--develop', String(p))
        if (id === 'contact') {
          const src = document.querySelector<HTMLImageElement>('.loose img')
          const fly = photo.querySelector('img')!
          const t = smooth((raw - 0.045) / 0.89)
          photo.hidden =
            !src || !active || t === 0 || t === 1 || !src.closest('[data-developed=true]')
          if (src) src.parentElement!.style.visibility = t === 0 ? 'visible' : 'hidden'
          if (src && !photo.hidden) {
            if (fly.src !== src.src) fly.src = src.src
            const rect = src.parentElement!.getBoundingClientRect()
            const [x, z] = center('.post-slot')
            const width = mix(
              src.parentElement!.offsetWidth,
              document.querySelector('.post-slot')!.getBoundingClientRect().width * 0.8,
              t,
            )
            const arc = Math.sin(Math.PI * t)
            const edge = narrow ? smooth((t - 0.05) / 0.33) * (1 - smooth((t - 0.7) / 0.2)) : 0
            const card = width * (1 - edge * 0.39)
            const lane = innerWidth - card * 0.67
            Object.assign(photo.style, {
              width: card + 'px',
              aspectRatio: '1/1.15',
              left:
                mix(
                  mix(rect.x + rect.width / 2, x, narrow ? smooth((t - 0.65) / 0.35) : t),
                  lane,
                  edge,
                ) +
                arc * (narrow ? 0 : 26) +
                'px',
              top:
                mix(rect.y + rect.height / 2, z, t) + arc * (narrow ? height * 0.24 : -62) + 'px',
              transform:
                'translate(-50%,-50%) rotate(' +
                (6 * (1 - t) + arc * 11) +
                'deg) scaleY(' +
                (1 - smooth((t - 0.72) / 0.28)) +
                ')',
              opacity: String(1 - smooth((t - 0.89) / 0.11)),
            })
          }
        }
        if (id === 'hardware' || id === 'workshop') {
          const entering = id === 'hardware'
          if (!entering) target.style.setProperty('--arrive', String(smooth((raw - 0.37) / 0.35)))
          if (!active) {
            if (entry >= height || exit <= 0 || (entry <= 0 && exit >= height)) {
              field.style.removeProperty('clip-path')
              field.style.removeProperty('translate')
              field.style.removeProperty('opacity')
              field.classList.remove('crossing')
            }
            continue
          }
          const size = Math.hypot(width, height)
          const t = entering ? smooth((raw - 0.12) / 0.84) : smooth(raw / 0.86)
          const [sx, sy] = center('.shelves', 0.54, 1)
          const plate = document.querySelector('#workshop .plinth')!.getBoundingClientRect()
          const x = entering
            ? mix(sx, width * 0.5, t)
            : mix(width * (narrow ? 0.5 : 0.72), plate.x + plate.width * 0.5, t)
          const z = entering
            ? mix(sy, height * 0.5, t)
            : mix(height * 0.52, plate.y + plate.height * 0.69, t)
          const rx = entering ? size * t : mix(size, plate.width * 0.415, t)
          const ry = entering ? size * t * (0.19 + 0.81 * t) : mix(size, plate.width * 0.158, t)
          // The centre of the navigation changes contrast on the same frame as the aperture.
          const inside = ((width * 0.5 - x) / rx) ** 2 + ((head * 0.5 - z) / ry) ** 2 <= 1
          header.classList.toggle('over-field', inside)
          field.classList.add('crossing')
          field.style.setProperty(
            '--expose',
            String(smooth(((entering ? raw : 1 - raw) - 0.48) / 0.22)),
          )
          field.style.setProperty('--dx', (entering ? 0 : x - width * (narrow ? 0.5 : 0.72)) + 'px')
          field.style.setProperty('--dy', (entering ? 0 : z - height * 0.52) + 'px')
          field.style.setProperty('--lower', String(entering ? 0 : t))
          field.style.translate = '0 ' + (entering ? -entry : field.clientHeight - exit) + 'px'
          field.style.opacity = String(entering ? 1 : 1 - smooth((raw - 0.83) / 0.16))
          field.style.clipPath = 'ellipse(' + rx + 'px ' + ry + 'px at ' + x + 'px ' + z + 'px)'
        }
      }
    }
    function scroll() {
      if (!raf) raf = requestAnimationFrame(update)
    }
    function measure() {
      width = innerWidth
      height = innerHeight
      head = header.offsetHeight
      narrow = matchMedia('(max-width:739px),(max-aspect-ratio:92/100)').matches
      for (const item of items) {
        item.top = scrollY + item.target.getBoundingClientRect().top
        item.last = -1
      }
      scroll()
    }
    // A reversal dismisses the full-screen cut immediately.
    function wheel(e: WheelEvent) {
      if (paused || e.ctrlKey || navigating() || document.querySelector('dialog[open]')) return
      if (root.classList.contains('booting') && e.deltaY < 0) {
        chip.hidden = true
        root.classList.remove('booting')
      }
    }
    addEventListener('wheel', wheel, { passive: true })
    const resize = new ResizeObserver(measure)
    resize.observe(document.body)
    items.forEach((item) => resize.observe(item.target))
    const changes = new MutationObserver(() => {
      items[5].last = -1
      items[8].last = -1
      scroll()
    })
    changes.observe(document.querySelector('.board')!, {
      subtree: true,
      attributes: true,
      attributeFilter: ['aria-pressed'],
    })
    changes.observe(document.getElementById('gallery')!, {
      attributes: true,
      attributeFilter: ['data-developed'],
    })
    measure()
    addEventListener('scroll', scroll, { passive: true })
    addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('wheel', wheel)
      changes.disconnect()
      root.classList.remove('booting')
      chip.hidden = true
      slot.style.visibility = ''
      plates.forEach((n) => {
        n.style.opacity = ''
        n.style.translate = ''
      })
      field.style.removeProperty('opacity')
      document.querySelector<HTMLElement>('.loose')?.style.removeProperty('visibility')
      resize.disconnect()
      visibility.disconnect()
      document.querySelectorAll('[data-away]').forEach((el) => el.removeAttribute('data-away'))
      header.style.removeProperty('--bar')
      header.classList.remove('over-field', 'over-hills', 'at-aperture')
      field.classList.remove('crossing')
      field.style.removeProperty('translate')
      field.style.removeProperty('clip-path')

      nightView?.style.removeProperty('--develop')
      field.style.removeProperty('--expose')
      field.style.removeProperty('--lower')
      for (const { target } of items) {
        target.style.removeProperty('--approach')
        target.style.removeProperty('--arrive')
      }
      removeEventListener('scroll', scroll)
      removeEventListener('resize', measure)
    }
  }, [paused])
  return (
    <div ref={ref} className="passages" aria-hidden hidden={paused}>
      <Question />
      <Circuit />
      <div className="file-flight" hidden>
        <div className="mono">GoalMind / 04</div>
        <b>Verdict</b>
        <i />
        <span>Verdict</span>
      </div>
      <svg className="copper-track">
        <path
          className="copper"
          stroke="var(--orange)"
          strokeWidth="2"
          strokeDasharray="1"
          pathLength={1}
          fill="none"
        />
      </svg>
      <svg className="star-flight" viewBox="-100 -100 200 200" fill="none">
        <circle r="63" stroke="var(--trace)" strokeDasharray="1 6" />
        <ellipse rx="92" ry="27" stroke="var(--trace)" transform="rotate(-25)" />
        <path d="M0-42Q1-2 38 0Q1 1 0 42Q-1 2-38 0Q-1-2 0-42" fill="var(--orange)" />
      </svg>
      <div className="proof-flight" hidden>
        <div>
          <img alt="" loading="lazy" src="/photos/8402.webp" />
        </div>
        <i />
      </div>
    </div>
  )
}
