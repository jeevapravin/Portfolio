import React, { useState, useEffect } from "react";
import { Network, Workflow, BookOpen, Award, Terminal, Radio, X } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring, useMotionTemplate, AnimatePresence } from "motion/react";
import FuzzyText from "./FuzzyText";

interface InteractiveCardProps {
  id: string;
  className: string;
  initial?: any;
  whileInView?: any;
  viewport?: any;
  transition?: any;
  spotlightColor?: string;
  laserColor?: string;
  children: React.ReactNode;
  onClick?: () => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  style?: React.CSSProperties;
  key?: string | number;
}

function InteractiveCard({
  id,
  className,
  initial,
  whileInView,
  viewport,
  transition,
  spotlightColor = "rgba(34, 211, 238, 0.12)",
  laserColor = "#22d3ee",
  children,
  onClick,
  onKeyDown,
  onMouseEnter,
  onMouseLeave,
  style,
}: InteractiveCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-6, 6]);
  const transX = useTransform(x, [-0.5, 0.5], [-5, 5]);
  const transY = useTransform(y, [-0.5, 0.5], [-5, 5]);

  const scale = useMotionValue(1);
  const springScale = useSpring(scale, { damping: 30, stiffness: 500 });
  const springRotateX = useSpring(rotateX, { damping: 35, stiffness: 700 });
  const springRotateY = useSpring(rotateY, { damping: 35, stiffness: 700 });
  const springTransX = useSpring(transX, { damping: 35, stiffness: 700 });
  const springTransY = useSpring(transY, { damping: 35, stiffness: 700 });

  const transform = useMotionTemplate`perspective(1200px) rotateX(${springRotateX}deg) rotateY(${springRotateY}deg) translateX(${springTransX}px) translateY(${springTransY}px) scale(${springScale})`;

  const spotlightX = useTransform(x, [-0.5, 0.5], [0, 100]);
  const spotlightY = useTransform(y, [-0.5, 0.5], [0, 100]);
  const spotlightBg = useMotionTemplate`radial-gradient(220px circle at ${spotlightX}% ${spotlightY}%, ${spotlightColor} 0%, transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;

    x.set(mouseX / rect.width);
    y.set(mouseY / rect.height);
    scale.set(1.015);
    setIsHovered(true);
    onMouseEnter?.();
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    scale.set(1);
    setIsHovered(false);
    onMouseLeave?.();
  };

  return (
    <motion.div
      id={id}
      role="button"
      tabIndex={0}
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      transition={transition}
      onClick={onClick}
      onKeyDown={onKeyDown}
      className={`${className} overflow-hidden cursor-pointer relative focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        setIsHovered(true);
        onMouseEnter?.();
      }}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: prefersReducedMotion ? undefined : transform,
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      {/* Dynamic Scan Line on Hover */}
      <AnimatePresence>
        {isHovered && !prefersReducedMotion && (
          <motion.div
            initial={{ y: "-10%" }}
            animate={{ y: "110%" }}
            exit={{ opacity: 0 }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
            className="absolute left-0 right-0 h-[1.5px] z-20 pointer-events-none opacity-45"
            style={{
              background: `linear-gradient(to right, transparent, ${laserColor}, transparent)`,
              boxShadow: `0 0 10px 2px ${laserColor}`,
            }}
          />
        )}
      </AnimatePresence>

      {/* Subtle Grid Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none z-0" />

      {/* Dynamic Spotlight Layer */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{ background: spotlightBg }}
      />

      {/* HUD Corner Brackets */}
      <div
        className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-zinc-800 transition-all duration-300 z-10 pointer-events-none"
        style={{ borderColor: isHovered ? laserColor : undefined }}
      />
      <div
        className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-zinc-800 transition-all duration-300 z-10 pointer-events-none"
        style={{ borderColor: isHovered ? laserColor : undefined }}
      />
      <div
        className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-zinc-800 transition-all duration-300 z-10 pointer-events-none"
        style={{ borderColor: isHovered ? laserColor : undefined }}
      />
      <div
        className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-zinc-800 transition-all duration-300 z-10 pointer-events-none"
        style={{ borderColor: isHovered ? laserColor : undefined }}
      />

      <div className="w-full h-full flex flex-col justify-between relative z-10">
        {children}
      </div>
    </motion.div>
  );
}

export default function SystemPayloads() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [debateStep, setDebateStep] = useState(0);
  const [docsStep, setDocsStep] = useState(0);

  const debateLogs = [
    { agent: "Phase 1 · Tree-of-Thought", text: "Decomposing research prompt into parallel sub-queries.", color: "text-cyan-400" },
    { agent: "Phase 2 · Parallel Search", text: "Dispatching concurrent Tavily search tasks via asyncio.", color: "text-emerald-400" },
    { agent: "Phase 3 · Adversarial Debate", text: "Cross-examining evidence with Optimist & Skeptic passes.", color: "text-amber-400" },
    { agent: "Phase 4 · SSE Stream Output", text: "Streaming validated JSON report over fault-tolerant SSE.", color: "text-cyan-300" },
  ];

  const docsLogs = [
    { stage: "GITHUB_WEBHOOK", detail: "Push event received -> syncing Markdown repository changes.", status: "SYNCED" },
    { stage: "MEILISEARCH_INDEX", detail: "Re-indexing updated documentation sections for instant search.", status: "INDEXED" },
    { stage: "DOCUSAURUS_V3", detail: "Serving migrated documentation behind Nginx + Docker.", status: "LIVE" },
    { stage: "RAG_SSE_QA", detail: "Vector retrieval + LLM API streaming answers over SSE.", status: "STREAMING" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setDebateStep((prev) => (prev + 1) % debateLogs.length);
      setDocsStep((prev) => (prev + 1) % docsLogs.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Close project modal on Escape
  useEffect(() => {
    if (!selectedProjectId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProjectId]);

  const projectsData = [
    {
      id: "docs-platform",
      title: "AI-Powered Documentation Platform",
      category: "NeevCloud Internship · Infrastructure & RAG",
      badge: "NEEVCLOUD // PROD",
      teaser:
        "Production documentation platform built at NeevCloud that syncs Markdown from GitHub, indexes content in MeiliSearch, and serves a Docusaurus v3 site with RAG Q&A.",
      description:
        "Led the migration of NeevCloud's internal documentation platform from a custom Go/Next.js stack to Docusaurus v3. Built automated Markdown syncing triggered by GitHub webhooks, full-text indexing in MeiliSearch, containerized production deployment with Docker and Nginx, and RAG-powered documentation Q&A using vector search, LLM APIs, and SSE streaming.",
      scope: "Go · Docusaurus · MeiliSearch · Docker",
      link: "https://github.com/jeevapravin",
      tech: ["Go", "Docusaurus", "React", "MeiliSearch", "Docker", "Nginx", "GitHub Webhooks"],
      spotlight: "rgba(34, 211, 238, 0.15)",
      laserColor: "#22d3ee",
      gridClass:
        "lg:col-span-7 border border-zinc-800 bg-[#0c0c0e]/95 hover:border-[#22d3ee]/60 hover:shadow-[0_0_25px_-5px_rgba(34,211,238,0.2)]",
      icon: <BookOpen size={20} className="text-cyan-400" aria-hidden="true" />,
      visualType: "docs-platform",
    },
    {
      id: "goalmind",
      title: "GoalMind",
      category: "Autonomous Multi-Agent AI Research Workforce",
      badge: "SRM FASTATHON WINNER",
      teaser:
        "Multi-agent research tool featuring Tree-of-Thought planning, parallel execution, adversarial debate, and real-time SSE streaming on a fault-tolerant FastAPI backend.",
      description:
        "Engineered a 4-phase multi-agent pipeline using Tree-of-Thought planning, parallel execution, and adversarial debate to generate objective business intelligence. Built real-time SSE streaming to React and a fault-tolerant FastAPI backend with asyncio, API-key rotation, Pydantic validation, and automatic JSON repair. Led a 4-person team to win SRM Fastathon 2026 (NVIDIA-sponsored).",
      scope: "FastAPI · Gemini 2.5 Flash · SSE",
      link: "https://github.com/jeevapravin",
      tech: ["React", "FastAPI", "Python", "Gemini 2.5 Flash", "Tavily", "SSE", "Pydantic"],
      spotlight: "rgba(245, 158, 11, 0.15)",
      laserColor: "#fbbf24",
      gridClass:
        "lg:col-span-5 border border-zinc-800 bg-[#0c0c0e]/95 hover:border-[#fbbf24]/60 hover:shadow-[0_0_25px_-5px_rgba(251,191,36,0.2)]",
      icon: <Workflow size={20} className="text-amber-500" aria-hidden="true" />,
      visualType: "goalmind",
    },
    {
      id: "knowledge-os",
      title: "Knowledge OS",
      category: "Local AI Retrieval System",
      badge: "HYBRID RAG // LOCAL",
      teaser:
        "Offline AI search system built on a 4GB RTX 3050 using quantized Ollama models, Qdrant, and FastAPI with remote access over Tailscale.",
      description:
        "Built an offline RAG system running on a 4GB RTX 3050 with quantized Ollama models, Qdrant vector storage, and a FastAPI retrieval service accessible remotely through Tailscale. Diagnosed domain-specific retrieval failures where dense vector matching missed exact technical terms, and improved search quality with a hybrid retrieval approach validated through systematic evaluation.",
      scope: "Python · Qdrant · Ollama · Tailscale",
      link: "https://github.com/jeevapravin",
      tech: ["Python", "FastAPI", "Qdrant", "Ollama", "Tailscale"],
      spotlight: "rgba(16, 185, 129, 0.15)",
      laserColor: "#10b981",
      gridClass:
        "lg:col-span-6 border border-zinc-800 bg-[#0c0c0e]/95 hover:border-emerald-500/60 hover:shadow-[0_0_25px_-5px_rgba(16,185,129,0.2)]",
      icon: <Network size={20} className="text-emerald-400" aria-hidden="true" />,
      visualType: "knowledge-os",
    },
    {
      id: "shell-ai",
      title: "Shell.ai Hackathon 2025",
      category: "Fuel-Property Prediction Models",
      badge: "TOP 25 GLOBAL",
      teaser:
        "Machine learning models built to predict fuel properties, placing Top 25 globally among 1000+ competing teams.",
      description:
        "Designed and evaluated predictive machine learning pipelines for fuel-property prediction in the Shell.ai Hackathon 2025, finishing Top 25 globally among more than 1,000 participating teams.",
      scope: "ML Modeling · Global Top 25",
      link: "https://github.com/jeevapravin",
      tech: ["Python", "Machine Learning", "Feature Engineering", "Regression"],
      spotlight: "rgba(56, 189, 248, 0.15)",
      laserColor: "#38bdf8",
      gridClass:
        "lg:col-span-6 border border-zinc-800 bg-[#0c0c0e]/95 hover:border-sky-400/60 hover:shadow-[0_0_25px_-5px_rgba(56,189,248,0.2)]",
      icon: <Award size={20} className="text-sky-400" aria-hidden="true" />,
      visualType: "shell-ai",
    },
  ];

  const renderInteractiveSim = (type: string) => {
    switch (type) {
      case "docs-platform":
        return (
          <div className="bg-zinc-950/70 border border-zinc-800/80 p-5 rounded-md font-mono text-xs">
            <div className="flex items-center justify-between text-[11px] text-zinc-400 uppercase mb-4 pb-2 border-b border-zinc-800/80">
              <span>Docs Pipeline Stages</span>
              <span className="text-cyan-400 flex items-center gap-1.5 font-bold">
                <Radio size={11} className="animate-pulse" aria-hidden="true" /> ACTIVE
              </span>
            </div>
            <div className="space-y-2.5 text-xs text-zinc-300">
              {docsLogs.map((item, idx) => (
                <div
                  key={item.stage}
                  className={`bg-[#050507] border px-3.5 py-2.5 rounded-sm transition-colors ${
                    idx === docsStep ? "border-cyan-500/60" : "border-zinc-900"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-white font-semibold">{item.stage}</span>
                    <span className="text-cyan-400 font-bold">{item.status}</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case "goalmind":
        return (
          <div className="bg-zinc-950/70 border border-zinc-800/80 p-5 rounded-md font-mono text-xs">
            <div className="flex items-center justify-between text-[11px] text-zinc-400 uppercase mb-4 pb-2 border-b border-zinc-800/80">
              <span>4-Phase Pipeline Trace</span>
              <span className="text-amber-400 animate-pulse font-bold">● SSE STREAM</span>
            </div>
            <div className="bg-[#050507] border border-zinc-900 p-4 rounded-sm space-y-3">
              <div className="text-[11px] leading-relaxed">
                <span className={`font-bold ${debateLogs[debateStep].color}`}>
                  [{debateLogs[debateStep].agent}]
                </span>
                <p className="text-zinc-300 mt-2 border-l-2 border-zinc-800 pl-3">
                  {debateLogs[debateStep].text}
                </p>
              </div>
              <div className="border-t border-zinc-900 pt-3 text-[10px] text-zinc-400 space-y-1">
                <div>• Concurrency: Python asyncio</div>
                <div>• Resilience: API-key rotation + JSON repair</div>
              </div>
            </div>
          </div>
        );

      case "knowledge-os":
        return (
          <div className="bg-zinc-950/70 border border-zinc-800/80 p-5 rounded-md font-mono text-xs">
            <div className="flex items-center justify-between text-[11px] text-zinc-400 uppercase mb-4 pb-2 border-b border-zinc-800/80">
              <span>Local Retrieval Architecture</span>
              <span className="text-emerald-400 font-bold">OFFLINE RAG</span>
            </div>
            <div className="space-y-2.5 text-xs text-zinc-300">
              <div className="bg-[#050507] border border-zinc-900 px-3.5 py-2.5 rounded-sm flex justify-between">
                <span className="text-zinc-400">COMPUTE</span>
                <span className="text-white font-semibold">4GB RTX 3050 (Quantized Ollama)</span>
              </div>
              <div className="bg-[#050507] border border-zinc-900 px-3.5 py-2.5 rounded-sm flex justify-between">
                <span className="text-zinc-400">RETRIEVAL</span>
                <span className="text-emerald-400 font-semibold">Hybrid Search + Qdrant</span>
              </div>
              <div className="bg-[#050507] border border-zinc-900 px-3.5 py-2.5 rounded-sm flex justify-between">
                <span className="text-zinc-400">ACCESS</span>
                <span className="text-white font-semibold">FastAPI over Tailscale</span>
              </div>
            </div>
          </div>
        );

      case "shell-ai":
        return (
          <div className="bg-zinc-950/70 border border-zinc-800/80 p-5 rounded-md font-mono text-xs">
            <div className="flex items-center justify-between text-[11px] text-zinc-400 uppercase mb-4 pb-2 border-b border-zinc-800/80">
              <span>Competition Summary</span>
              <span className="text-sky-400 font-bold">GLOBAL TOP 25</span>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="bg-[#050507] border border-zinc-900 px-3.5 py-2.5 rounded-sm flex justify-between">
                <span className="text-zinc-400">TASK</span>
                <span className="text-white font-semibold">Fuel-Property Prediction</span>
              </div>
              <div className="bg-[#050507] border border-zinc-900 px-3.5 py-2.5 rounded-sm flex justify-between">
                <span className="text-zinc-400">STANDING</span>
                <span className="text-sky-400 font-semibold">Top 25 / 1000+ Teams</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const selectedProject = projectsData.find((p) => p.id === selectedProjectId);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-24 bg-transparent border-b border-zinc-800/60 font-sans"
    >
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-400 mb-2">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" aria-hidden="true" />
            <span>PROJECT_REGISTRY // FEATURED_BUILDS</span>
          </div>
          <h2 id="projects-heading" className="select-text">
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
              FEATURED PROJECTS
            </FuzzyText>
          </h2>
          <p className="text-zinc-400 font-mono text-xs mt-2 uppercase tracking-wide">
            PRODUCTION INFRASTRUCTURE / MULTI-AGENT SYSTEMS / LOCAL AI RETRIEVAL
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {projectsData.map((project, idx) => {
            const isHovered = hoveredProjectId === project.id;
            return (
              <InteractiveCard
                key={project.id}
                id={`card-${project.id}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                spotlightColor={project.spotlight}
                laserColor={project.laserColor}
                onClick={() => setSelectedProjectId(project.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProjectId(project.id);
                  }
                }}
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
                className={`${project.gridClass} p-6 rounded-md relative overflow-hidden group transition-colors duration-200 flex flex-col justify-between`}
                style={{
                  borderColor: isHovered ? project.laserColor + "80" : "rgba(39, 39, 42, 0.55)",
                  boxShadow: isHovered ? `0 0 30px -5px ${project.laserColor}25` : undefined,
                }}
              >
                <div>
                  <div
                    className="flex flex-wrap items-center justify-between gap-2 border-b pb-3.5 mb-4 font-mono text-[10px] transition-colors duration-300"
                    style={{ borderColor: isHovered ? project.laserColor + "30" : "rgba(39, 39, 42, 0.5)" }}
                  >
                    <span
                      className="tracking-wider uppercase transition-colors duration-300"
                      style={{ color: isHovered ? project.laserColor : "#a1a1aa" }}
                    >
                      [{project.category}]
                    </span>
                    <span
                      className="text-[9px] font-bold bg-zinc-950 px-1.5 py-0.5 border rounded-sm transition-all duration-300"
                      style={{
                        color: isHovered ? "#fff" : project.laserColor,
                        borderColor: isHovered ? project.laserColor : project.laserColor + "40",
                        backgroundColor: isHovered ? project.laserColor + "15" : "transparent",
                      }}
                    >
                      {project.badge}
                    </span>
                  </div>

                  <div className="space-y-3.5 mb-6">
                    <div className="flex items-center gap-3">
                      <div
                        className="p-2.5 bg-zinc-950 border rounded transition-all duration-300"
                        style={{
                          borderColor: isHovered ? project.laserColor + "50" : "rgba(39, 39, 42, 0.8)",
                        }}
                      >
                        {project.icon}
                      </div>
                      <h3
                        className="text-lg md:text-xl font-bold tracking-tight transition-colors duration-300"
                        style={{ color: isHovered ? project.laserColor : "#ffffff" }}
                      >
                        {project.title}
                      </h3>
                    </div>
                    <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed select-text">
                      {project.teaser}
                    </p>
                  </div>
                </div>

                <div
                  className="pt-3 border-t flex flex-wrap justify-between items-center gap-2 font-mono text-[10px] transition-colors duration-300"
                  style={{ borderColor: isHovered ? project.laserColor + "30" : "rgba(39, 39, 42, 0.5)" }}
                >
                  <span className="text-zinc-400">
                    STACK: <strong className="text-zinc-200">{project.scope}</strong>
                  </span>
                  <span
                    className="flex items-center gap-1.5 font-bold tracking-wider"
                    style={{ color: isHovered ? project.laserColor : "#a1a1aa" }}
                  >
                    <span>VIEW DETAILS</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </InteractiveCard>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProjectId && selectedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProjectId(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-4xl bg-[#09090b]/98 border border-zinc-800/80 rounded-xl overflow-hidden shadow-2xl relative z-10 flex flex-col md:flex-row max-h-[85vh] md:max-h-[750px]"
            >
              {/* Left Column */}
              <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto border-b md:border-b-0 md:border-r border-zinc-800/60">
                <div>
                  <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" aria-hidden="true" />
                    <span>{selectedProject.category}</span>
                  </div>

                  <h3 id="project-modal-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-4">
                    {selectedProject.title}
                  </h3>

                  <div className="text-zinc-300 text-sm leading-relaxed space-y-4 pr-1 select-text">
                    <p>{selectedProject.description}</p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-zinc-900 space-y-4">
                  <div>
                    <span className="text-zinc-400 font-mono text-[10px] uppercase block mb-2">
                      Tools &amp; Technologies
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tech.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] bg-cyan-950/30 text-cyan-300 border border-cyan-800/30 px-2 py-0.5 rounded-sm uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="w-full md:w-[350px] bg-zinc-950/40 p-6 flex flex-col justify-between overflow-y-auto relative min-h-[220px]">
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  className="absolute top-4 right-4 p-1.5 border border-zinc-700 text-zinc-300 hover:text-white hover:border-cyan-400/50 rounded transition-colors duration-200 cursor-pointer"
                  aria-label="Close project details"
                >
                  <X size={16} />
                </button>

                <div className="mt-6 md:mt-2 space-y-4 w-full">
                  <div className="flex items-center gap-2 mb-2">
                    <Terminal size={14} className="text-cyan-400" aria-hidden="true" />
                    <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
                      Architecture Snapshot
                    </span>
                  </div>

                  {renderInteractiveSim(selectedProject.visualType)}
                </div>

                <div className="space-y-3 mt-6">
                  <div className="pt-3 border-t border-zinc-900/60 font-mono text-[10px] text-zinc-500 text-center uppercase tracking-wide">
                    Press [ESC] to close
                  </div>
                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 bg-cyan-950/30 hover:bg-cyan-900/40 border border-cyan-800/50 hover:border-cyan-400 text-cyan-300 text-[11px] font-bold font-mono tracking-widest uppercase rounded flex items-center justify-center gap-2 transition-all duration-300"
                    >
                      <span>GITHUB PROFILE</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
