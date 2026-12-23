import { Broadcast } from '../AfterHours'
import { useEffect, useRef } from 'react'
import { useReducedMotion, type MotionValue } from 'motion/react'

type Render = (
  progress: number,
  light: number,
  x: number,
  y: number,
  size: number,
  time: number,
  still?: boolean,
) => void
type Engine = { choose?: (id: number) => void; render: Render; dispose?: () => void }
type Options = {
  tempo?: number
  channel?: number
  model?: number
  progress: MotionValue<number>
  night: boolean
  field?: boolean
  paused: boolean
}

// Scroll frames and pointer angles are rendered from the same mechanical assembly.
function fallback(root: HTMLElement): Engine {
  const layers = [new Image(), new Image()]
  const images = new Map<string, HTMLImageElement>()
  for (const layer of layers) {
    layer.alt = ''
    root.append(layer)
  }
  let current = 0
  function request(f: number, n: number) {
    const key = n + '-' + f
    if (!images.has(key)) {
      const img = new Image()
      img.onload = () => {
        if (f === current && img.naturalWidth) {
          layers[n].src = img.src
          root.dataset.ready = 'yes'
        }
      }
      img.src = '/sequence/' + key + '.webp'
      images.set(key, img)
    }
    const img = images.get(key)!
    if (f === current && img.complete && img.naturalWidth && layers[n].src !== img.src)
      layers[n].src = img.src
  }
  return {
    render(t, n, x) {
      const angle = Math.round(x * 12 * Math.max(0, 1 - 100 * t))
      current = angle ? 60 + angle : Math.round(t * 48)
      for (let i = 0; i < 2; i++) {
        const a = i ? n : 1 - n
        layers[i].style.opacity = String(a)
        if (!a) continue
        request(current, i)
        for (const d of [1, -1]) {
          const f = current + d
          if ((f >= 0 && f <= 48) || (f >= 52 && f <= 68 && f !== 60)) request(f, i)
        }
      }
      if (images.size > 12)
        for (const key of images.keys())
          if (Math.abs(Number(key.split('-')[1]) - current) > 2) images.delete(key)
    },
    dispose() {
      layers.forEach((l) => l.remove())
      images.clear()
    },
  }
}

export function Scene({
  progress,
  night,
  field = false,
  paused,
  model,
  channel = 0,
  tempo = 1,
}: Options) {
  const mini = model !== undefined
  const view = useRef<HTMLDivElement>(null)
  const still = !!useReducedMotion()
  const state = useRef({ night, paused, still, model, tempo })
  state.current = { night, paused, still, model, tempo }
  const update = useRef(() => {})
  useEffect(() => {
    update.current()
  }, [night, paused, still, model])
  useEffect(() => {
    const el = view.current!,
      canvas = el.querySelector('canvas')!
    let engine: Engine | undefined,
      active = true,
      onScreen = false,
      loading = false,
      raf = 0,
      last = 0,
      clock = 0
    let mx = 0,
      my = 0,
      x = 0,
      y = 0,
      light = Number(state.current.night)
    let width = el.offsetWidth
    let quality = Math.min(1.6, devicePixelRatio)
    let slow = 0,
      previousProgress = -1
    function wake() {
      if (
        onScreen &&
        active &&
        !document.hidden &&
        !document.querySelector('dialog[open]:not(.return-sky)') &&
        engine &&
        !raf
      )
        raf = requestAnimationFrame(draw)
    }
    function draw(ms: number) {
      raf = 0
      if (!active || !engine || !onScreen || document.hidden || !width) return
      const { night, paused, still, model, tempo } = state.current
      const moving = !paused && !still
      const dt = Math.min(65, ms - last)
      if (
        dt <
          (field ||
          (mini &&
            x === mx &&
            y === my &&
            light === Number(night) &&
            Math.abs(previousProgress - progress.get()) < 0.001) ||
          (progress.get() === 0 && x === mx && y === my && light === Number(night))
            ? 22
            : 13) &&
        moving
      ) {
        wake()
        return
      }
      last = ms
      previousProgress = progress.get()
      if (moving && el.dataset.mode === 'webgl') {
        slow = dt > 49 ? slow + 1 : Math.max(0, slow - 1)
        if (slow > 9) {
          quality = Math.max(0.8, quality * 0.8)
          slow = 0
        }
      }
      if (moving) clock += (dt * tempo) / 1000
      const ease = moving ? 1 - Math.exp(-dt * 0.009) : 1
      x += ((moving ? mx : 0) - x) * ease
      y += ((moving ? my : 0) - y) * ease
      if (Math.abs(x - mx) < 0.004 && moving) x = mx
      if (Math.abs(y - my) < 0.004 && moving) y = my
      light += (Number(night) - light) * (moving ? 1 - Math.exp(-dt * 0.006) : 1)
      if (Math.abs(light - Number(night)) < 0.005) light = Number(night)
      const idle = moving && !field ? 0.035 : 0
      if (model !== undefined) engine.choose?.(model)
      engine.render(
        !mini && !field && document.documentElement.classList.contains('returning')
          ? 0
          : progress.get(),
        field ? 1 - light : light,
        x * 0.61 + idle * Math.sin(clock),
        y * 0.52 + idle * Math.cos(clock * 0.77),
        Math.min(1250, Math.round(width * quality)),
        clock,
        !moving,
      )
      if (el.dataset.mode !== 'sequence' || el.querySelector('img[src]')) el.dataset.ready = 'yes'
      if (
        moving &&
        (field || el.dataset.mode === 'webgl' || x !== mx || y !== my || light !== Number(night))
      )
        wake()
    }
    function flat() {
      if (!active) return
      engine?.dispose?.()
      canvas.hidden = true
      el.dataset.mode = 'sequence'
      if (mini) {
        const img = new Image()
        img.alt = ''
        el.append(img)
        let id = 0
        engine = {
          choose(value) {
            id = value
          },
          render(_, n) {
            const file = '/models/' + id + '-' + Math.round(n) + '.webp'
            if (img.getAttribute('src') !== file) img.src = file
          },
          dispose() {
            img.remove()
          },
        }
      } else engine = fallback(el)
      wake()
    }
    async function init() {
      if (loading) return
      loading = true
      if (field) {
        const { terrain } = await import('./terrain')
        if (!active) return
        engine = { render: terrain(canvas) }
      } else {
        if (
          state.current.still ||
          (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ||
          !canvas.getContext('webgl2', { alpha: true, antialias: true })
        ) {
          flat()
          return
        }
        const create = mini
          ? (await import('./miniature')).miniature
          : (await import('./optic')).optic
        if (!active) return
        engine = create(canvas)
        el.dataset.mode = 'webgl'
        canvas.addEventListener('webglcontextlost', flat, { once: true })
      }
      wake()
    }
    function point(e: PointerEvent) {
      if (!onScreen || state.current.paused || state.current.still) return
      mx = (e.clientX / innerWidth) * 2 - 1
      my = (e.clientY / innerHeight) * 2 - 1
      wake()
    }
    const reset = () => {
      mx = 0
      my = 0
      wake()
    }
    const visibility = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting && entry.intersectionRatio >= 0.03
        if (onScreen) {
          init().catch(() => {
            if (!field) flat()
          })
          wake()
        }
      },
      { rootMargin: '-56px 0px 0px', threshold: 0.03 },
    )
    visibility.observe(el)
    const dialogs = new MutationObserver(wake)
    dialogs.observe(document.getElementById('root')!, { childList: true })
    const resize = new ResizeObserver(() => {
      width = el.offsetWidth
      wake()
    })
    resize.observe(el)
    const off = progress.on('change', wake)
    update.current = wake
    window.addEventListener('pointermove', point, { passive: true })
    window.addEventListener('pointerdown', point, { passive: true })
    document.addEventListener('pointerleave', reset)
    document.addEventListener('visibilitychange', wake)
    return () => {
      active = false
      cancelAnimationFrame(raf)
      off()
      dialogs.disconnect()
      visibility.disconnect()
      resize.disconnect()
      window.removeEventListener('pointermove', point)
      window.removeEventListener('pointerdown', point)
      document.removeEventListener('pointerleave', reset)
      document.removeEventListener('visibilitychange', wake)
      canvas.removeEventListener('webglcontextlost', flat)
      engine?.dispose?.()
    }
  }, [field, progress, mini])
  return (
    <div
      className={'scene ' + (field ? 'terrain' : mini ? 'miniature' : 'observer')}
      aria-hidden
      ref={view}
    >
      <canvas />
      {model === 6 && <Broadcast channel={channel} />}
      {!field && !mini && <span className="focus-ring" />}
    </div>
  )
}
