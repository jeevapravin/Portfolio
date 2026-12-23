import { useState, useEffect, useRef } from 'react'
import { useInView } from 'motion/react'
import { gallery } from './gallery'
import { createPortal } from 'react-dom'
import { Dialog } from './Dialog'

export function Gallery({ paused }: { paused: boolean }) {
  const root = useRef<HTMLElement>(null)
  const present = useInView(root, { amount: 0.85 })
  const [ready, develop] = useState(false)
  const [index, pick] = useState(0)
  const [open, expand] = useState(false)
  const start = useRef(0)
  const current = gallery[index]
  const step = (d: number) => pick((i) => (i + d + gallery.length) % gallery.length)
  useEffect(() => {
    if (!present || ready) return
    const timer = setTimeout(() => develop(true), paused ? 0 : 380)
    return () => clearTimeout(timer)
  }, [present, paused, ready])
  useEffect(() => {
    if (!open) return
    function key(e: KeyboardEvent) {
      if (e.target instanceof HTMLVideoElement) return
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        step(e.key === 'ArrowLeft' ? -1 : 1)
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [open])
  useEffect(() => {
    const row = root.current!.querySelector<HTMLElement>('.snapshots')!
    const frame = row.children[index] as HTMLElement
    if (
      frame.offsetLeft < row.scrollLeft ||
      frame.offsetLeft + frame.offsetWidth > row.scrollLeft + row.clientWidth
    )
      row.scrollTo({
        left: frame.offsetLeft - (row.clientWidth - frame.offsetWidth) / 2,
        behavior: paused ? 'instant' : 'smooth',
      })
  }, [index, paused])
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => (start.current = e.touches[0].clientX),
    onTouchEnd: (e: React.TouchEvent) => {
      const d = e.changedTouches[0].clientX - start.current
      if (Math.abs(d) > 50) step(d > 0 ? -1 : 1)
    },
  }
  const controls = (
    <div className="frame-nav">
      <button aria-label="Previous frame" onClick={() => step(-1)}>
        ←
      </button>
      <span className="mono" aria-live="polite">
        {String(index + 1).padStart(2, '0')} / {gallery.length}
      </span>
      <button aria-label="Next frame" onClick={() => step(1)}>
        →
      </button>
    </div>
  )
  return (
    <section id="gallery" ref={root} className="gallery chapter" data-developed={paused || ready}>
      <div className="label">Gallery</div>
      <div className="booth-title">
        <h2>Photo booth</h2>
        {controls}
      </div>
      <div className="darkroom" {...swipe}>
        <button
          className="negative"
          aria-label={'Enlarge ' + current.caption}
          onClick={() => expand(true)}
        >
          <img src={current.src} key={index} loading="lazy" alt={current.alt} />
          <span className="mono">{current.clip ? '▶ Play clip' : '↗ Full frame'}</span>
        </button>
        <div className="paper-tray">
          <div className="mono">Contact print</div>
          <button
            className="loose"
            disabled={!paused && !ready}
            onClick={() => expand(true)}
            aria-label={'View print of ' + current.caption}
          >
            <img src={current.src} loading="lazy" alt="" />
            <span>{current.caption}</span>
          </button>
        </div>
      </div>
      <div className="snapshots" aria-label="Select a frame">
        {gallery.map((g, i) => (
          <button
            key={g.src}
            aria-pressed={index === i}
            onClick={() => pick(i)}
            aria-label={g.caption}
          >
            <img loading="lazy" alt="" src={g.src} />
            {g.clip && <span>▶</span>}
          </button>
        ))}
      </div>
      {open &&
        createPortal(
          <Dialog close={() => expand(false)} kind="photo">
            <h2 id="modal-title">{current.caption}</h2>
            <div className="full-frame" {...(current.clip ? {} : swipe)}>
              {current.clip ? (
                <video
                  key={index}
                  src={current.clip}
                  aria-label={current.alt}
                  poster={current.src}
                  muted
                  playsInline
                  controls
                  autoPlay={!paused}
                />
              ) : (
                <img alt={current.alt} src={current.src} />
              )}
            </div>
            {controls}
          </Dialog>,
          document.body,
        )}
    </section>
  )
}
