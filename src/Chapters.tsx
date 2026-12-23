import { Sky } from './Night'
import { Earth, Destinations } from './Atlas'
import { useRef, useState } from 'react'
import { motion, useReducedMotion, useTransform, useScroll } from 'motion/react'
import { Remote, Alps } from './AfterHours'
import { Scene } from './scene/Scene'
import type { Appearance } from './Work'
import { useMotionValueEvent, useInView } from 'motion/react'
import { awards } from './data'
import { Icon } from './Icon'

export function Leadership({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 52%', 'end 60%'] })
  const [active, focus] = useState(-1)
  const climberTop = useTransform(p, [0, 1], ['0%', '100%'])
  const still = useReducedMotion() || paused
  return (
    <section id="leadership" className="chapter leadership">
      <div className="label">Experience</div>
      <h2>Along the way</h2>
      <div className="record" ref={ref}>
        <motion.svg
          className="climber"
          aria-hidden
          style={still ? {} : { top: climberTop }}
          viewBox="0 0 42 42"
          fill="var(--paper)"
          stroke="currentColor"
          strokeWidth="2.2"
        >
          <path d="M14 14V5m-9 18h5m22 0h5M11 37v-5m20 5v-5" />
          <path d="M7 14h28v18H7z" />
          <circle cx="14" cy="5" r="3" fill="var(--orange)" />
          <circle cx="19" cy="23" r="6" fill="var(--sky)" />
          <circle cx="20" cy="22" r="2" fill="var(--ink)" />
          <path d="M28 20v6" stroke="var(--orange)" />
        </motion.svg>
        <motion.div className="line" style={still ? {} : { scaleY: p }} />
        {[
          [
            'Apr – Jul 2026',
            'NeevCloud',
            'Software Engineering Intern · Remote\nI led the documentation migration, built the Markdown sync pipeline and tested more than 25 MCP servers for an internal AI coding IDE.',
            '/work/neevcloud',
          ],
          awards[1],
          awards[2],
          [
            '2024 – 2028',
            'Shiv Nadar University Chennai',
            'B.Tech · Computer Science Engineering (IoT)\nCGPA 8.98 / 10',
            '',
          ],
          awards[0],
          awards[3],
        ].map(([date, title, body, url], i) => (
          <div className="achievement" data-current={active === i} key={title}>
            <span className="mono">{date}</span>
            <h3>
              <button aria-expanded={active === i} onClick={() => focus(active === i ? -1 : i)}>
                {title} <span aria-hidden>{active === i ? '−' : '+'}</span>
              </button>
            </h3>
            <div>
              <p>{body}</p>
              {active === i && (
                <div className="log-detail">
                  {i < 3 ? (
                    <a href={['/work/neevcloud', '/work/goalmind', '/work/fuel-blends'][i]}>
                      {
                        [
                          'Follow a Markdown push',
                          'Trace the research stages',
                          'Explore the blend model',
                        ][i]
                      }{' '}
                      ↗
                    </a>
                  ) : i === 3 ? (
                    <img src="/photos/9568.webp" alt="A group portrait on campus" />
                  ) : i === 4 ? (
                    <a href="#contact">Get in touch about a science event ↗</a>
                  ) : (
                    <a href="/resume.pdf">View résumé ↗</a>
                  )}
                </div>
              )}
              {title.startsWith('Shell') && (
                <a className="inline-link mr-5" href="/work/fuel-blends">
                  Research notes <Icon name="arrow" size={16} />
                </a>
              )}
              {url && (
                <a className="inline-link" href={url}>
                  Project <Icon name="arrow" size={16} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
const interests = [
  [
    'Space',
    'A good science fact leaves me with three more questions. Space is where that curiosity keeps taking me.',
  ],
  ['Dance', 'I love how changing the timing of one step can change the feel of an entire dance.'],
  [
    'Cartoons',
    'I still love the kind of cartoon where a curious idea and a few spare parts turn into an afternoon adventure.',
  ],
  [
    'Travel',
    'I want to explore more of the world. There are so many places I’ve only seen on a map.',
  ],
]
const rooms = ['Observatory', 'Dance floor', 'Childhood cartoons', 'Departure gate']
export function Beyond({ night, paused }: Appearance) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [index, set] = useState(0)
  const [place, select] = useState(0)
  const [mode, aim] = useState(0)
  const [tempo, setTempo] = useState(1)
  const [channel, tune] = useState(0)
  const quiet = useReducedMotion()
  const visible = useInView(ref)
  const pose = useTransform(p, (v) => (paused ? 0.5 : v))
  const glide = useTransform(p, [0, 1], ['-3%', '2%'])
  useMotionValueEvent(p, 'change', (v) => {
    if (
      !paused &&
      !quiet &&
      ref.current &&
      ref.current.offsetHeight > ref.current.firstElementChild!.clientHeight + 1
    )
      set(Math.round(v * (interests.length - 1)))
  })
  function choose(i: number) {
    const el = ref.current!
    const extent = el.offsetHeight - el.firstElementChild!.clientHeight
    if (paused || quiet || extent < 10) {
      set(i)
      return
    }

    window.scrollTo({
      top: window.scrollY + el.getBoundingClientRect().top + (extent * i) / (interests.length - 1),
      behavior: 'instant',
    })
    set(i)
  }
  return (
    <section id="beyond" className={'afterhours' + (quiet ? ' quiet' : '')} ref={ref}>
      <div className="night-stage" data-room={index >= 2 ? index + 1 : index}>
        <i className="north-light" aria-hidden />
        <motion.svg
          className="horizon"
          viewBox="0 0 1500 720"
          preserveAspectRatio="none"
          aria-hidden
          style={paused ? {} : { x: glide }}
        >
          {Array.from({ length: 100 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 197) % 1500}
              cy={(i * i * 53) % 540}
              r={i % 6 === 0 ? 2 : 1}
              fill="white"
              opacity={0.25 + (i % 5) * 0.13}
            />
          ))}
          {visible && (
            <g className="shooting">
              <path
                d="M485 200l128-54"
                stroke="#fff"
                strokeDasharray="32 5 13 5 8 8 4 7"
                strokeWidth="2"
              />
              <circle cx="485" cy="200" r="3" fill="#fff" />
            </g>
          )}
          <path
            d="M0 580L180 445 410 516 730 444 838 467 1140 353 1230 420 1290 399 1500 462V720H0"
            fill="var(--far)"
          />
          <path d="M0 510Q170 468 404 561T890 540T1500 456V720H0" fill="var(--grove)" />
          {Array.from({ length: 116 }, (_, i) => {
            const x = i * 13.5,
              y = 605 + 42 * Math.sin(x / 138) - x / 21
            return (
              <path
                key={i}
                d={
                  'M' +
                  x +
                  ' ' +
                  y +
                  'l13 -' +
                  (40 + ((i * i) % 43)) +
                  ' 13 ' +
                  (40 + ((i * i) % 43)) +
                  'v130h-26Z'
                }
                fill="var(--trees)"
              />
            )
          })}
          <path d="M0 558Q320 536 700 595T1500 493V720H0" fill="var(--trees)" />
        </motion.svg>
        {index === 3 && place === 0 && <Alps />}
        <div className="scope">
          <div className="label">Beyond tech</div>
        </div>
        <div className="night-view">
          <div className="room-copy" aria-live="polite">
            <div className="mono">{rooms[index]}</div>
            <h2 key={index}>{interests[index][0]}</h2>
            {index === 2 ? (
              <Remote channel={channel} tune={tune} />
            ) : index === 3 ? (
              <Destinations index={place} choose={select} />
            ) : index === 0 ? (
              <Sky mode={mode} choose={aim} paused={paused} />
            ) : (
              <p>{interests[index][1]}</p>
            )}

            {index === 1 && (
              <div className="modes">
                {['Half time', 'On beat', 'Double time'].map((label, i) => (
                  <button key={label} aria-pressed={tempo === i} onClick={() => setTempo(i)}>
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="plinth">
            {index === 3 ? (
              <Earth index={place} choose={select} paused={paused} />
            ) : (
              <>
                {index === 1 && (
                  <div
                    className="rhythm"
                    aria-hidden
                    style={{ animationDuration: [2.4, 1.2, 0.6][tempo] + 's' }}
                  />
                )}
                <Scene
                  tempo={index === 1 ? [0.5, 1, 2][tempo] : 1}
                  channel={channel}
                  model={index === 2 ? 6 : 3 + index}
                  progress={pose}
                  night={index === 0 || night}
                  paused={paused}
                />
              </>
            )}
          </div>
        </div>
        <div className="tabline">
          {interests.map(([label], i) => (
            <button key={label} aria-pressed={index === i} onClick={() => choose(i)}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
