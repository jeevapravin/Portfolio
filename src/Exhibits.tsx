import { wave } from './waves'
import { useState, useEffect, useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'motion/react'
import { Scene } from './scene/Scene'
import { Icon } from './Icon'
import { projects, type Project } from './data'

function Plate({
  travel,
  index,
  children,
}: {
  travel?: import('motion/react').MotionValue<number>
  index: number
  children: React.ReactNode
}) {
  const y = useTransform(() =>
    travel
      ? (1 - Math.min(1, Math.max(0, (travel.get() - 0.731) / 0.172))) *
        (index === 0 ? 0 : 8 - index * 19)
      : 0,
  )
  return (
    <motion.g className="doc-plate" style={{ y }}>
      {children}
    </motion.g>
  )
}
const pipeline = [
  ['GitHub', 'A Markdown push triggers a webhook.'],
  ['Go service', 'The backend syncs changed files and Docusaurus publishes the updated pages.'],
  ['Meilisearch', 'The search index updates so readers can find exact terms in the new text.'],
  [
    'Docs Q&A',
    'For questions, vector retrieval supplies context to the model. Answers stream over SSE.',
  ],
]
export function Pipeline({
  paused,
  travel,
}: {
  paused: boolean
  travel?: import('motion/react').MotionValue<number>
}) {
  const [selected, choose] = useState(0)
  const documentOpacity = useTransform(() =>
    travel ? Math.min(1, Math.max(0, (travel.get() - 0.79) / 0.02)) : 1,
  )
  const [manual, setManual] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const [visible, show] = useState(false)
  const still = useReducedMotion()
  useEffect(() => {
    const check = new IntersectionObserver(([e]) => show(e.isIntersecting), { threshold: 0.32 })
    check.observe(ref.current!)
    return () => check.disconnect()
  }, [])
  useEffect(() => {
    if (!visible || paused || manual || still) return
    const id = setInterval(() => choose((before) => (before + 1) % 4), 3400)
    return () => clearInterval(id)
  }, [manual, visible, paused, still])
  return (
    <div ref={ref} className="pipeline">
      <div className="scope mono">
        <span>Sync architecture</span>
        <span>Illustration</span>
      </div>
      <svg
        role="img"
        aria-label="Exploded view of the four documentation stages. Search and Q&A both use synchronized content."
        viewBox="0 0 560 365"
      >
        <defs>
          <pattern id="mesh" width="17" height="9" patternUnits="userSpaceOnUse">
            <path
              d="M0 4.5l8.5-4.5 8.5 4.5L8.5 9Z"
              stroke="currentColor"
              opacity=".21"
              fill="none"
              strokeWidth=".6"
            />
          </pattern>
        </defs>
        <g stroke="currentColor" strokeDasharray="3 5" opacity=".6">
          <path d="M60 96v192M195 15v223M330 96v192M195 156v189" />
        </g>
        {[3, 2, 1, 0].map((i) => {
          const y = 91 + i * 61,
            on = i === selected
          return (
            <Plate travel={travel} index={i} key={i}>
              <motion.g
                data-lit={on}
                initial={false}
                animate={{ y: on && !paused && !still ? -10 : 0 }}
                transition={{ type: 'spring', damping: 22, stiffness: 155 }}
              >
                <g transform={'translate(195 ' + y + ')'}>
                  <path
                    d="M-141 0 0 69 141 0v10L0 80l-141-70Z"
                    fill={on ? 'var(--orange)' : 'var(--edge)'}
                    stroke="currentColor"
                  />
                  <path
                    d="M0-69 141 0 0 69-141 0Z"
                    stroke="currentColor"
                    fill={
                      on
                        ? 'var(--sky)'
                        : i === 1
                          ? 'var(--sage)'
                          : i === 3
                            ? 'var(--layer-lilac)'
                            : 'var(--surface)'
                    }
                  />
                  <path d="M0-69 141 0 0 69-141 0Z" fill="url(#mesh)" />
                  <g
                    transform="matrix(.96 .47 -1 .49 0 0)"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    fill="none"
                  >
                    {i === 0 ? (
                      <motion.g style={{ opacity: documentOpacity }}>
                        <path fill="var(--orange)" d="M-37-43h57l17 17v69h-74Z" />
                        <path
                          stroke="#fff"
                          d="M20-43v17h17M-24-16H9M-24-2H24M-24 12H17M-24 26h26"
                        />
                      </motion.g>
                    ) : (
                      Array.from({ length: i + 1 }, (_, j) => (
                        <rect
                          key={j}
                          x={-34 + j * 15}
                          y="-30"
                          width="10"
                          height="63"
                          fill="var(--ink)"
                        />
                      ))
                    )}
                  </g>
                  {[0, 1, 2].map((j) => (
                    <circle
                      key={j}
                      cx={105 + j * 9}
                      cy={23 - j * 4.5}
                      r="2.4"
                      fill={j === 0 ? 'var(--orange)' : 'var(--paper)'}
                    />
                  ))}
                  <path d="M123-16h44l14-14h22" stroke="currentColor" strokeWidth="1" fill="none" />
                  <circle cx="123" cy="-16" r="4" fill={on ? 'var(--orange)' : 'currentColor'} />
                  <text
                    fill="currentColor"
                    x="209"
                    y="-25"
                    fontSize="18"
                    fontWeight={on ? 700 : 450}
                  >
                    {pipeline[i][0]}
                  </text>
                </g>
              </motion.g>
            </Plate>
          )
        })}
        <motion.rect
          width="8"
          height="8"
          x="49"
          fill="var(--orange)"
          initial={false}
          animate={{ y: 85 + selected * 61 }}
          transition={{ duration: paused || still ? 0 : 0.44 }}
        />
      </svg>
      <div className="tabline">
        {pipeline.map(([title], i) => (
          <button
            key={title}
            aria-pressed={selected === i}
            onClick={() => {
              choose(i)
              setManual(true)
            }}
          >
            {title}
          </button>
        ))}
      </div>
      <p className="readout">{pipeline[selected][1]}</p>
    </div>
  )
}
const stages = [
  ['Plan', 'FastAPI breaks the question into smaller research tasks.'],
  ['Search', 'Search the web for the first task with Tavily.'],
  ['Analyze', 'Gemini uses earlier findings. Pydantic checks the shape of each result.'],
  ['Decide', 'Combine evidence, risks and next steps into a final verdict.'],
]
function Research({ paused }: { paused: boolean }) {
  const [step, set] = useState(0)
  const [running, run] = useState(false)
  const still = useReducedMotion()
  useEffect(() => {
    if (!running || paused || still) return
    const id = setTimeout(() => {
      if (step < 3) set(step + 1)
      else run(false)
    }, 2300)
    return () => clearTimeout(id)
  }, [running, step, paused, still])
  function choose(i: number) {
    run(false)
    set(i)
  }
  return (
    <div className="research">
      <div className="instrument">
        <div className="scope mono">
          <span>AI lab / 03</span>
          <span>Illustrative SSE stream</span>
        </div>
        <svg viewBox="0 0 550 260" aria-hidden="true">
          {Array.from({ length: 25 }, (_, i) => (
            <path
              key={i}
              d={'M' + (12 + i * 22) + ' 28v195'}
              stroke="currentColor"
              opacity=".13"
              strokeDasharray="2 5"
            />
          ))}
          {Array.from({ length: 15 }, (_, i) => {
            const y = (i - 7) * 9
            const curve = wave([78, 210, 342, 474], 130, y * 1.7)
            return (
              <g key={i}>
                <path d={curve} fill="none" stroke="var(--trace)" opacity=".19" />
                <motion.path
                  initial={false}
                  animate={{ pathLength: (step + 1) / 4, opacity: 0.5 + Math.cos(i) * 0.26 }}
                  d={curve}
                  fill="none"
                  stroke="var(--trace)"
                  strokeWidth="1.35"
                  transition={{ duration: still || paused ? 0 : 0.74 }}
                />
              </g>
            )
          })}
          {[78, 210, 342, 474].map((x, i) => (
            <g key={x}>
              <path
                d={'M' + x + ' 33v188'}
                stroke="currentColor"
                opacity=".45"
                strokeDasharray="3 3"
              />
              <circle
                cx={x}
                cy="130"
                r={i === step ? 22 : 14}
                stroke="currentColor"
                strokeWidth="1.2"
                fill={step === i ? 'var(--orange)' : 'var(--paper)'}
              />
              <text
                x={x}
                y="136"
                fontSize="17"
                textAnchor="middle"
                fill={i === step ? '#131510' : 'currentColor'}
              >
                {i + 1}
              </text>
            </g>
          ))}
        </svg>
        <div className="stream mono" aria-live="polite">
          <span>FastAPI</span>
          <motion.span key={step} initial={{ x: still || paused ? 0 : -12 }} animate={{ x: 0 }}>
            {['Task list', 'Web sources', 'Findings', 'Verdict'][step]} →
          </motion.span>
          <span>React</span>
        </div>
        <div className="terminal">
          <div className="mono">Sample question</div>How could a robot navigate indoors?
          <div className="packet" key={step}>
            <span className="mono">0{step + 1} ↳ </span>
            {
              [
                'Compare positioning methods.',
                'Look up radio ranging.',
                'Signal strength varies by device.',
                'Test each beacon at known distances.',
              ][step]
            }
          </div>
        </div>
      </div>
      <div className="tabline">
        {stages.map(([label], i) => (
          <button key={label} aria-pressed={step === i} onClick={() => choose(i)}>
            {label}
          </button>
        ))}
      </div>
      <div className="playrow">
        <p className="readout">{stages[step][1]}</p>
        <button
          className="action"
          onClick={() => {
            if (paused || still) choose((step + 1) % 4)
            else if (running) run(false)
            else {
              if (step === 3) set(0)
              run(true)
            }
          }}
        >
          {paused || still
            ? 'Next'
            : running
              ? 'Pause'
              : step === 3
                ? 'Replay'
                : step > 0
                  ? 'Resume'
                  : 'Play'}{' '}
          <Icon name="right" size={16} />
        </button>
      </div>
    </div>
  )
}

const questions = [
  ['How does the robot know where it is?', 3, 'distance estimates', 'trilateration'],
  ['What keeps the docs up to date?', 0, 'webhook', 'Markdown'],
  ['How do research results reach the browser?', 1, 'SSE', 'React'],
] as const
function Retrieval({ paused }: { paused: boolean }) {
  const [q, ask] = useState(0)
  const [mode, set] = useState(1)
  const [question, source, a, b] = questions[q]
  const still = useReducedMotion()
  const passage = projects[source]
  // Fixed passages make the comparison repeatable without querying a private index.
  const excerpt = [
    'We used those distance estimates for 2D trilateration.',
    'I built the webhook sync for Markdown, integrated Meilisearch and worked on deployment with Docker and Nginx.',
    'React receives progress and findings over SSE.',
  ][q]
  return (
    <div className="retrieval">
      <label className="mono" htmlFor="example">
        Local archive / Illustrative retrieval
      </label>
      <select id="example" value={q} onChange={(e) => ask(+e.target.value)}>
        {questions.map(([s], i) => (
          <option value={i} key={s}>
            {s}
          </option>
        ))}
      </select>
      <div className="shelves" aria-hidden>
        {Array.from({ length: 25 }, (_, i) => {
          if (i === 13)
            return (
              <i className="verdict-slot" key={i}>
                <span>Verdict</span>
              </i>
            )
          const active = mode === 1 && (i === 4 + source * 4 || i === 2 + q * 2)
          return (
            <motion.i
              animate={{ y: active ? -23 : 0, rotate: active ? -5 : 0 }}
              transition={{ duration: still || paused ? 0 : 0.45 }}
              className={active ? 'found' : ''}
              key={i}
            >
              <span>
                {i % 5 === 0 ? 'OS / ' : ''}
                {String(i + 1).padStart(2, '0')}
              </span>
            </motion.i>
          )
        })}
      </div>
      <div className="tabline">
        {['Exact terms', 'Hybrid retrieval'].map((s, i) => (
          <button key={s} aria-pressed={mode === i} onClick={() => set(i)}>
            {s}
          </button>
        ))}
      </div>
      <p className="readout" aria-live="polite">
        {mode ? (
          <>
            <b>{passage.title}</b> · “{excerpt}”
          </>
        ) : (
          <>
            No exact phrase match. The relevant passage uses “{a}” and “{b}
            ”.
          </>
        )}
      </p>
    </div>
  )
}
export function Visual({ project, paused }: { project: Project; paused: boolean }) {
  if (project.id === 'neevcloud') return <Pipeline paused={paused} />
  if (project.id === 'goalmind') return <Research paused={paused} />
  return <Retrieval paused={paused} />
}

export function Beacon({ paused, study = false }: { paused: boolean; study?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const still = useReducedMotion() || paused
  const [override, set] = useState<number | null>(null)
  const [index, change] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (override === null) change(Math.min(3, Math.floor(v * 4 + 0.002)))
  })
  const t = useTransform(() =>
    override !== null ? override / 3 : still ? index / 3 : scrollYProgress.get(),
  )

  const steps = [
    ['Measure', 'Read the signal strength from three fixed ESP-NOW beacons.'],
    [
      'Calibrate',
      'Fit a separate path-loss model to each radio using measurements at known distances.',
    ],
    [
      'Locate',
      'Convert each reading to a distance. Trilateration estimates the point where all three ranges meet.',
    ],
    ['Steer', 'Use the updated position to steer the robot toward its target.'],
  ]
  return (
    <section ref={ref} className="beacon" id="hardware">
      <div className="pinned">
        <Scene progress={t} night={true} field paused={paused} />

        <div className="sim mono">Simulated signals</div>
        <div className="beacon-text">
          <div className="label">Signal Field</div>
          <h2>{study ? 'Trilateration' : 'Beacon Bot'}</h2>
          <p>
            {study
              ? 'Three radios, one position estimate.'
              : 'How can an ESP32 robot find its way indoors?'}
          </p>
          <div className="tabline">
            {steps.map(([title], i) => (
              <button
                key={title}
                aria-pressed={i === index}
                onClick={() => {
                  set(i)
                  change(i)
                }}
              >
                {title}
              </button>
            ))}
          </div>
          <p className="readout signal-readout">
            {steps.map(([title, text], i) => (
              <span key={title} aria-hidden={i !== index}>
                {text}
              </span>
            ))}
          </p>
          <button
            className="tiny"
            style={{ visibility: override === null ? 'hidden' : 'visible' }}
            onClick={() => {
              set(null)
              change(Math.min(3, Math.floor(scrollYProgress.get() * 4 + 0.002)))
            }}
          >
            Follow scroll ↺
          </button>
          {!study && <CaseLink project={projects[3]} />}
        </div>
      </div>
    </section>
  )
}
export function CaseLink({ project }: { project: Project }) {
  return (
    <a className="action case-link" href={'/work/' + project.id}>
      Read case study <Icon name="arrow" size={18} />
    </a>
  )
}
