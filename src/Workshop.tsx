import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Scene } from './scene/Scene'
import { notebooks } from './data'
import { CaseLink } from './Exhibits'
import type { Appearance } from './Work'

const assembly = [
  ['Start with the part that carries everything.', 'Chassis'],
  ['Fit the part that stores liquid for the nozzle.', 'Tank'],
  ['Now give the rover a way to inspect each plant.', 'Sensor'],
  ['Ready to roll. The rover can check a plant before it sprays.', 'Complete'],
]
const actions = [
  ['Inspect', 'Check the plant before deciding whether to spray.'],
  ['Treat', 'Spray the affected plant or skip it if no treatment is needed.'],
  ['Advance', 'Move to the next plant and repeat the check.'],
]
const loops = [
  actions,
  [
    ['Listen', 'A sound input triggers the mechanism.'],
    ['Open', 'The servo moves the lid.'],
    ['Measure', 'Ultrasound measures the gap above the contents.'],
  ],
  [
    ['Sense', 'Read the sensor input.'],
    ['Control', 'Use the input to decide how to respond.'],
    ['Repeat', 'Feed the next reading back into the controller.'],
  ],
  [
    ['Blend', 'Start with the components of a fuel blend.'],
    ['Predict', 'Use a trained model to estimate properties of the mixture.'],
    ['Compare', 'Compare predictions with known values to evaluate the model.'],
  ],
]

export function Workshop({ night, paused, study }: Appearance & { study?: number }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const t = useTransform(p, (v) => (paused ? 0.5 : v))
  const [item, select] = useState(study ?? 0)
  const [step, advance] = useState(-1)
  const [hint, say] = useState('')
  const project = notebooks[item]
  const playing = step >= 0
  function build(part: string) {
    if (part === assembly[step][1]) {
      advance(step + 1)
      say('')
    } else say(part + ' fits later. ' + assembly[step][0])
  }
  return (
    <section className="bench chapter" id="workshop" ref={ref}>
      <div className="bench-copy">
        <div className="label">
          {study === undefined ? '06 / Invention workshop' : 'Prototype / Concept model'}
        </div>
        {study === undefined && (
          <>
            <h2>Workbench</h2>
            <div className="tabline">
              {['Plant rover', 'Smart bin', 'Stove'].map((name, i) => (
                <button
                  key={name}
                  aria-pressed={item === i}
                  onClick={() => {
                    select(i)
                    advance(-1)
                    say('')
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </>
        )}
        <div className="bench-inner">
          {playing ? (
            <>
              <div className="scope mono">
                Assemble the rover <span>{step} / 3</span>
              </div>
              <p aria-live="polite">{hint || assembly[step][0]}</p>
              {step < 3 ? (
                <div className="parts">
                  {['Tank', 'Sensor', 'Chassis'].map((part) => (
                    <button
                      key={part}
                      aria-disabled={assembly.slice(0, step).some((a) => a[1] === part)}
                      onClick={() => {
                        if (!assembly.slice(0, step).some((a) => a[1] === part)) build(part)
                      }}
                    >
                      {part}
                    </button>
                  ))}
                </div>
              ) : (
                <button className="action" onClick={() => advance(0)}>
                  Build again ↺
                </button>
              )}
              <button
                className="exit-build"
                onClick={() => {
                  advance(-1)
                  say('')
                }}
              >
                Back to prototype
              </button>
            </>
          ) : (
            <>
              {study === undefined ? (
                <>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </>
              ) : (
                <h3>{['Inspection cycle', 'Sound and distance', 'Feedback loop'][item]}</h3>
              )}
              <div className="bench-links">
                {study === undefined && <CaseLink project={project} />}
                {item === 0 && (
                  <button className="action" onClick={() => advance(0)}>
                    Build the rover ＋
                  </button>
                )}
              </div>
              {study !== undefined && <Logic index={item} />}
            </>
          )}
        </div>
      </div>
      <div className="plinth">
        <div className="bench-grid" />
        <Scene
          progress={t}
          night={night}
          paused={paused}
          model={playing && step < 3 ? 8 + step : item}
        />
        <div className="mono cap">
          <span>Concept model</span>
        </div>
      </div>
    </section>
  )
}

export function Logic({ index }: { index: number }) {
  const [current, set] = useState(0)
  return (
    <div className="logic">
      <div className="tabline">
        {loops[index].map(([name], i) => (
          <button key={name} onClick={() => set(i)} aria-pressed={current === i}>
            {name}
          </button>
        ))}
      </div>
      <p className="readout" aria-live="polite">
        {loops[index][current][1]}
      </p>
    </div>
  )
}

export function Fuel({ paused }: { paused: boolean }) {
  const [ratio, set] = useState(40)
  return (
    <section className="chapter blend">
      <div>
        <div className="label">Concept / Illustrative inputs</div>
        <h2>Mix ratio</h2>
        <p>
          Move the slider to change a two-component example. The diagram shows the inputs only. The
          research repository contains the prediction work.
        </p>
        <Logic index={3} />
      </div>
      <div>
        <svg aria-hidden viewBox="0 0 490 270">
          {Array.from({ length: 20 }, (_, i) => (
            <motion.path
              key={i}
              stroke={i < ratio / 5 ? 'var(--trace)' : 'var(--grove)'}
              strokeWidth="3.6"
              fill="none"
              initial={false}
              animate={{
                d:
                  'M12 ' +
                  (i * 11 + 25) +
                  ' C200 ' +
                  (i * 11 + 25) +
                  ' 150 ' +
                  (i < ratio / 5 ? 60 : 200) +
                  ' 260 132 S380 ' +
                  (i < ratio / 5 ? 68 : 184) +
                  ' 470 ' +
                  (i * 6 + 74),
              }}
              transition={{ duration: paused ? 0 : 0.36 }}
            />
          ))}
          <circle cx="260" cy="132" r="20" fill="var(--orange)" />
        </svg>
        <label className="mono scope" htmlFor="blend">
          <span>Input A {ratio}%</span>
          <span>Input B {100 - ratio}%</span>
        </label>
        <input
          id="blend"
          aria-label="Input A percentage"
          type="range"
          value={ratio}
          min="0"
          max="100"
          step="5"
          onChange={(e) => set(+e.target.value)}
        />
      </div>
    </section>
  )
}
