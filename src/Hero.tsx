import { Airfield, Courier } from './scene/Airfield'
import { OpeningProject } from './Work'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { Scene } from './scene/Scene'
import { Icon } from './Icon'

export type Controls = { night: boolean; paused: boolean; open: (s: string) => void }
export const chapters = [
  ['home', 'Observer'],
  ['about', 'About'],
  ['work', 'NeevCloud'],
  ['goalmind', 'GoalMind'],
  ['knowledge-os', 'Knowledge OS'],
  ['hardware', 'Beacon Bot'],
  ['workshop', 'Workshop'],
  ['stack', 'Tech stack'],
  ['leadership', 'Experience'],
  ['beyond', 'Beyond tech'],
  ['gallery', 'Gallery'],
  ['contact', 'Contact'],
]
export function Header({
  night,
  paused,
  open,
  toggleTheme,
  toggleSound,
  togglePause,
  sound,
}: Controls & {
  toggleTheme: () => void
  toggleSound: () => void
  togglePause: () => void
  sound: boolean
}) {
  const [time, setTime] = useState(new Date())
  const [dock, setDock] = useState(false)
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 15000)
    const detail = document.querySelector<HTMLElement>('main.study #hardware')
    const bar = document.querySelector('header')!
    function update() {
      if (detail) {
        const rect = detail.getBoundingClientRect()
        bar.classList.toggle(
          'over-field',
          rect.top <= bar.offsetHeight && rect.bottom > bar.offsetHeight,
        )
      }
      setDock(scrollY > innerHeight * 2.84 || !document.getElementById('home'))
    }
    update()
    addEventListener('scroll', update, { passive: true })
    return () => {
      clearInterval(timer)
      removeEventListener('scroll', update)
    }
  }, [])
  return (
    <header className={dock ? 'docked' : ''}>
      <a href="/#home" className="logo" aria-label="Jeeva Pravin home">
        <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden fill="currentColor">
          <path d="M31 15 39 6" stroke="currentColor" strokeWidth="4" />
          <path d="M4 18 12 10H32L43 20V35L34 44H13L4 35Z" />
          <circle cx="23" cy="27" r="12.5" fill="var(--paper)" />
          <circle cx="23" cy="27" r="8" />
          <circle className="glint" cx="26" cy="24" r="3.2" fill="var(--paper)" />
          <circle cx="40" cy="6" r="5.5" fill="var(--orange)" />
        </svg>
      </a>
      <div className="place">
        Chennai, IN{' '}
        <time>
          {time.toLocaleTimeString('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Asia/Kolkata',
          })}{' '}
          IST
        </time>
      </div>
      <nav aria-label="Main">
        <a href="/#about">About</a>
        <a href="/#work">Work</a>
        <a href="/resume.pdf" target="_blank" rel="noopener">
          Résumé <Icon name="arrow" size={14} />
        </a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="utils">
        <button
          className="pause"
          title={paused ? 'Resume motion' : 'Pause motion'}
          aria-label={paused ? 'Resume motion' : 'Pause motion'}
          aria-pressed={paused}
          onClick={togglePause}
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
            <path d={paused ? 'M5 2 18 10 5 18Z' : 'M5 3h3v14H5zM12 3h3v14h-3z'} />
          </svg>
        </button>
        <button
          aria-label={sound ? 'Mute sound' : 'Enable sound'}
          title={sound ? 'Mute sound' : 'Enable sound'}
          aria-pressed={sound}
          data-sound-toggle
          onClick={toggleSound}
        >
          <svg
            width="19"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path
              d={
                sound
                  ? 'M2 10v4M6 8v8M10 3v18M14 7v10M18 5v14M22 10v4'
                  : 'M2 11v2M6 10v4M10 8v8M14 10v4M18 9v6M22 11v2'
              }
            />
          </svg>
        </button>
        <button
          title={night ? 'Daylight' : 'Nightfall'}
          aria-label={night ? 'Switch to day' : 'Switch to night'}
          onClick={toggleTheme}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            strokeWidth="1.6"
            stroke="currentColor"
            fill="none"
          >
            <circle cx="12" cy="12" r="8.8" />
            <path fill="currentColor" d="M12 3a9 9 0 0 1 0 18z" />
          </svg>
        </button>
        <button
          title="Explore chapters"
          aria-label="Open map"
          className="map-btn"
          onClick={() => open('map')}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeWidth="3" strokeDasharray="3 4" d="M3.5 5h18M3.5 12h18M3.5 19h18" />
          </svg>
          <span>Map</span>
        </button>
      </div>
    </header>
  )
}
function portraitStage() {
  return (
    !matchMedia('(max-height:600px) and (min-aspect-ratio:12/10)').matches &&
    matchMedia('(max-width:739px), (max-aspect-ratio:92/100)').matches
  )
}
function TapBot({ paused }: { paused: boolean }) {
  const [tap, setTap] = useState(0)
  const [base, setBase] = useState(false)
  const [open, show] = useState(false)
  useEffect(() => {
    if (!tap) return
    const timer = setTimeout(() => show(false), base ? 1150 : 2750)
    return () => clearTimeout(timer)
  }, [tap, base])
  function react(bottom: boolean) {
    const bot = document.querySelector<HTMLElement>('.observer')
    if (bot && !paused) {
      bot.dataset.response = String(performance.now())
      bot.animate(
        [
          { rotate: '0deg' },
          { rotate: '-3deg', translate: '0 -1%' },
          { rotate: '2deg' },
          { rotate: '-1deg' },
          { rotate: '0deg' },
        ],
        { duration: 510, easing: 'ease-out' },
      )
    }
    setBase(bottom)
    setTap((n) => n + 1)
    show(true)
  }
  const notes = [
    'Try the map. I lost a signal.',
    'Meet me in the Chennai sky.',
    'I’ve got mail at the last stop.',
    'Try tuning the TV in Cartoons.',
  ]
  return (
    <div className="tap-bot">
      <button aria-label="Tap Observer for a message" onClick={() => react(false)} />
      <button aria-label="Tap Observer’s base" onClick={() => react(true)} />
      <div role="status">
        {open && (
          <div className={base ? 'buddy' : 'air-note'} key={tap}>
            {base ? (
              <img alt="A cheeky surprise" src="/buddy.webp" />
            ) : (
              <>
                <svg viewBox="0 0 96 75">
                  <path fill="#ff9c67" d="M0 15L96 0 28 38Z" />
                  <path fill="#f9512c" d="M28 38L96 0 65 64Z" />
                  <path fill="#9b3522" d="M28 38L96 0 23 60Z" />
                </svg>
                {notes[(tap - 1) % notes.length]}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
export function Hero({ night, paused, open }: Controls) {
  const root = useRef<HTMLDivElement>(null),
    name = useRef<HTMLHeadingElement>(null)
  const { scrollYProgress: p } = useScroll({ target: root, offset: ['start start', 'end start'] })
  const reduced = useReducedMotion() || paused
  const [beat, setBeat] = useState(0)

  const [phone, small] = useState(portraitStage)
  useLayoutEffect(() => {
    const update = () => {
      const el = name.current!
      const narrow = portraitStage()
      small(narrow)

      el.style.fontSize = '100px'
      const width = el.offsetWidth
      el.style.fontSize =
        Math.min(
          (document.documentElement.clientWidth * (narrow ? 0.905 : 0.921) * 100) / width,
          innerHeight * (narrow ? 0.155 : 0.335),
        ) + 'px'
    }
    update()
    let mounted = true
    document.fonts.ready.then(() => {
      if (mounted) update()
    })
    addEventListener('resize', update)
    return () => {
      mounted = false
      removeEventListener('resize', update)
    }
  }, [])

  // The runway measures physical scroll travel. The fixed visual stage can grow
  // beyond one screen to accommodate the complete project at small sizes.
  const t = useTransform(p, (v) => (reduced ? (v < 0.31 ? 0 : v < 0.72 ? 0.5 : 1) : v))
  function sync(v: number) {
    setBeat(v < 0.354 ? 0 : v < 0.644 ? 1 : v < 0.84 ? 2 : 3)
  }
  useMotionValueEvent(t, 'change', sync)
  useEffect(() => sync(t.get()), [t, reduced])
  const out = useTransform(t, [0, 0.078, 0.181], [1, 1, 0])
  const leftWord = useTransform(t, [0.04, 0.24], ['0%', '-18%'])
  const rightWord = useTransform(t, [0.04, 0.24], ['0%', '18%'])
  const lift = useTransform(t, [0, 0.22], ['0%', '-31%'])
  const cut = useTransform(
    t,
    [0.104, 0.195],
    ['inset(-8% -9% -12% -9%)', 'inset(110% -9% -12% -9%)'],
  )
  const travel = [0, 0.11, 0.255, 0.43, 0.55, 0.66, 0.745]
  const left = useTransform(
    t,
    travel,
    phone
      ? ['50%', '50%', '50%', '50%', '50%', '50%', '50%']
      : ['50%', '51%', '63%', '72%', '72%', '64%', '53%'],
  )
  const top = useTransform(
    t,
    travel,
    phone
      ? ['45%', '45%', '39%', '26%', '26%', '29%', '37%']
      : ['53%', '51%', '51%', '50%', '50%', '49%', '44%'],
  )
  const zoom = useTransform(
    t,
    travel,
    phone ? [1, 1.05, 0.98, 0.72, 0.71, 0.63, 0.2] : [1, 1.095, 1.13, 1.025, 1, 0.84, 0.2],
  )
  const center = useTransform(t, [0, 0.2], [phone ? '-50%' : '-39.6%', '-50%'])
  const machine = useTransform(
    t,
    [0, 0.115, 0.32, 0.48, 0.62, 0.73],
    [0, 0.12, 0.49, 0.78, 0.88, 1],
  )
  const shade = useTransform(t, [0, 0.11, 0.245], [0.52, 0.26, 0])
  const hide = useTransform(t, [0.628, 0.707], [1, 0])
  const mid = useTransform(t, [0.18, 0.217, 0.306, 0.339], [0, 1, 1, 0])
  const question = useTransform(t, [0.15, 0.245, 0.36], ['27%', '0%', '-24%'])
  const about = useTransform(t, [0.339, 0.376, 0.603, 0.644], [0, 1, 1, 0])
  const rise = useTransform(t, [0.33, 0.43, 0.593, 0.676], ['16%', '0%', '0%', '-19%'])
  const scan = useTransform(t, [0.155, 0.235, 0.55, 0.645], [0, 0.88, 0.78, 0])
  const border = useTransform(t, [0.08, 0.51, 0.7], [0, 96, 124])
  const lead = useTransform(t, [0.644, 0.698, 0.806, 0.837], [0, 1, 1, 0])
  const panel = useTransform(t, [0.683, 0.755], [0, 1])
  const details = useTransform(t, [0.837, 0.886], [0, 1])
  const rail = useTransform(
    t,
    [0.837, 0.909],
    ['inset(-4% -4% 104% -4%)', 'inset(-4% -4% -4% -4%)'],
  )
  const flightMask = useTransform(
    t,
    [0.685, 0.885],
    ['circle(0% at 63% 41%)', 'circle(110% at 63% 41%)'],
  )
  const bottom = useTransform(t, [0.615, 0.694], [1, 0])
  return (
    <section id="home" className="journey opening">
      <div className="runway" ref={root} aria-hidden />
      <div id="about" className="waypoint" aria-hidden />
      <div id="work" className="waypoint" aria-hidden />
      <div id="neevcloud" className="waypoint" aria-hidden />
      <div className="tracking">
        <div className="set" data-beat={beat}>
          <Airfield t={t} />
          <motion.h1
            ref={name}
            style={{ opacity: out, y: lift, clipPath: cut }}
            aria-label="Jeeva Pravin"
          >
            <motion.span style={{ x: leftWord }}>
              J<span className="je">e</span>e<span className="va">v</span>a
            </motion.span>{' '}
            <motion.span style={{ x: rightWord }}>
              P<span className="ra">r</span>av<span className="in">i</span>n
            </motion.span>
          </motion.h1>
          <motion.div
            className="assembly"
            style={{ left, top, x: center, y: '-50%', scale: zoom, opacity: hide }}
          >
            <motion.div className="contact-shadow" style={{ opacity: shade }} />
            <motion.div
              aria-hidden
              className="optical-gauge"
              style={{ opacity: scan, rotate: border }}
            >
              <svg viewBox="0 0 500 500" fill="none" stroke="currentColor">
                <circle cx="250" cy="250" r="220" strokeWidth=".65" />
                <circle cx="250" cy="250" r="213" strokeWidth="7" strokeDasharray="1 11" />
                <circle
                  cx="250"
                  cy="250"
                  r="220"
                  strokeWidth="4"
                  strokeDasharray="74 271.58"
                  stroke="var(--orange)"
                />
                <path d="M20 250H480M250 20V480" strokeDasharray="3 6" />
              </svg>
            </motion.div>
            <Scene progress={machine} night={night} paused={paused || beat === 3} />
            {beat === 0 && <TapBot paused={paused} />}
          </motion.div>
          <motion.div style={{ opacity: out }} className="intro">
            <p>I build systems that connect code to the physical world.</p>
          </motion.div>
          <motion.div aria-hidden className="mid" style={{ opacity: mid, y: question }}>
            How does
            <br />
            it work?
          </motion.div>
          <motion.div className="bio" style={{ opacity: about, y: rise }} inert={beat !== 1}>
            <button className="profile" onClick={() => open('portrait')}>
              <img loading="lazy" src="/jeeva.webp" alt="" />
              <span className="mono">Jeeva Pravin P K</span>
              <Icon name="arrow" size={17} />
            </button>
            <h2>About me</h2>
            <p>
              I’m a computer science undergraduate in Chennai. I like taking things apart to find
              out how they work. Lately that’s meant measuring Wi-Fi signals on an arena floor and
              building search tools for developers.
            </p>
            <div className="education">
              <strong>Shiv Nadar University Chennai</strong>
              <br />
              B.Tech · Computer Science Engineering (IoT)
              <br />
              2024 – 2028 &nbsp; / &nbsp; CGPA 8.98 / 10
            </div>
            <a className="action" href="#work">
              Explore my work <Icon name="arrow" size={18} />
            </a>
          </motion.div>

          <motion.div className="midnight-ridge" aria-hidden style={{ opacity: lead }} />
          <motion.div className="handoff-title" aria-hidden style={{ opacity: lead }}>
            <h2>
              One file.
              <br />
              Three paths.
            </h2>
            <p>Publish the page, index the text and answer questions from the same source.</p>
          </motion.div>
          <motion.div className="bottom mono" style={{ opacity: bottom }} inert={beat > 1}>
            <span aria-hidden />
            <a href={beat === 1 ? '#work' : '#about'}>
              {beat === 1 ? 'Selected work' : 'Scroll to explore'}
              <Icon name="down" size={16} />
            </a>
            <a href={beat === 1 ? '#home' : '#work'}>
              {beat === 1 ? 'Back to top' : 'View work'}{' '}
              <Icon name={beat === 1 ? 'up' : 'arrow'} size={15} />
            </a>
          </motion.div>
          <motion.div className="reveal-sheet" aria-hidden style={{ clipPath: flightMask }} />
        </div>
        <motion.div
          className="first-work"
          style={{ opacity: panel, '--details': details } as import('motion/react').MotionStyle}
          inert={beat !== 3}
        >
          <OpeningProject t={t} rail={rail} paused={paused || beat !== 3} />
        </motion.div>
        <div className="courier-layer">
          <Courier t={t} phone={phone} />
        </div>
      </div>
    </section>
  )
}
