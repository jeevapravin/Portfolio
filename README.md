# Jeeva Pravin P K

Computer Science Engineering (IoT) undergraduate at **Shiv Nadar University Chennai** (`2024 – 2028`, CGPA: `8.98/10.0`), based in Chennai, India.

I build **backend systems, AI-powered developer tools, and hardware/IoT prototypes**—spanning production documentation infrastructure, multi-agent research pipelines, offline retrieval systems, and embedded robotics.

- **Portfolio:** [jeevapravin.me](https://www.jeevapravin.me)
- **GitHub:** [github.com/jeevapravin](https://github.com/jeevapravin)
- **LinkedIn:** [linkedin.com/in/jeeva-pravin-2365aa279](https://www.linkedin.com/in/jeeva-pravin-2365aa279)
- **Email:** [jeevapravinhere@gmail.com](mailto:jeevapravinhere@gmail.com)

---

## Experience & Leadership

### Software Engineering Intern — NeevCloud *(Remote · April 2026 – July 2026)*
- Led the migration of NeevCloud's internal documentation platform from a custom Go/Next.js stack to **Docusaurus v3**, integrating **GitHub webhooks**, **MeiliSearch**, **Docker**, and production deployment.
- Built **RAG-powered documentation Q&A** and automated Markdown content-sync workflows.
- Evaluated **25+ MCP servers** for an internal AI coding IDE and recommended integrations based on hands-on testing.

### President, Science Seekers Club — SNU Chennai
- Lead the club's board and student teams, driving strategy, outreach, and execution of interdisciplinary science and technology events.
- Organize Ideathons, Hackathons, Build/Break Labs, guest talks, and Deep Dive sessions for students across diverse courses.

---

## Selected Projects

### Software & AI Systems

- **AI-Powered Documentation Platform** *(Go, Docusaurus, React, MeiliSearch, Docker, Nginx, GitHub Webhooks)*
  Production documentation platform built at NeevCloud that syncs Markdown from GitHub via webhooks, indexes content in MeiliSearch, serves a Docusaurus site, and provides real-time RAG-powered Q&A using vector search, LLM APIs, and SSE streaming.

- **GoalMind — Autonomous Multi-Agent AI Research Workforce** *(React, FastAPI, Python, Gemini 2.5 Flash, Tavily, SSE, Pydantic)*
  4-phase multi-agent research pipeline using Tree-of-Thought planning, parallel execution, and adversarial debate, backed by a fault-tolerant FastAPI service with `asyncio`, API-key rotation, automatic JSON repair, and live SSE streaming. Won **SRM Fastathon 2026** (4-person team).

- **Knowledge OS — Local AI Retrieval System** *(Python, FastAPI, Qdrant, Ollama, Tailscale)*
  Offline RAG system running on a 4GB RTX 3050 using quantized Ollama models, Qdrant, and FastAPI with remote access over Tailscale. Diagnosed domain-specific retrieval failures and improved search quality through a hybrid retrieval approach validated by systematic evaluation.

### Hardware & IoT

- **ESP32 Wi-Fi RSSI Localization & Autonomous Navigation Bot** *(ESP32, ESP-NOW, Wi-Fi RSSI, Log-Distance Path-Loss Model, 2D Trilateration, Node-RED, MQTT)*
  Built over two months in a 2-person team: collected RSSI readings across an arena from three fixed ESP-NOW beacons, fitted an individual log-distance path-loss model per beacon to account for differing signal attenuation, computed 2D position via trilateration, and guided the robot autonomously toward goal states using live signal strength.

- **Automatic Pest-Spraying Bot** *(Prototype)*
  4-wheel autonomous rover prototype that scans plants, detects whether a plant is affected, sprays pesticide when needed, and moves to the next plant.

- **Sensor & Embedded Prototypes**
  Hands-on builds including a **Smart Dustbin**, **Smart Stove**, and microcontroller/sensor automation projects.

---

## Achievements & Certifications

- **Winner — SRM Fastathon 2026** (NVIDIA-sponsored, 4-person team building GoalMind)
- **Top 25 — Shell.ai Hackathon 2025** (Global among 1000+ teams building fuel-property prediction models)
- **Certifications:** Machine Learning Specialization — Andrew Ng (Stanford / Coursera) · GitHub AI & Azure Fundamentals — Microsoft · Google UX Design — Coursera

---

## Technical Stack

- **Languages:** Java, Python, JavaScript, TypeScript, SQL, Go
- **Frontend & Backend:** React, Next.js, Node.js, FastAPI, REST API Design
- **Databases & DevOps:** PostgreSQL, Qdrant, Docker, Git/GitHub, Nginx
- **AI / ML & CS:** RAG, LLM Integration, OOP, DSA, DBMS, Computer Networks, Agile/SDLC
- **Hardware & IoT:** ESP32, ESP-NOW, MQTT, Node-RED, Sensors & Embedded Prototyping

---

## About This Portfolio Repository

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, Motion, Three.js, Lucide icons
- **Backend / API:** Vercel Serverless Functions (`api/query.ts`, `api/contact.ts`) and Express (`server.ts`) for local development
- **AI Project Q&A (`/api/query`):** Sends a same-origin `POST /api/query` request with `{ message, history }` to the server, which calls the Gemini REST API (`gemini-3.5-flash-lite`) using `GEMINI_API_KEY`.

### Run Locally

```bash
npm install
```

Create a `.env` file in the project root (never commit `.env`):

```env
GEMINI_API_KEY=your_gemini_api_key_here
RESEND_API_KEY=
```

Start the dev server at `http://localhost:3000`:

```bash
npm run dev
```

Type-check and build for production:

```bash
npm run lint
npm run build
NODE_ENV=production npm start
```

To update the résumé served at `/resume.pdf`, replace `public/resume.pdf`.
