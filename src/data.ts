export const email = 'jeevapravinhere@gmail.com'
const github = 'https://github.com/jeevapravin'
export const social = {
  GitHub: github,
  LinkedIn: 'https://www.linkedin.com/in/jeeva-pravin-2365aa279',
  Instagram: 'https://www.instagram.com/jeeva_pravin_',
}
export const projects = [
  {
    id: 'neevcloud',
    title: 'NeevCloud Docs',
    area: 'Developer tools',
    summary:
      'Keeping documentation in sync with GitHub and answering questions as the docs change.',
    challenge:
      'A documentation change has three audiences. People browse the site, search for a phrase, or ask a question. All three need to find the same updated material.',
    contribution:
      'During my NeevCloud internship, I led the migration from a custom Go and Next.js platform to Docusaurus v3. I built the webhook sync for Markdown, integrated Meilisearch and worked on deployment with Docker and Nginx.',
    result:
      'A push could update the published documentation and its search index. For questions in natural language, I used vector retrieval to find relevant passages and streamed the generated answer with server-sent events.',
    stack: 'Go, React, Docusaurus, Meilisearch, Docker, Nginx, SSE',
    url: 'https://neevcloud.com',
    link: 'Visit NeevCloud',
  },
  {
    id: 'goalmind',
    title: 'GoalMind',
    area: 'AI research',
    summary:
      'Breaking a broad research question into smaller tasks and following the evidence to a decision.',
    challenge:
      'A single recommendation can hide how it was reached. We wanted people to see the research unfold and inspect the thinking behind the final verdict.',
    contribution:
      'I led our team and built the FastAPI pipeline. It decomposes a goal, uses web search and Gemini to investigate each subtask, and passes previous findings into the next step. I used Pydantic to check the structured responses.',
    result:
      'React receives progress and findings over SSE. The final report sets out opportunities, risks and next steps. We won SRM Fastathon 2026 with GoalMind.',
    stack: 'React, Python, FastAPI, Pydantic, Gemini, Tavily, SSE',
    url: github + '/goalmind',
    link: 'View on GitHub',
  },
  {
    id: 'knowledge-os',
    title: 'Knowledge OS',
    area: 'Local AI',
    summary: 'Finding answers in my own files with a local AI system running on a 4 GB GPU.',
    challenge:
      'I wanted to search my files and ask questions offline. The available machine had an RTX 3050 with just 4 GB of video memory.',
    contribution:
      'I ran quantized models with Ollama, indexed chunks in Qdrant and exposed retrieval through FastAPI. Comparing results across test queries helped me spot where the system missed domain-specific terms.',
    result:
      'I improved retrieval with a hybrid approach and evaluated the results against the original queries. Tailscale gave me a way to reach the local machine remotely.',
    stack: 'Python, FastAPI, Qdrant, Ollama, Tailscale',
    url: github + '/jeeva-knowledge-server',
    link: 'View on GitHub',
  },
  {
    id: 'beacon-bot',
    title: 'Beacon Bot',
    area: 'Embedded robotics',
    summary:
      'Teaching a small robot to find its way indoors using the strength of three radio signals.',
    challenge:
      'Even at the same distance, our three ESP-NOW beacons gave different signal readings. A single distance model could not account for those differences.',
    contribution:
      'Over two months in a team of two, I collected RSSI measurements at known distances and fitted a separate log-distance path-loss model for each beacon. We used those distance estimates for 2D trilateration.',
    result:
      'The ESP32 robot could estimate its position in the arena and steer toward a target using live signal strength. The key was calibrating each radio individually.',
    stack: 'ESP32, ESP-NOW, Wi-Fi RSSI, Trilateration, MQTT, Node-RED',
    url: github,
    link: 'GitHub profile',
  },
]
export type Project = (typeof projects)[number]
export const extras = [
  [
    'Pest-spraying rover',
    'A four-wheel prototype that checks each plant, sprays affected plants and moves to the next one.',
    '',
  ],
  [
    'Smart Dustbin',
    'A sound trigger opens a servo-driven lid. An ultrasonic sensor checks the fill level.',
    github + '/Smart-Dustbin-Iot-Proj',
  ],
  [
    'Smart Stove',
    'An embedded prototype that uses sensor feedback to monitor a stove and automate control.',
    '',
  ],
]
export const awards = [
  [
    'President',
    'Science Seekers Club',
    'I lead the board and student teams at SNU Chennai. We run ideathons, hackathons, Build/Break Labs, guest talks and Deep Dive sessions.',
    '',
  ],
  [
    '2026',
    'SRM Fastathon · Winner',
    'I led the team behind GoalMind at this NVIDIA-sponsored hackathon.',
    github + '/goalmind',
  ],
  [
    '2025',
    'Shell.ai Hackathon · Global top 25',
    'Our fuel-property prediction models placed in the top 25 among more than 1,000 teams.',
    github + '/Fuel-Blend-Properties-Prediction',
  ],
  [
    'Certificates',
    'Learning beyond campus',
    'Machine Learning Specialization · Stanford / Coursera\nGitHub AI & Azure Fundamentals · Microsoft\nGoogle UX Design · Coursera',
    '',
  ],
]

// Short notes deliberately stop where the public hardware descriptions stop.
export const notebooks = [
  {
    id: 'plant-rover',
    area: 'Robotics',
    challenge: 'How can a rover treat one plant at a time?',
    contribution:
      'The four-wheel platform carries the sprayer between plants. The decision to spray happens at the plant.',
    result:
      'An affected plant gets sprayed. Otherwise, the rover moves straight on to the next plant.',
    stack: 'Four-wheel drive, plant inspection, sprayer',
  },
  {
    id: 'smart-dustbin',
    area: 'Sensing',
    challenge: 'Opening a bin and checking how full it is are two different sensing problems.',
    contribution:
      'I used a sound input to trigger a servo for the lid. An ultrasonic sensor measures the gap above the contents.',
    result: 'The lid responds to sound. A shorter measured gap indicates less room in the bin.',
    stack: 'Sound sensor, servo, ultrasonic sensing',
  },
  {
    id: 'smart-stove',
    area: 'Embedded control',
    challenge: 'What does a stove controller need to know before it can respond?',
    contribution:
      'The prototype connects stove monitoring to an embedded controller. Sensor readings provide feedback for the control step.',
    result: 'The prototype demonstrates a feedback loop between sensing and actuation.',
    stack: 'Embedded sensing, feedback control',
  },
].map((item, i) => ({
  ...item,
  title: extras[i][0],
  summary: extras[i][1],
  url: extras[i][2],
  link: 'View on GitHub',
}))

export const studies: Project[] = [
  ...projects,
  ...notebooks,
  {
    id: 'fuel-blends',
    title: 'Fuel blends',
    area: 'Machine learning',
    summary: 'Predicting fuel properties for the 2025 Shell.ai Hackathon.',
    challenge: 'Given a blend, can a model predict the properties of the resulting fuel?',
    contribution:
      'I worked with my team on prediction models for the challenge. Our research and experiments are in the public repository.',
    result: 'We placed in the global top 25 among more than 1,000 teams.',
    stack: 'Machine learning, property prediction',
    url: awards[2][3],
    link: 'Explore the research',
  },
]
