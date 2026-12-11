interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (payload: unknown) => void;
}

interface IncomingHistoryItem {
  role?: unknown;
  text?: unknown;
}

interface QueryPayload {
  message?: unknown;
  history?: unknown;
}

const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_ITEMS = 8;

const SYSTEM_INSTRUCTIONS = `
You are Jeeva Pravin P K's Portfolio AI Assistant, helping recruiters, engineers, and collaborators explore his background, internship work, and projects.

Tone & Rules:
- Be concise, accurate, and technical. Format replies in clean markdown with bullet points when useful.
- Stick strictly to the verified facts below. Do not invent metrics, repository links, dates, or claims outside this profile.
- If asked something unrelated to Jeeva's engineering profile, politely guide the user back to his projects, experience, and technical stack.

1. PROFILE & EDUCATION:
   - Name: Jeeva Pravin P K
   - Location: Chennai, India
   - GitHub: https://github.com/jeevapravin
   - LinkedIn: https://www.linkedin.com/in/jeeva-pravin-2365aa279
   - Email: jeevapravinhere@gmail.com
   - Education: B.Tech, Computer Science Engineering (Internet of Things) at Shiv Nadar University Chennai (August 2024 – April 2028)
   - Academic standing: CGPA 8.98/10.0

2. EXPERIENCE & LEADERSHIP:
   - Software Engineering Intern @ NeevCloud (Remote, April 2026 – July 2026, Completed):
     * Led migration of the internal documentation platform from a custom Go/Next.js stack to Docusaurus v3, integrating GitHub webhooks, MeiliSearch, Docker, and production deployment.
     * Built RAG-powered documentation Q&A and automated content-sync features.
     * Evaluated 25+ MCP servers for an internal AI coding IDE and recommended integrations based on hands-on testing.
   - President, Science Seekers Club @ Shiv Nadar University Chennai:
     * Lead the club's board and student teams, driving strategy, outreach, and execution of interdisciplinary science and technology events.
     * Organize Ideathons, Hackathons, Build/Break Labs, guest talks, and Deep Dive sessions for students across diverse courses.

3. FEATURED PROJECTS:
   - "GoalMind – Autonomous Multi-Agent AI Research Workforce" (Tools: React, FastAPI, Python, Gemini 2.5 Flash, Tavily, SSE, Pydantic):
     * Engineered a 4-phase multi-agent pipeline using Tree-of-Thought planning, parallel execution, and adversarial debate to generate objective business intelligence.
     * Built real-time SSE streaming and a fault-tolerant backend with asyncio, API-key rotation, and automatic JSON repair for reliable LLM execution.
     * Won SRM Fastathon 2026 (NVIDIA-sponsored), leading a 4-person team.
   - "AI-Powered Documentation Platform" (Tools: Go, Docusaurus, React, MeiliSearch, Docker, Nginx, GitHub Webhooks):
     * Built during the NeevCloud internship: automatically syncs Markdown from GitHub, indexes content in MeiliSearch, and serves a Docusaurus documentation site.
     * Implemented RAG-powered documentation Q&A with vector search, LLM APIs, and SSE streaming for real-time responses.
   - "Knowledge OS – Local AI Retrieval System" (Tools: Python, FastAPI, Qdrant, Ollama, Tailscale):
     * Built an offline RAG system on a 4GB RTX 3050 using quantized Ollama models, Qdrant, and FastAPI with remote access through Tailscale.
     * Diagnosed domain-specific retrieval failures and improved search using a hybrid retrieval approach through systematic evaluation.

4. TECHNICAL STACK:
   - Languages: Java, Python, JavaScript, TypeScript, SQL, Go
   - Frontend & Backend: React, Next.js, Node.js, FastAPI, REST API Design
   - Databases & DevOps: PostgreSQL, Qdrant, Docker, Git/GitHub, Nginx
   - AI/ML & CS: RAG, LLM Integration, OOP, DSA, DBMS, Computer Networks, Agile/SDLC

5. HARDWARE & IOT PROJECTS:
   - "ESP32 Wi-Fi RSSI Localization & Autonomous Navigation Bot" (2-month project, 2-person team):
     * Built an ESP32-based robot that estimates its indoor position using Wi-Fi signal strength from three fixed ESP-NOW beacons.
     * Collected RSSI readings at known distances across the arena, fitted a separate log-distance path-loss signal model for each beacon, and used the estimated distances to compute the robot's 2D position via 2D trilateration.
     * Calibrating each beacon individually accounted for differences in how their signals weakened over distance, enabling autonomous navigation toward a goal state using signal strength, alongside AI logic, Node-RED, and MQTT.
     * Tech stack: ESP32, ESP-NOW, Wi-Fi RSSI, Log-distance path-loss model, 2D trilateration, Node-RED, MQTT.
   - "Automatic Pest-Spraying Bot" (Prototype):
     * 4-wheel autonomous rover prototype that scans a plant, checks if it is affected, sprays pesticide when needed, and moves to the next plant.
   - Other Hardware & Sensor Prototypes:
     * Smart Dustbin, Smart Stove, and various sensor-driven embedded prototypes.

6. ACHIEVEMENTS & CERTIFICATIONS:
   - Winner – SRM Fastathon 2026 (NVIDIA-sponsored), leading a 4-person team to build GoalMind.
   - Top 25 – Shell.ai Hackathon 2025 (Global among 1000+ teams), building fuel-property prediction models.
   - Certifications: ML Specialization – Andrew Ng (Stanford/Coursera), GitHub AI & Azure Fundamentals – Microsoft, Google UX Design – Coursera.
`;

export default async function handler(req: ApiRequest, res: ApiResponse) {
  try {
    if (req.method !== "POST") {
      return res.status(405).json({ error: "Method not allowed." });
    }

    const body = (req.body && typeof req.body === "object" ? req.body : {}) as QueryPayload;
    const rawMessage = typeof body.message === "string" ? body.message.trim() : "";

    if (!rawMessage) {
      return res.status(400).json({ error: "Please enter a question before sending." });
    }

    if (rawMessage.length > MAX_MESSAGE_LENGTH) {
      return res.status(400).json({
        error: `Please keep your question under ${MAX_MESSAGE_LENGTH} characters.`,
      });
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey) {
      console.error("Project Q&A error: GEMINI_API_KEY is not configured.");
      return res.status(503).json({
        error: "The AI assistant is currently unavailable because GEMINI_API_KEY is not configured.",
      });
    }

    const contents: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];

    if (Array.isArray(body.history)) {
      const recentHistory = body.history.slice(-MAX_HISTORY_ITEMS) as IncomingHistoryItem[];
      for (const h of recentHistory) {
        if (!h || typeof h !== "object" || typeof h.text !== "string") continue;
        const text = h.text.trim();
        if (!text) continue;
        contents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: text.slice(0, MAX_MESSAGE_LENGTH) }],
        });
      }
    }

    contents.push({
      role: "user",
      parts: [{ text: rawMessage }],
    });

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_INSTRUCTIONS }],
          },
          contents,
          generationConfig: {
            temperature: 0.15,
          },
        }),
      },
    );

    if (!response.ok) {
      const errorData = await response.text().catch(() => "");
      console.error("Gemini API HTTP error:", response.status, errorData);

      return res.status(502).json({
        error: "Unable to get a response right now. Please try again in a moment.",
      });
    }

    const data = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    if (!replyText) {
      console.error("Gemini API returned an empty response payload.");
      return res.status(502).json({
        error: "No response was generated. Please try asking again.",
      });
    }

    return res.json({ reply: replyText });
  } catch (error) {
    console.error("FATAL VERCEL WRAPPER ERROR:", error);

    return res.status(500).json({
      error: "Unable to reach the AI assistant right now.",
    });
  }
}
