import { useLayoutEffect, useState } from 'react'
import { motion, useTransform, type MotionValue } from 'motion/react'

type Travel = { t: MotionValue<number> }

function Turbine({ x, y, size, angle }: { x: number; y: number; size: number; angle: number }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ') scale(' + size + ')'}>
      <path d="M-1 1L-3 111H3L1 1" fill="var(--mist)" />
      <path d="M0 0L0 111H3L1 1" fill="var(--far)" />
      <g transform={'rotate(' + angle + ')'}>
        <g className="rotor">
          {[0, 120, 240].map((deg) => (
            <g key={deg} transform={'rotate(' + deg + ')'}>
              <path
                d="M0 0Q-6 -12 -1 -60L2 -37L2 -10Z"
                fill="var(--sunlit)"
                stroke="var(--far)"
                strokeWidth=".68"
              />
              <path d="M-2 -50L-1 -60L.4 -50Z" fill="#ec7348" />
            </g>
          ))}
          <circle r="4" fill="var(--mist)" />
          <circle r="2.3" fill="#ed7944" />
        </g>
      </g>
    </g>
  )
}
function Range() {
  return (
    <>
      <path
        d="M-80 454Q10 427 70 458L152 475 210 468 368 515Q500 490 564 480L679 526 868 518 1003 486 1043 494 1134 449 1195 459 1364 416 1540 434V665H-80Z"
        fill="var(--distant)"
      />
      <path
        d="M-80 521L117 464 226 498 249 492 495 535 623 519 819 558 1090 513 1173 481 1206 489 1370 450 1520 488V665H-80Z"
        fill="var(--far)"
      />
      <path d="M824 556L1190 470 1279 512 1462 467 1520 592H824Z" fill="var(--ridge)" />
      <path
        d="M-80 474Q74 492 152 540Q331 481 440 535T657 572L967 573 1251 504Q1320 467 1540 510V670H-80Z"
        fill="var(--field)"
      />
      <path
        d="M-80 508Q81 534 207 594L645 612 1081 558 1120 566Q1326 517 1540 536V670H-80Z"
        fill="var(--grove)"
      />
    </>
  )
}

export function Airfield({ t }: Travel) {
  const skyY = useTransform(t, [0, 0.36, 0.69], ['0%', '13%', '28%'])
  const ridgeY = useTransform(t, [0, 0.42, 0.69], ['0%', '21%', '33%'])
  const foreground = useTransform(t, [0, 0.45, 0.65], ['0%', '28%', '63%'])
  const ink = useTransform(t, [0, 0.038, 0.14], [0.7, 0.65, 0])
  const pitch = useTransform(t, [0, 0.24, 0.56], [69, 57, 38])
  const shift = useTransform(t, [0, 0.28, 0.56], ['0%', '-9%', '-20%'])
  const scale = useTransform(t, [0, 0.31, 0.64], [1, 1.25, 1.4])
  const hush = useTransform(t, [0, 0.086, 0.29, 0.52, 0.704], [1, 1, 0.24, 0.108, 0])
  return (
    <motion.div aria-hidden className="airfield" style={{ opacity: hush }}>
      <div className="atmosphere" />
      <div className="afterglow" />
      <motion.div style={{ y: skyY }} className="skyview">
        <div className="sun-disc" />
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="sky-art">
          {Array.from({ length: 65 }, (_, i) => (
            <circle
              key={i}
              cx={(73 * i * i + 237 * i + 7) % 1439}
              cy={(i * 217 + 53) % 518}
              r={i % 8 === 0 ? 1.7 : 0.8}
              className="starlight"
            />
          ))}
          <defs>
            <path
              id="cumulus"
              d="M-38 15H331Q293 10 282 6Q271 -8 238 -10Q227 -33 183 -25Q170 -52 138 -51Q119 -87 78 -70Q42 -110 -14 -77Z"
            />
          </defs>
          <g className="clouds">
            <g transform="translate(-34 402) scale(1.18 1.05)">
              <use href="#cumulus" fill="var(--cloud)" />
              <use href="#cumulus" y="17" fill="var(--mist)" opacity=".45" />
            </g>
            <g transform="translate(1515 386) scale(-1.4 1.2)">
              <use href="#cumulus" fill="var(--cloud)" />
              <use href="#cumulus" y="15" fill="var(--mist)" opacity=".47" />
            </g>
            <path
              d="M202 427h288q-19-2-54-9-6-14-49-10-24-32-75-11-29-1-45 20ZM828 453h330q-66-7-81-14-16-23-58-15-32-27-68 7-33-3-40 10Z"
              fill="var(--cloud)"
              opacity=".79"
            />
            <path
              d="M0 439h259M1440 403H1140M999 417h132M107 381h206M377 449h87"
              stroke="var(--cloud)"
              strokeWidth="2.4"
            />
          </g>
        </svg>
      </motion.div>
      <motion.div className="vista" style={{ y: ridgeY, scale, x: shift }}>
        <svg viewBox="0 0 1440 900" className="panorama" preserveAspectRatio="none">
          <Range />
          <Turbine x={179} y={423} size={1.14} angle={18} />
          <Turbine x={267} y={470} size={0.71} angle={55} />
          <Turbine x={312} y={480} size={0.55} angle={-19} />
          <Turbine x={1213} y={446} size={0.85} angle={24} />
          <Turbine x={1269} y={416} size={1.06} angle={-31} />
          <path
            d="M-95 577Q91 491 277 561Q340 524 473 586L1114 568Q1414 486 1574 519V671H-95Z"
            fill="var(--hill)"
          />
          <path
            d="M-90 540Q37 509 220 579L770 624 1210 570Q1421 516 1540 540V685H-90Z"
            fill="var(--grass)"
          />
          {Array.from({ length: 76 }, (_, i) => {
            const x = ((i * 47) % 630) + (i % 2 ? 838 : -30),
              y = 535 + Math.sin(i * 37) * 8 + 68 * Math.sin((x / 1440) * Math.PI)
            return (
              <g
                key={i}
                transform={'translate(' + x + ' ' + y + ') scale(' + (0.48 + (i % 7) * 0.12) + ')'}
              >
                {i % 5 ? (
                  <path d="M-5 0Q-2 -39 0 -38Q4 -38 5 0Z" fill="var(--trees)" />
                ) : (
                  <g>
                    <path d="M-10 0V-9L-4-14H9L14-9V0Z" fill="var(--sunlit)" />
                    <path d="M-10 -9L-4-14H9L3-9Z" fill="var(--rust)" />
                    <path d="M-7-7v4M-1-7v4" stroke="var(--trees)" strokeWidth="2" />
                  </g>
                )}
              </g>
            )
          })}
          <path d="M-20 559Q270 589 741 608Q1216 588 1520 546V671H-20Z" fill="var(--ledge)" />
          <path d="M-20 600H1500M-20 607H1500" stroke="var(--mist)" strokeWidth="3" />
          <g transform="translate(1350 594)">
            <path d="M0 0V-96" stroke="var(--trees)" strokeWidth="4" />
            <circle cy="-96" r="4" fill="var(--rust)" />
            <g className="windsock">
              <path d="M0 -91L23-100V-74Z" stroke="var(--trees)" fill="none" />
              <path d="M23-100L84-86 83-74H23Z" fill="var(--rust)" />
              <path d="M35-97L45-95V-74H35ZM58-92L67-90V-74H58Z" fill="var(--sunlit)" />
            </g>
          </g>
        </svg>
      </motion.div>
      <motion.svg
        className="slipstream"
        style={{ opacity: ink }}
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
        strokeWidth="1.4"
      >
        <path
          className="loop"
          d="M-16 319 C52 340 111 421 218 400 C294 384 249 334 218 371 S272 532 399 454"
          stroke="var(--ink)"
          strokeDasharray="3.5 7"
          strokeLinecap="round"
        />
        <g stroke="var(--trees)" strokeWidth="2">
          <path d="M1162 338q8-4 13 3 6-8 14-7m-74 28q8-3 11 4 3-6 11-6m-2 41q4-3 9 1 3-5 10-4" />
        </g>
      </motion.svg>
      <motion.div className="apron" style={{ y: foreground }}>
        <motion.div className="paving" style={{ rotateX: pitch, x: shift }} />
      </motion.div>
    </motion.div>
  )
}
export function Courier({ t, phone }: { t: MotionValue<number>; phone: boolean }) {
  // Measure the SVG coordinate system only on layout changes. The paper
  // settles at the exact coordinates of the document on the first plate.
  const [target, land] = useState([68, 31, 1])
  useLayoutEffect(() => {
    const view = document.querySelector<SVGSVGElement>('.landing .pipeline svg')!
    const frame = document.querySelector<HTMLElement>('.courier-layer')!
    const paper = frame.querySelector<HTMLElement>('.flight')!
    const measure = () => {
      const box = view.getBoundingClientRect()
      const pane = frame.getBoundingClientRect()
      const unit = Math.min(box.width / 560, box.height / 365)
      land([
        ((box.x - pane.x + box.width / 2 - 85 * unit) / pane.width) * 100,
        ((box.y - pane.y + box.height / 2 - 91.5 * unit) / pane.height) * 100,
        (unit * 96) / paper.offsetWidth,
      ])
    }
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    observer.observe(view)
    observer.observe(view.closest('.projectbody')!)
    measure()
    return () => observer.disconnect()
  }, [])
  const progress = [0, 0.12, 0.24, 0.39, 0.56, 0.655, 0.717, 0.79, 0.84]
  const x = useTransform(
    t,
    progress,
    (phone
      ? [14, 16, 29, 73, 82, 67, 50, target[0], target[0]]
      : [31, 35, 54, 78, 83, 72, 62, target[0], target[0]]
    ).map((v) => v + '%'),
  )
  const y = useTransform(
    t,
    progress,
    (phone
      ? [35, 32, 21, 16, 18, 28, 31, target[1], target[1]]
      : [49, 42, 28, 24, 29, 42, 32, target[1], target[1]]
    ).map((v) => v + '%'),
  )
  const scale = useTransform(t, progress, [
    1,
    0.85,
    0.66,
    0.67,
    0.89,
    1.18,
    1.65,
    target[2],
    target[2],
  ])
  const roll = useTransform(t, progress, [-8, -23, -7, 19, 62, 146, 322, 360, 360])
  const opacity = useTransform(t, [0.791, 0.806], [1, 0])
  const rotateX = useTransform(t, [0.716, 0.79], [0, 61])
  const rotateZ = useTransform(t, [0.716, 0.79], [0, 45])
  const wing = useTransform(
    t,
    [0.65, 0.716],
    ['polygon(0% 20%,100% 0%,29% 51%,24% 80%)', 'polygon(0% 0%,100% 0%,100% 100%,0% 100%)'],
  )
  const fold = useTransform(t, [0.65, 0.712], [1, 0])
  const line = useTransform(t, [0.66, 0.718, 0.8, 0.82], [0, 1, 1, 0])
  return (
    <motion.div
      aria-hidden
      className="flight"
      style={{ left: x, top: y, scale, rotate: roll, opacity, x: '-50%', y: '-50%' }}
    >
      <motion.div style={{ rotateX, rotateZ }} className="glider">
        <motion.div className="wing" style={{ clipPath: wing }} />
        <motion.svg style={{ opacity: fold }} viewBox="0 0 96 75">
          <path fill="#9b3522" d="M28 38L96 0 23 60Z" />
          <path fill="#ff7645" d="M96 0L65 64 34 49Z" />
          <path fill="#ce4026" d="M23 60l11-11 62-49Z" />
          <path d="M0 15L96 0 28 38Z" fill="#ff9c67" />
          <path d="M28 38L96 0 65 64Z" fill="#f9512c" />
        </motion.svg>
        <motion.svg style={{ opacity: line }} viewBox="0 0 96 75">
          <path stroke="white" strokeWidth="4" d="M14 19H47M14 31H78M14 43H78M14 55H63" />
        </motion.svg>
      </motion.div>
    </motion.div>
  )
}
