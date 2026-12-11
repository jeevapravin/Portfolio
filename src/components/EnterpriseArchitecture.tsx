import React, { useState } from "react";
import { TimelineEntry } from "../types";
import { Terminal, Calendar, Briefcase, ChevronRight, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import FuzzyText from "./FuzzyText";

export default function EnterpriseArchitecture() {
  const experiences: TimelineEntry[] = [
    {
      id: "neevcloud",
      role: "Software Engineering Intern",
      company: "NeevCloud",
      duration: "April 2026 – July 2026",
      summary:
        "Completed a remote software engineering internship focused on internal developer infrastructure, documentation tooling, and AI coding IDE integrations.",
      details: [
        "Led migration of the internal documentation platform from a custom Go/Next.js stack to Docusaurus v3, integrating GitHub webhooks, MeiliSearch, Docker, and production deployment.",
        "Built RAG-powered documentation Q&A and automated content-sync features.",
        "Evaluated 25+ MCP servers for an internal AI coding IDE and recommended integrations based on hands-on testing.",
      ],
      systemLoad: "COMPLETED // REMOTE",
      metrics: [
        { label: "STACK MIGRATION", value: "DOCUSAURUS v3" },
        { label: "MCP EVALUATION", value: "25+ SERVERS" },
      ],
    },
    {
      id: "science-seekers",
      role: "President, Science Seekers Club",
      company: "Science Seekers · SNU Chennai",
      duration: "University Leadership",
      summary:
        "Lead the club’s board and student teams at Shiv Nadar University Chennai, driving strategy, outreach, and execution of interdisciplinary science and technology events.",
      details: [
        "Lead the club’s board and student teams across strategy, outreach, and technical programming.",
        "Organize Ideathons, Hackathons, Build/Break Labs, guest talks, and Deep Dive sessions for students across diverse courses.",
      ],
      systemLoad: "SNU CHENNAI // CLUB",
      metrics: [
        { label: "ROLE", value: "PRESIDENT" },
        { label: "FORMATS", value: "HACKATHONS & LABS" },
      ],
    },
    {
      id: "fastathon",
      role: "Winner — SRM Fastathon 2026",
      company: "NVIDIA-Sponsored Hackathon",
      duration: "2026",
      summary:
        "Led a 4-person team to win SRM Fastathon 2026 by building GoalMind, an autonomous multi-agent AI research workforce.",
      details: [
        "Engineered a 4-phase multi-agent pipeline using Tree-of-Thought planning, parallel execution, and adversarial debate to generate objective business intelligence.",
        "Built real-time SSE streaming and a fault-tolerant FastAPI backend with asyncio, API-key rotation, and automatic JSON repair.",
      ],
      systemLoad: "1ST PLACE // TEAM OF 4",
      metrics: [
        { label: "PLACEMENT", value: "WINNER" },
        { label: "TEAM SIZE", value: "4 BUILDERS" },
      ],
    },
    {
      id: "shell-ai",
      role: "Top 25 Global Finalist",
      company: "Shell.ai Hackathon 2025",
      duration: "2025",
      summary:
        "Ranked Top 25 globally among 1000+ teams building predictive machine learning models for fuel-property prediction.",
      details: [
        "Built and evaluated machine learning models for fuel-property prediction against a global field of 1000+ participating teams.",
      ],
      systemLoad: "GLOBAL // 1000+ TEAMS",
      metrics: [
        { label: "GLOBAL RANK", value: "TOP 25" },
        { label: "FIELD", value: "1000+ TEAMS" },
      ],
    },
  ];

  const [activeEntry, setActiveEntry] = useState<string>("neevcloud");

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-24 bg-transparent border-b border-zinc-800/60 font-sans"
    >
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-400 mb-2">
            <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" aria-hidden="true" />
            <span>EXPERIENCE_LOG // INTERNSHIPS_&_LEADERSHIP</span>
          </div>
          <h2 id="experience-heading" className="select-text">
            <FuzzyText
              fontSize="clamp(1.75rem, 4.4vw, 3rem)"
              fontWeight={800}
              color="#ffffff"
              enableHover={true}
              baseIntensity={0.05}
              hoverIntensity={0.35}
              fuzzRange={12}
              glitchMode={true}
              glitchInterval={6000}
              glitchDuration={180}
              className="font-extrabold font-sans uppercase block"
            >
              EXPERIENCE & LEADERSHIP
            </FuzzyText>
          </h2>
          <p className="text-zinc-400 font-mono text-xs mt-2 uppercase tracking-wide">
            INTERNSHIPS / CAMPUS LEADERSHIP / HACKATHON ACHIEVEMENTS
          </p>
        </motion.div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Role Selector & Education */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-4 font-mono"
          >
            <div className="text-[11px] text-zinc-400 uppercase tracking-widest pl-1 mb-2 flex items-center gap-2">
              <Terminal size={12} className="text-zinc-400" aria-hidden="true" /> SELECT_ROLE_ENTRY
            </div>

            {experiences.map((exp) => {
              const isActive = activeEntry === exp.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setActiveEntry(exp.id)}
                  id={`timeline-btn-${exp.id}`}
                  aria-pressed={isActive}
                  className={`w-full text-left p-4 border transition-all duration-200 rounded-sm cursor-pointer relative group ${
                    isActive
                      ? "bg-zinc-900 border-zinc-700 shadow-[0_0_15px_-3px_rgba(251,191,36,0.12)]"
                      : "bg-[#09090b] border-zinc-800 hover:border-zinc-700"
                  }`}
                >
                  {isActive && <div className="absolute top-0 bottom-0 left-0 w-1 bg-amber-500" />}

                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-[10px] uppercase px-1.5 py-0.5 border font-semibold ${
                            isActive
                              ? "border-amber-500/30 text-amber-400 bg-amber-500/5"
                              : "border-zinc-800 text-zinc-400 bg-zinc-950"
                          }`}
                        >
                          {exp.duration}
                        </span>
                        <span className="text-zinc-500 text-[10px]">({exp.systemLoad})</span>
                      </div>
                      <h3 className="text-white font-medium text-sm mt-2 transition-colors duration-200 group-hover:text-amber-400">
                        {exp.role} · {exp.company}
                      </h3>
                    </div>
                    <ChevronRight
                      size={16}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-200 ${
                        isActive ? "text-amber-500 translate-x-1" : "text-zinc-600"
                      }`}
                    />
                  </div>
                </button>
              );
            })}

            {/* Education & Certifications Card */}
            <div className="border border-zinc-800 bg-[#09090b]/85 p-4 rounded-sm text-zinc-400 text-[11px] leading-relaxed space-y-2.5">
              <div className="text-cyan-400 flex items-center gap-1.5 uppercase font-semibold">
                <GraduationCap size={14} aria-hidden="true" /> Education &amp; Certifications
              </div>
              <div>
                <div className="text-white font-semibold">Shiv Nadar University Chennai</div>
                <div>B.Tech, Computer Science Engineering (IoT)</div>
                <div className="text-zinc-500">August 2024 – April 2028 · CGPA: 8.98/10.0</div>
              </div>
              <div className="border-t border-zinc-800/80 pt-2 text-[10px] text-zinc-400 space-y-1">
                <div>• ML Specialization — Andrew Ng (Stanford / Coursera)</div>
                <div>• GitHub AI &amp; Azure Fundamentals — Microsoft</div>
                <div>• Google UX Design — Coursera</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Role Details */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="lg:col-span-7"
          >
            {experiences.map((exp) => {
              if (exp.id !== activeEntry) return null;
              return (
                <div
                  key={exp.id}
                  className="border border-zinc-800 bg-zinc-900/40 backdrop-blur-md p-6 md:p-8 rounded-sm font-sans space-y-6 relative"
                >
                  <div className="hidden sm:block absolute top-0 right-0 p-3 text-[10px] text-zinc-500 font-mono">
                    {exp.systemLoad}
                  </div>

                  {/* Header Title */}
                  <div className="space-y-1 border-b border-zinc-800 pb-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400 mb-1">
                      <Briefcase size={14} className="text-amber-500" aria-hidden="true" />
                      {exp.id === "neevcloud" ? (
                        <a
                          href="https://neevcloud.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/60 hover:bg-cyan-900/60 hover:border-cyan-400 transition-all font-bold"
                        >
                          {exp.company}
                        </a>
                      ) : (
                        <span className="text-zinc-200 font-semibold">{exp.company}</span>
                      )}
                      <span className="text-zinc-600">//</span>
                      <Calendar size={14} aria-hidden="true" />
                      <span>{exp.duration}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {exp.role}
                    </h3>
                  </div>

                  {/* Summary */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                      [ ROLE SUMMARY ]
                    </h4>
                    <p className="text-zinc-300 text-sm leading-relaxed select-text">
                      {exp.summary}
                    </p>
                  </div>

                  {/* Key Contributions */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                      [ KEY CONTRIBUTIONS ]
                    </h4>
                    <ul className="space-y-2.5">
                      {exp.details.map((detail, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm text-zinc-300 select-text">
                          <span className="text-amber-500 font-mono text-xs mt-1" aria-hidden="true">▸</span>
                          <span className="leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {exp.id === "neevcloud" && (
                    <div className="pt-1">
                      <a
                        href="#projects"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        <span>View AI-Powered Documentation Platform in Featured Projects</span>
                        <span aria-hidden="true">↓</span>
                      </a>
                    </div>
                  )}

                  {/* Highlights Panel */}
                  <div className="border-t border-zinc-800 pt-5 mt-6 grid grid-cols-2 gap-4">
                    {exp.metrics.map((metric, idx) => (
                      <div key={idx} className="bg-[#050505] border border-zinc-800 p-3 rounded-sm font-mono text-center">
                        <div className="text-[9px] text-zinc-400 uppercase tracking-wider">
                          {metric.label}
                        </div>
                        <div className="text-sm sm:text-base font-bold text-white mt-1">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
