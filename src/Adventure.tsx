import { useEffect, useRef, useState } from 'react'
import { chapters } from './Hero'

export const stops = [
  {
    target: 6,
    choices: [4, 6, 8],
    clue: 'The airfield has gone quiet. Find the bench where the rover was built. There’s a spare receiver under the lamp.',
    story: 'The receiver wakes up. Copy the three pulses to power its antenna.',
    code: '121',
  },
  {
    target: 5,
    choices: [5, 2, 7],
    clue: 'A faint ping! Find the robot that navigates by measuring radio signals indoors.',
    story: 'The three beacons pick up an echo. Repeat the returning call to find its direction.',
    code: '3123',
  },
  {
    target: 9,
    choices: [10, 3, 9],
    clue: 'The echo is coming from above the trees. Find the hill with a telescope pointed at Saturn.',
    story: 'A tiny satellite is calling home. Send its five pulses back to complete the link.',
    code: '23132',
  },
]

export function Adventure({
  level,
  arrived,
  travel,
  notice,
  reset,
  exit,
  advance,
}: {
  level: number
  arrived: boolean
  travel: (i: number) => void
  notice: string
  reset: () => void
  exit: () => void
  advance: () => void
}) {
  const [input, enter] = useState('')
  const [error, warn] = useState(false)
  const text = useRef<HTMLHeadingElement>(null)
  const stop = stops[level]
  const done = stop && input === stop.code
  useEffect(() => {
    const dialog = text.current?.closest('dialog')
    if (dialog && !done) dialog.scrollTop = 0
    text.current?.focus({ preventScroll: true })
  }, [level, arrived, done])
  function tap(key: string) {
    if (stop.code[input.length] !== key) {
      warn(true)
      return
    }
    warn(false)
    enter(input + key)
  }
  return (
    <div className="adventure">
      <div className="mono">
        Lost signal &nbsp; / &nbsp; {stop ? '0' + (level + 1) + ' of 03' : 'Restored'}
      </div>
      <h3 ref={text} tabIndex={-1}>
        {!stop ? 'Back on air!' : arrived ? chapters[stop.target][1] : 'Find the next stop'}
      </h3>
      {!stop ? (
        <>
          <p>
            The runway lights blink in reply. Observer tucks the receiver under one arm and heads
            home.
          </p>
          <button className="action" onClick={() => travel(0)}>
            Return to the airfield ↗
          </button>
        </>
      ) : !arrived ? (
        <>
          <p>{stop.clue}</p>
          <div className="choices">
            {stop.choices.map((i) => (
              <button key={i} onClick={() => travel(i)}>
                {chapters[i][1]} <span>↗</span>
              </button>
            ))}
          </div>
          <div className="message" role="status">
            {notice}
          </div>
        </>
      ) : (
        <>
          <p>{stop.story}</p>
          <div className="code" aria-label={'Pulse sequence ' + stop.code.split('').join(', ')}>
            {[...stop.code].map((key, i) => (
              <span key={i} data-hit={i < input.length}>
                {key}
              </span>
            ))}
          </div>
          {done ? (
            <button className="action" onClick={advance}>
              {level === 2 ? 'Restore signal' : 'Follow the echo'} →
            </button>
          ) : (
            <div className="keys">
              {['1', '2', '3'].map((key) => (
                <button key={key} aria-label={'Pulse ' + key} onClick={() => tap(key)}>
                  {key}
                </button>
              ))}
            </div>
          )}
          <div className="message" role="status">
            {error
              ? 'Try pulse ' + stop.code[input.length] + ' next.'
              : done
                ? 'Sequence matched.'
                : input.length + ' of ' + stop.code.length + ' pulses matched'}
          </div>
        </>
      )}
      <div className="adventure-actions">
        <button onClick={reset}>Reset</button>
        {stop && <button onClick={advance}>Skip stop</button>}
        <button onClick={exit}>Exit adventure</button>
      </div>
    </div>
  )
}
