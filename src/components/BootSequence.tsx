import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useTransform, useSpring, useScroll } from "motion/react";
import { Briefcase, Users, Award, FileText, ArrowDown } from "lucide-react";
import FuzzyText from "./FuzzyText";

export default function BootSequence({ scrollYProgress }: { scrollYProgress?: any }) {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [booting, setBooting] = useState(!prefersReducedMotion);
  const [bootLog, setBootLog] = useState<string[]>([]);

  const { scrollYProgress: fallbackScroll } = useScroll();
  const activeScroll = scrollYProgress || fallbackScroll;

  const gridY = useTransform(activeScroll, [0, 0.25], [0, -40]);
  const gridOpacity = useTransform(activeScroll, [0, 0.25], [0.4, 0.15]);
  const springGridY = useSpring(gridY, { stiffness: 90, damping: 20 });
  const springGridOpacity = useSpring(gridOpacity, { stiffness: 90, damping: 20 });

  const dialY = useTransform(activeScroll, [0, 0.25], [0, -120]);
  const dialRotate = useTransform(activeScroll, [0, 0.25], [0, 45]);
  const dialOpacity = useTransform(activeScroll, [0, 0.25], [0.12, 0]);
  const springDialY = useSpring(dialY, { stiffness: 90, damping: 20 });
  const springDialRotate = useSpring(dialRotate, { stiffness: 90, damping: 20 });
  const springDialOpacity = useSpring(dialOpacity, { stiffness: 90, damping: 20 });

  const contentY = useTransform(activeScroll, [0, 0.25], [0, -80]);
  const springContentY = useSpring(contentY, { stiffness: 90, damping: 20 });

  const rightColY = useTransform(activeScroll, [0, 0.25], [0, -140]);
  const rightColOpacity = useTransform(activeScroll, [0, 0.22], [1, 0]);
  const springRightColY = useSpring(rightColY, { stiffness: 90, damping: 20 });
  const springRightColOpacity = useSpring(rightColOpacity, { stiffness: 90, damping: 20 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setBooting(false);
      return;
    }

    const logs = [
      "INIT: JEEVA PRAVIN P K // PORTFOLIO",
      "EDUCATION: SNU CHENNAI · B.TECH CSE (IoT) · CGPA 8.98/10.0",
      "EXPERIENCE: NEEVCLOUD SWE INTERN (APR–JUL 2026) VERIFIED",
      "LEADERSHIP: PRESIDENT, SCIENCE SEEKERS CLUB",
      "PROJECTS: DOCS PLATFORM · GOALMIND · KNOWLEDGE OS",
      "STATUS: READY.",
    ];

    let currentLogIndex = 0;
    let finishTimer: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        const nextLine = logs[currentLogIndex];
        currentLogIndex++;
        setBootLog((prev) => [...prev, nextLine]);
      } else {
        clearInterval(interval);
        finishTimer = setTimeout(() => {
          setBooting(false);
        }, 450);
      }
    }, 170);

    return () => {
      clearInterval(interval);
      clearTimeout(finishTimer);
    };
  }, [prefersReducedMotion]);

  const scrollToProjects = () => {
    if (typeof (window as any).scrollToSection === "function") {
      (window as any).scrollToSection("projects");
    } else {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 bg-transparent overflow-hidden border-b border-zinc-800/60 flex flex-col justify-between"
    >
      {/* Absolute Backdrop Grid */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 grid-bg pointer-events-none"
        style={{
          y: prefersReducedMotion ? 0 : springGridY,
          opacity: springGridOpacity,
        }}
      />

      {/* Decorative Orbital Dial */}
      <motion.div
        aria-hidden="true"
        className="absolute right-[8%] top-[18%] w-[500px] h-[500px] border border-cyan-500/10 rounded-full items-center justify-center pointer-events-none hidden lg:flex"
        style={{
          y: prefersReducedMotion ? 0 : springDialY,
          rotate: prefersReducedMotion ? 0 : springDialRotate,
          opacity: springDialOpacity,
        }}
      >
        <div className="w-[400px] h-[400px] border border-dashed border-cyan-500/5 rounded-full flex items-center justify-center">
          <div className="w-[260px] h-[260px] border border-cyan-500/5 rounded-full flex items-center justify-center">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="text-cyan-400/20 stroke-[1]">
              <line x1="24" y1="0" x2="24" y2="48" />
              <line x1="0" y1="24" x2="48" y2="24" />
              <circle cx="24" cy="24" r="14" className="stroke-cyan-500/15" />
            </svg>
          </div>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {booting ? (
          <motion.div
            key="boot-sequence"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col justify-center items-center px-6 z-10 font-mono text-zinc-500 text-xs text-left max-w-xl mx-auto w-full my-auto"
          >
            <div className="w-full bg-[#0a0a0c]/95 border border-zinc-800 p-6 rounded-sm shadow-2xl relative">
              <div className="flex items-center justify-between gap-3 mb-4 border-b border-zinc-800 pb-3 text-zinc-400 font-medium">
                <span className="text-cyan-400">SYSTEM_BOOT // PORTFOLIO</span>
                <button
                  type="button"
                  onClick={() => setBooting(false)}
                  className="px-2 py-0.5 border border-zinc-700 hover:border-cyan-400 text-[10px] text-zinc-300 hover:text-cyan-400 uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Skip &gt;&gt;
                </button>
              </div>
              <div className="space-y-1.5 min-h-[150px] overflow-hidden font-mono leading-relaxed text-zinc-400">
                {bootLog.map((log, index) => (
                  <div key={index} className="flex gap-2">
                    <span className="text-zinc-600">[{index.toString().padStart(2, "0")}]</span>
                    <span className={log?.includes("READY") ? "text-cyan-400 font-semibold" : ""}>
                      {log}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-800 flex justify-between items-center text-zinc-500 text-[10px]">
                <span>CHENNAI, INDIA</span>
                <span className="terminal-cursor">_</span>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="main-hero"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex-1 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col md:flex-row items-center justify-between z-10 pt-8 pb-10"
          >
            {/* Left Column Content */}
            <motion.div
              className="flex-1 max-w-2xl text-left md:pr-8 py-6 w-full"
              style={{ y: prefersReducedMotion ? 0 : springContentY }}
            >
              {/* Status Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-2.5 py-0.5 border border-zinc-800 bg-[#0c0c0e] text-[10px] text-zinc-300 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  ONLINE
                </span>
                <span className="px-2.5 py-0.5 border border-zinc-800 bg-[#0c0c0e] text-[10px] text-cyan-400 uppercase tracking-widest font-mono">
                  B.TECH CSE (IoT) @ SNU CHENNAI
                </span>
                <span className="px-2.5 py-0.5 border border-zinc-800 bg-[#0c0c0e] text-[10px] text-zinc-300 uppercase tracking-widest font-mono">
                  CGPA 8.98 / 10.0
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="mb-3">
                <FuzzyText
                  fontSize="clamp(2rem, 5.8vw, 4.2rem)"
                  fontWeight={800}
                  color="#ffffff"
                  enableHover={true}
                  baseIntensity={0.05}
                  hoverIntensity={0.35}
                  fuzzRange={12}
                  glitchMode={true}
                  glitchInterval={6000}
                  glitchDuration={180}
                  className="font-bold font-sans uppercase block"
                >
                  JEEVA PRAVIN P K
                </FuzzyText>
              </h1>

              <div className="mb-6">
                <FuzzyText
                  fontSize="clamp(0.85rem, 1.6vw, 1.1rem)"
                  fontWeight={600}
                  color="#22d3ee"
                  fontFamily="'JetBrains Mono', monospace"
                  enableHover={true}
                  baseIntensity={0.04}
                  hoverIntensity={0.25}
                  fuzzRange={8}
                  glitchMode={true}
                  glitchInterval={6000}
                  glitchDuration={180}
                  letterSpacing={3}
                  className="font-semibold uppercase block"
                >
                  BACKEND SYSTEMS & AI ENGINEER
                </FuzzyText>
              </div>

              <p className="text-zinc-300 font-sans tracking-wide leading-relaxed text-sm md:text-base max-w-xl mb-7">
                Computer science undergraduate at Shiv Nadar University Chennai building backend systems and AI-powered developer tools—including an internal documentation platform at <span className="text-white font-medium">NeevCloud</span>, the <span className="text-white font-medium">GoalMind</span> multi-agent research workforce, and the <span className="text-white font-medium">Knowledge OS</span> offline RAG engine.
              </p>

              {/* Hero Actions */}
              <div className="flex flex-wrap items-center gap-3 mb-8 font-mono text-xs">
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="px-5 py-2.5 bg-cyan-400 hover:bg-cyan-300 text-black font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span>View Projects</span>
                  <ArrowDown size={14} aria-hidden="true" />
                </button>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 border border-zinc-700 bg-zinc-950/80 hover:border-cyan-400 hover:text-cyan-400 text-zinc-200 font-semibold uppercase tracking-wider transition-colors flex items-center gap-2"
                >
                  <FileText size={14} aria-hidden="true" />
                  <span>Resume (PDF)</span>
                </a>
              </div>

              {/* Verified Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl font-mono">
                <div className="border border-zinc-800 bg-zinc-950/75 backdrop-blur-md p-3 rounded-sm">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                    <Briefcase size={12} className="text-cyan-400" aria-hidden="true" /> INTERNSHIP
                  </div>
                  <div className="text-xs text-white mt-1">NeevCloud · Apr–Jul &apos;26</div>
                </div>
                <div className="border border-zinc-800 bg-zinc-950/75 backdrop-blur-md p-3 rounded-sm">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                    <Users size={12} className="text-amber-500" aria-hidden="true" /> LEADERSHIP
                  </div>
                  <div className="text-xs text-white mt-1">Science Seekers Pres.</div>
                </div>
                <div className="border border-zinc-800 bg-zinc-950/75 backdrop-blur-md p-3 rounded-sm">
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider flex items-center gap-1.5">
                    <Award size={12} className="text-emerald-400" aria-hidden="true" /> RECOGNITION
                  </div>
                  <div className="text-xs text-white mt-1">SRM Fastathon Winner</div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Subtle Summary Panel (Desktop only) */}
            <motion.div
              className="hidden lg:flex flex-col justify-end items-end h-full font-mono text-[10px] text-zinc-500 space-y-4 pr-4"
              style={{
                y: prefersReducedMotion ? 0 : springRightColY,
                opacity: rightColOpacity,
              }}
            >
              <div className="border border-zinc-800/80 bg-zinc-950/80 p-4 rounded-sm space-y-2 text-right">
                <div className="text-zinc-400">[ PROFILE_SNAPSHOT ]</div>
                <div className="text-xs text-cyan-400">SNU CHENNAI · 2024–2028</div>
                <div className="text-white">SHELL.AI TOP 25 GLOBAL</div>
                <div className="text-zinc-500">CHENNAI, INDIA</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Horizontal Tech Ticker */}
      <div className="w-full h-8 border-t border-zinc-800 bg-zinc-950/90 flex items-center overflow-hidden z-20" aria-hidden="true">
        <div className="flex animate-[infinite-scroll_28s_linear_infinite] whitespace-nowrap text-zinc-500 font-mono text-[11px] gap-8 py-1">
          {Array(4)
            .fill(null)
            .map((_, i) => (
              <span key={i} className="flex gap-8">
                <span>FASTAPI &amp; PYTHON</span>
                <span className="text-zinc-700">//</span>
                <span>GO &amp; DOCUSAURUS V3</span>
                <span className="text-zinc-700">//</span>
                <span>MEILISEARCH &amp; QDRANT</span>
                <span className="text-zinc-700">//</span>
                <span>REACT · NEXT.JS · TYPESCRIPT</span>
                <span className="text-zinc-700">//</span>
                <span>DOCKER · NGINX · TAILSCALE</span>
                <span className="text-zinc-700">//</span>
                <span>OLLAMA &amp; GEMINI RAG</span>
                <span className="text-zinc-700">//</span>
              </span>
            ))}
        </div>
      </div>

      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[infinite-scroll_28s_linear_infinite\\] {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
