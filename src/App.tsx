import { Gallery } from './Booth'
import { links } from './journey'
import { PaperFlight } from './Airmail'
import { useEffect, useState, useRef, useCallback } from 'react'
import { useReducedMotion } from 'motion/react'
import { Passages } from './Passages'
import { Header, Hero } from './Hero'
import { Work, Case } from './Work'
import { Stack } from './Stack'
import { Leadership, Beyond } from './Chapters'
import { MapIndex } from './Map'
import { studies } from './data'
import { mute, play } from './Sound'
import { Dialog } from './Dialog'
import { Contact, Letter } from './Letters'
const path = location.pathname.replace(/\.html$|\/$/, '') || '/'
const current = studies.find((p) => path === '/work/' + p.id)
export default function App() {
  useEffect(links, [])
  const letter = useRef<Record<string, string>>({})
  const [night, theme] = useState(document.documentElement.dataset.theme === 'night')
  const [sound, setSound] = useState(() => {
    try {
      return localStorage.getItem('observer-sound') !== 'off'
    } catch {
      return true
    }
  })
  useEffect(() => {
    if (!sound) return
    const enable = (e: Event) => {
      if ((e.target as Element)?.closest?.('[data-sound-toggle]')) return
      play()
    }
    window.addEventListener('pointerdown', enable)
    window.addEventListener('keydown', enable)
    window.addEventListener('touchend', enable)
    return () => {
      window.removeEventListener('pointerdown', enable)
      window.removeEventListener('keydown', enable)
      window.removeEventListener('touchend', enable)
    }
  }, [sound])
  const [panel, open] = useState('')
  const [paused, pause] = useState(false)
  const reduced = useReducedMotion()
  const stop = paused || !!reduced
  function toggleTheme() {
    const next = night ? 'day' : 'night'
    document.documentElement.dataset.theme = next
    theme(!night)
    try {
      localStorage.setItem('observer-light', next)
    } catch {}
  }
  function toggleSound() {
    try {
      localStorage.setItem('observer-sound', sound ? 'off' : 'on')
    } catch {}
    if (sound) {
      mute()
      setSound(false)
    } else setSound(play())
  }
  useEffect(() => {
    if (path !== '/')
      document.title = current
        ? current.title + ' — Jeeva Pravin P K'
        : 'Page not found — Jeeva Pravin'
    // Restore fragment destinations after the fonts and fixed-size media settle.
    if (
      location.hash &&
      performance
        .getEntriesByType('navigation')
        .every((n) => (n as PerformanceNavigationTiming).type !== 'back_forward')
    ) {
      const id = location.hash.slice(1)
      document.fonts.ready.then(() => {
        if (location.hash.slice(1) === id)
          document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
      })
    }
    return mute
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('paused', stop)
  }, [stop])
  const close = useCallback(() => open(''), [])
  if (path !== '/' && !current)
    return (
      <main className="chapter missing">
        <div className="label">404</div>
        <h1>Off the map.</h1>
        <a className="action" href="/">
          Back home ↗
        </a>
      </main>
    )
  return (
    <>
      <a className="skip" href={current ? '#content' : '#work'}>
        Skip to work
      </a>
      <Header
        open={open}
        night={night}
        paused={stop}
        sound={sound}
        toggleSound={toggleSound}
        toggleTheme={toggleTheme}
        togglePause={() => pause(!paused)}
      />
      {current ? (
        <Case project={current} night={night} paused={stop} />
      ) : (
        <main>
          <Hero night={night} paused={stop} open={open} />
          <Work night={night} paused={stop} />
          <Stack />
          <Leadership paused={stop} />
          <Beyond night={night} paused={stop} />
          <Gallery paused={stop} />
          <Passages paused={stop} />
        </main>
      )}
      <Contact open={open} paused={stop} />
      {panel === 'flight' ? (
        <PaperFlight end={close} />
      ) : (
        panel && (
          <Dialog close={close} kind={panel}>
            {panel === 'portrait' ? (
              <>
                <h2 id="modal-title">Jeeva Pravin P K</h2>
                <img width="920" height="690" src="/jeeva.webp" alt="Jeeva in a garden" />
              </>
            ) : panel === 'letter' ? (
              <Letter cache={letter} open={open} paused={stop} />
            ) : (
              <MapIndex close={close} paused={stop} />
            )}
          </Dialog>
        )
      )}
    </>
  )
}
