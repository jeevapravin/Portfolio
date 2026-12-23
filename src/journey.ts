// Keep native scrolling in charge. A new gesture can take over at any frame.
export let mapTransfer = false
let frame = 0,
  crossing = false
export const navigating = () => !!frame
export function cancelTrip(e?: Event) {
  if (crossing && e instanceof WheelEvent && e.deltaY >= 0) return
  mapTransfer = false
  crossing = false
  cancelAnimationFrame(frame)
  frame = 0
}
export function journey(id: string, duration?: number, fragment = true) {
  const el = document.getElementById(id)
  if (!el) return
  cancelTrip()
  mapTransfer = fragment && duration !== undefined
  crossing = !fragment
  const from = scrollY
  const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
  const to = Math.max(
    0,
    Math.min(
      document.documentElement.scrollHeight - innerHeight,
      from + el.getBoundingClientRect().top - offset,
    ),
  )
  if (duration === 0) {
    window.scrollTo({ top: to, behavior: 'instant' })
    if (location.hash !== '#' + id) history.pushState(null, '', '#' + id)
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        mapTransfer = false
        const focus =
          id === 'about'
            ? document.querySelector<HTMLElement>('.bio')
            : id === 'work'
              ? document.querySelector<HTMLElement>('.first-work')
              : el
        if (focus) {
          focus.tabIndex = -1
          focus.focus({ preventScroll: true })
        }
      }),
    )
    return
  }
  const screens = Math.abs(to - from) / innerHeight
  const stops =
    duration === undefined
      ? Array.from(
          document.querySelectorAll<HTMLElement>(
            '#about,#work,#goalmind,#knowledge-os,#hardware,#workshop,#stack,#leadership,#beyond,#gallery',
          ),
        )
          .map((n) => ({
            pos:
              scrollY +
              n.getBoundingClientRect().top -
              (parseFloat(getComputedStyle(n).scrollMarginTop) || 0),
            id: n.id,
          }))
          .filter((n) => n.pos > Math.min(to, from) + 30 && n.pos < Math.max(to, from) - 30)
          .sort((a, b) => Math.sign(to - from) * (a.pos - b.pos))
      : []
  const path = [{ pos: from, id: '' }, ...stops, { pos: to, id }]
  let start = performance.now(),
    i = 1
  function tick(now: number) {
    const a = path[i - 1].pos,
      b = path[i].pos
    const segment = Math.abs(b - a) / innerHeight
    const chip = path[i].id === 'stack' && b > a
    const time =
      duration ??
      (chip
        ? 1050
        : stops.length
          ? Math.min(1750, 320 + segment * 340)
          : Math.min(2400, 600 + segment * 380))
    const still = document.documentElement.classList.contains('paused') || screens < 0.02
    const t = still ? 1 : Math.min(1, Math.max(0, (now - start) / time))
    const k = 0.25
    const ease = t < k ? (t * t) / (2 * k) : t > 1 - k ? 1 - k - (1 - t) ** 2 / (2 * k) : t - k / 2
    window.scrollTo({ top: still ? to : a + ((b - a) * ease) / (1 - k), behavior: 'instant' })
    if (t === 1 && !still && i < path.length - 1) {
      i++
      start = now + (chip ? 620 : 120)
      frame = requestAnimationFrame(tick)
      return
    }
    if (t < 1) {
      frame = requestAnimationFrame(tick)
      return
    }
    frame = 0
    mapTransfer = false
    crossing = false
    if (!fragment) return
    if (location.hash !== '#' + id) history.pushState(null, '', '#' + id)
    const focus =
      id === 'about' || id === 'work' || id === 'neevcloud'
        ? document.querySelector<HTMLElement>(id === 'about' ? '.bio' : '.first-work')
        : el
    if (focus) {
      focus.tabIndex = -1
      requestAnimationFrame(() => focus.focus({ preventScroll: true }))
    }
  }
  frame = requestAnimationFrame(tick)
}
export function links() {
  const abort = new AbortController()
  const opts = { signal: abort.signal, passive: true }
  for (const name of ['wheel', 'touchstart', 'pointerdown', 'keydown'])
    window.addEventListener(name, cancelTrip, opts)
  document.addEventListener(
    'click',
    (e) => {
      const a = (e.target as Element)?.closest<HTMLAnchorElement>('a[href]')
      if (
        !a ||
        !a.hash ||
        e.defaultPrevented ||
        e.button ||
        e.metaKey ||
        e.shiftKey ||
        e.ctrlKey ||
        e.altKey ||
        a.target ||
        a.origin !== location.origin ||
        a.pathname !== location.pathname ||
        a.closest('dialog,.skip')
      )
        return
      if (!document.getElementById(a.hash.slice(1))) return
      e.preventDefault()
      const id = a.hash.slice(1)
      const target = document.getElementById(id)!
      const direction = Math.sign(target.getBoundingClientRect().top)
      journey(id, 0)
      if (direction && !document.documentElement.classList.contains('paused')) {
        const surface = target.closest('main,footer')
        surface?.animate(
          [
            { opacity: 0, translate: '0 ' + direction * 38 + 'px' },
            { opacity: 1, translate: '0 0' },
          ],
          { duration: 460, easing: 'cubic-bezier(.2,.72,.24,1)' },
        )
      }
    },
    { signal: abort.signal },
  )
  return () => {
    cancelTrip()
    abort.abort()
  }
}
