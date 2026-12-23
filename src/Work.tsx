import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import type { MotionValue } from 'motion/react'
import { Visual, Beacon, CaseLink, Pipeline } from './Exhibits'
import { Workshop, Fuel } from './Workshop'
import { projects, studies, type Project } from './data'
import { StudyMark } from './StudyMark'
import { Icon } from './Icon'

const intros = [
  [
    'Experience  /  Apr – Jul 2026',
    'One edit, three ways to find it.',
    'At NeevCloud, I led a documentation migration and built a pipeline to keep the website, search and AI answers tied to the same Markdown source.',
  ],
  [
    'SRM Fastathon  /  2026 winner',
    'Research you can follow.',
    'I led the team behind GoalMind. It splits a question into research tasks, builds on each result and streams progress to the browser.',
  ],
  [
    'Personal project',
    'My files, on my hardware.',
    'I built a local search system around a 4 GB RTX 3050. When the retriever missed specialist terms, I tested a mix of semantic and keyword search.',
  ],
]
export type Appearance = { night: boolean; paused: boolean }
function Exhibit({ i, paused }: { i: number; paused: boolean }) {
  const project = projects[i]
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const still = useReducedMotion() || paused
  const slide = useTransform(p, [0, 0.36, 0.75, 1], [32, 0, 0, -22])
  const draw = useTransform(p, [0.03, 0.43], [0, 1])
  const tilt = useTransform(p, [0, 0.46, 0.8, 1], [i % 2 ? -12 : 12, 0, 0, -6])
  return (
    <section className={'project chapter ' + project.id} id={project.id} ref={ref}>
      <div className="ruler">
        <motion.i style={still ? {} : { scaleX: draw }} />
      </div>
      <div className="cap mono">
        <span>{project.area}</span>
        <span>{intros[i][0]}</span>
      </div>
      <div className="projectbody">
        <div className="copy">
          <motion.h2 style={still ? {} : { y: slide }}>{project.title}</motion.h2>
          <h3>{intros[i][1]}</h3>
          <p>{intros[i][2]}</p>
          <div className="mono tools">{project.stack}</div>
          <CaseLink project={project} />
        </div>
        <motion.div className="visual" style={still ? {} : { rotateY: tilt }}>
          <Visual project={project} paused={paused} />
        </motion.div>
      </div>
    </section>
  )
}
export function OpeningProject({
  paused,
  t,
  rail,
}: {
  paused: boolean
  t: MotionValue<number>
  rail: MotionValue<string>
}) {
  const shift = useTransform(t, [0.75, 0.932], ['11%', '0%'])
  return (
    <section className="project chapter landing" aria-labelledby="first-title">
      <div className="cap mono">
        <span>Developer tools</span>
        <span>{intros[0][0]}</span>
      </div>
      <div className="projectbody">
        <motion.div className="copy" style={{ clipPath: rail, y: shift }}>
          <h2 id="first-title">NeevCloud</h2>
          <div className="position">Software Engineering Intern &nbsp; / &nbsp; Remote</div>
          <h3>{intros[0][1]}</h3>
          <p>{intros[0][2]}</p>
          <p>I also tested 25+ MCP servers for an internal AI coding IDE.</p>
          <div className="mono tools">{projects[0].stack}</div>
          <CaseLink project={projects[0]} />
        </motion.div>
        <motion.div className="visual">
          <Pipeline paused={paused} travel={t} />
        </motion.div>
      </div>
    </section>
  )
}
export function Work(props: Appearance) {
  return (
    <>
      <div>
        {[1, 2].map((i) => (
          <Exhibit i={i} key={i} paused={props.paused} />
        ))}
      </div>
      <Beacon paused={props.paused} />
      <Workshop {...props} />
    </>
  )
}
export function Case({ project: p, night, paused }: { project: Project } & Appearance) {
  const index = studies.indexOf(p),
    next = studies[(index + 1) % studies.length]
  return (
    <main className="study" id="content">
      <div className={'chapter case-intro study-' + p.id}>
        <a
          className="action"
          href={
            '/#' +
            (index === 0
              ? 'work'
              : index === 3
                ? 'hardware'
                : index === 7
                  ? 'leadership'
                  : index > 3
                    ? 'workshop'
                    : p.id)
          }
        >
          <span>←</span> All work
        </a>
        <div className="label">
          Study {String(index + 1).padStart(2, '0')} &nbsp; / &nbsp; {p.area}
        </div>
        <motion.h1 initial={{ y: 20 }} animate={{ y: 0 }}>
          {p.title}
        </motion.h1>
        <p>{p.summary}</p>
        <a className="inline-link" href="#notes">
          Engineering notes ↓
        </a>
        <StudyMark index={index} paused={paused} />
      </div>
      {index === 7 ? (
        <Fuel paused={paused} />
      ) : index > 3 ? (
        <Workshop study={index - 4} night={night} paused={paused} />
      ) : index === 3 ? (
        <Beacon paused={paused} study />
      ) : (
        <div className={'case-art ' + p.id}>
          <div className="visual">
            <Visual project={p} paused={paused} />
          </div>
        </div>
      )}
      <article className="chapter case-copy" id="notes">
        <div className="study-note">
          <div className="mono">Engineering notes / {String(index + 1).padStart(2, '0')}</div>
          <h2>
            {
              [
                ...intros.map((x) => x[1]),
                'One model per radio.',
                'One plant at a time.',
                'Two different signals.',
                'Closing the loop.',
                'From mixture to model.',
              ][index]
            }
          </h2>
        </div>
        <div>
          {[
            ['The problem', p.challenge],
            ['My contribution', p.contribution],
            ['Outcome', p.result],
            ['Tools', p.stack],
          ].map(([title, body]) => (
            <div key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </div>
          ))}
          {p.url && (
            <a className="action" href={p.url}>
              {p.link}
              <Icon name="arrow" size={19} />
            </a>
          )}
        </div>
      </article>
      <a className="next-case" href={'/work/' + next.id}>
        <span className="mono">Next project</span>
        <span>{next.title} ↗</span>
      </a>
    </main>
  )
}
