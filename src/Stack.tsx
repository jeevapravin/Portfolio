import { useState } from 'react'
import { projects } from './data'
import { Icon } from './Icon'

// An empty list means a general skill, without a verified use on these projects.
type Tool = [string, string, string, number[]]
const groups: [string, Tool[]][] = [
  [
    'Web',
    [
      [
        'React',
        'react',
        'Builds the documentation UI and shows research events as they arrive.',
        [0, 1],
      ],
      [
        'Next.js',
        'nextdotjs',
        'Powered the previous documentation site that I helped migrate.',
        [0],
      ],
      ['Docusaurus', 'docusaurus', 'Turns Markdown into a browsable documentation site.', [0]],
      ['JavaScript', 'JS', 'Adds behavior to browser interfaces.', []],
      ['TypeScript', 'typescript', 'Checks data shapes and function calls before code runs.', []],
      ['Node.js', 'nodedotjs', 'Runs JavaScript outside the browser.', []],
    ],
  ],
  [
    'Services',
    [
      ['Go', 'go', 'Receives webhooks and syncs the changed documentation files.', [0]],
      ['Python', 'python', 'Connects research tasks, model calls and retrieval code.', [1, 2]],
      ['FastAPI', 'fastapi', 'Serves the research pipeline and local retrieval endpoints.', [1, 2]],
      ['Pydantic', 'pydantic', 'Checks that generated results match the expected structure.', [1]],
      ['REST', '{}', 'Organizes HTTP requests around resources.', []],
      ['Java', 'Jv', 'A typed language for building applications and services.', []],
    ],
  ],
  [
    'AI & data',
    [
      ['Qdrant', 'Q', 'Indexes document chunks as vectors for similarity search.', [2]],
      ['Ollama', 'ollama', 'Runs quantized language models on my own machine.', [2]],
      ['Gemini', 'googlegemini', 'Investigates subtasks using findings from earlier steps.', [1]],
      ['RAG', 'R+', 'Retrieves passages to give a language model context for an answer.', [0, 2]],
      ['Meilisearch', 'meilisearch', 'Indexes documentation so readers can search by phrase.', [0]],
      ['PostgreSQL', 'postgresql', 'Stores structured records and supports queries in SQL.', []],
    ],
  ],
  [
    'Systems',
    [
      ['Docker', 'docker', 'Packages the documentation services for deployment.', [0]],
      ['Nginx', 'nginx', 'Handles web traffic for the documentation deployment.', [0]],
      ['Git', 'git', 'Tracks file changes that feed the documentation pipeline.', [0]],
      ['Tailscale', 'tailscale', 'Gives me remote access to my local knowledge server.', [2]],
      ['SQL', 'DB', 'Selects, joins and updates relational data.', []],
      ['SSE', '→', 'Streams progress or generated answers to a browser over HTTP.', [0, 1]],
    ],
  ],
  [
    'IoT',
    [
      ['ESP32', 'espressif', 'The microcontroller at the heart of the indoor robot.', [3]],
      ['ESP-NOW', 'RF', 'Sends radio packets directly between boards.', [3]],
      ['RSSI', 'dB', 'Measures received signal strength for distance estimation.', [3]],
      ['MQTT', 'mqtt', 'Carries messages between devices using publish and subscribe.', [3]],
      ['Node-RED', 'nodered', 'Connects devices and messages in a visual flow.', [3]],
      [
        'Trilateration',
        '△',
        'Combines distances from three reference points to estimate position.',
        [3],
      ],
    ],
  ],
]
export function Stack() {
  const [bank, swap] = useState(0),
    [index, pick] = useState(0)
  const [category, tools] = groups[bank]
  const [name, , use, links] = tools[index]
  return (
    <section className="chapter stack" id="stack">
      <div className="scope">
        <div className="label">Tech stack</div>
        <div className="mono">Select a component</div>
      </div>
      <h2>Under the hood</h2>
      <div className="tabline">
        {groups.map(([title], i) => (
          <button
            key={title}
            aria-pressed={bank === i}
            onClick={() => {
              swap(i)
              pick(0)
            }}
          >
            {title}
          </button>
        ))}
      </div>
      <div className="circuit">
        <div className="board">
          <svg viewBox="0 0 600 330" preserveAspectRatio="none" fill="none" aria-hidden>
            {tools.map((item, i) => {
              const x = 110 + (i % 3) * 190,
                y = i < 3 ? 88 : 242
              return (
                <g
                  key={item[0]}
                  stroke={i === index ? 'var(--orange)' : 'var(--wire)'}
                  strokeWidth={i === index ? 4 : 1.7}
                >
                  {[-9, 0, 9].map((d) => (
                    <path
                      key={d}
                      className={i === index ? 'trace' : ''}
                      d={
                        'M' +
                        (x + d) +
                        ' ' +
                        y +
                        ' V' +
                        (i < 3 ? 126 + d : 202 + d) +
                        ' L' +
                        (x + 43 + d) +
                        ' ' +
                        (165 + d) +
                        ' H590'
                      }
                    />
                  ))}
                </g>
              )
            })}
          </svg>
          {tools.map(([title, mark], i) => (
            <button key={title} aria-pressed={i === index} onClick={() => pick(i)}>
              {mark.match(/^[a-z]{2,}$/) ? (
                <img src={'/marks/' + mark + '.svg'} alt="" width="34" height="34" loading="lazy" />
              ) : (
                <b aria-hidden>{mark}</b>
              )}
              {title}
            </button>
          ))}
        </div>
        <div className="socket" aria-live="polite">
          <div className="mono">
            {category} / 0{index + 1}
          </div>
          <h3>{name}</h3>
          <p>{use}</p>
          {links.length ? (
            <div>
              {links.map((i) => (
                <a key={i} className="inline-link" href={'/work/' + projects[i].id}>
                  {projects[i].title}
                  <Icon name="arrow" size={15} />
                </a>
              ))}
            </div>
          ) : (
            <span className="mono">General skill</span>
          )}
        </div>
      </div>
    </section>
  )
}
