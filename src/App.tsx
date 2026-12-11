import React, { useRef, useEffect } from "react";
import GlobalNavigation from "./components/GlobalNavigation";
import BootSequence from "./components/BootSequence";
import EnterpriseArchitecture from "./components/EnterpriseArchitecture";
import TechStack from "./components/TechStack";
import SystemPayloads from "./components/SystemPayloads";
import HardwareIoTSection from "./components/HardwareIoTSection";
import LiveTelemetryTerminal from "./components/LiveTelemetryTerminal";
import ContactSection from "./components/ContactSection";
import ThreeCanvas from "./components/ThreeCanvas";
import TiltedCard from "./components/TiltedCard";
import { Mail, FileText, Github, Linkedin } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const currentYear = new Date().getFullYear();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ container: containerRef });

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    (window as any).scrollToSection = (id: string) => {
      const element = document.getElementById(id);
      const container = containerRef.current;
      if (element && container) {
        const rect = element.getBoundingClientRect();
        const targetScrollTop = container.scrollTop + rect.top;
        container.scrollTo({
          top: targetScrollTop,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-screen w-full overflow-y-auto overflow-x-hidden bg-[#020203] text-zinc-300 font-sans antialiased scanline-bg selection:bg-cyan-500/20 selection:text-cyan-400 relative scroll-smooth"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-3 focus:py-2 focus:bg-cyan-400 focus:text-black focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to content
      </a>

      {/* Deep Space Ambient Nebula Gas & Galactic Atmosphere Backplate */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#010103]" aria-hidden="true">
        <div className="absolute inset-0 opacity-[0.25] mix-blend-screen bg-[radial-gradient(circle_at_25%_25%,rgba(168,85,247,0.35)_0%,transparent_50%),radial-gradient(circle_at_75%_75%,rgba(6,182,212,0.3)_0%,transparent_50%),radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.18)_0%,transparent_55%)] filter blur-[100px] animate-[pulse_10s_ease-in-out_infinite]" />
        <div className="absolute inset-0 grid-bg opacity-[0.05]" />
      </div>

      {/* Global Fixed 3D Space Station & Astronaut Background */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-10 opacity-[0.88]" aria-hidden="true">
        <ThreeCanvas scrollYProgress={scrollYProgress} />
      </div>

      {/* Persistent Aerospace CRT Terminal System Overlays */}
      <div className="fixed inset-0 pointer-events-none z-[90] overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 crt-phosphor-grid opacity-[0.38]" />
        <div className="absolute inset-0 bg-[#050505]/[0.015] crt-flicker-layer" />
        <div className="absolute top-0 left-0 right-0 h-48 crt-radar-sweep" />
      </div>

      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-cyan-500 via-teal-400 to-amber-500 origin-left z-[100] shadow-[0_0_12px_rgba(34,211,238,0.8)]"
        style={{ scaleX }}
      />

      {/* Global Fixed Navigation */}
      <GlobalNavigation />

      <main id="main-content">
        {/* Hero & Boot Sequence */}
        <div className="w-full min-h-screen relative z-20">
          <BootSequence scrollYProgress={scrollYProgress} />
        </div>

        {/* Experience & Leadership */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full relative z-20 bg-black/40 backdrop-blur-[2px] border-t border-zinc-900/40"
        >
          <EnterpriseArchitecture />
        </motion.div>

        {/* Technical Stack */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full relative z-20 bg-black/30 backdrop-blur-[2px] border-t border-zinc-900/40"
        >
          <TechStack />
        </motion.div>

        {/* Featured Projects Bento Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full relative z-20 bg-black/30 backdrop-blur-[2px] border-t border-zinc-900/40"
        >
          <SystemPayloads />
        </motion.div>

        {/* Hardware & IoT Lab */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full relative z-20 bg-black/40 backdrop-blur-[2px] border-t border-zinc-900/40"
        >
          <HardwareIoTSection />
        </motion.div>

        {/* Project AI Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full relative z-20 bg-black/40 backdrop-blur-[2px] border-t border-zinc-900/40"
        >
          <LiveTelemetryTerminal />
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full relative z-20 bg-black/30 backdrop-blur-[2px] border-t border-zinc-900/40"
        >
          <ContactSection />
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-950/40 border-t border-zinc-900/80 py-16 px-6 md:px-12 font-mono text-xs relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 xl:gap-20 items-center justify-center lg:justify-between w-full">
          {/* Left Column */}
          <div className="flex-1 lg:max-w-xl space-y-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="font-mono text-cyan-400 text-[11px] tracking-widest uppercase mb-1 block">
              OPEN TO OPPORTUNITIES
            </span>
            <h3 className="text-3xl md:text-[40px] font-extrabold tracking-tighter text-white font-sans uppercase leading-[1.05]">
              READY TO <span className="text-zinc-500">BUILD</span>
              <br />
              SOMETHING <span className="text-cyan-400">IMPACTFUL?</span>
            </h3>
            <p className="text-zinc-400 font-sans text-sm md:text-base leading-relaxed max-w-lg">
              Software engineering internships, backend systems, and AI developer tooling. Based in Chennai, India.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  if (typeof (window as any).scrollToSection === "function") {
                    (window as any).scrollToSection("contact");
                  }
                }}
                className="inline-block py-3.5 px-7 bg-cyan-400 hover:bg-cyan-300 text-black font-semibold font-mono text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer"
              >
                [ GET IN TOUCH ]
              </button>
            </div>
          </div>

          {/* Right Columns Cluster */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-10 sm:gap-12 md:gap-16 items-center sm:items-start justify-center lg:justify-start">
            {/* Direct Links */}
            <div className="space-y-4 min-w-[200px] flex flex-col items-center sm:items-start text-center sm:text-left">
              <h4 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest flex items-center gap-1.5 font-mono justify-center sm:justify-start">
                <span className="text-zinc-600">▶</span> DIRECT_LINKS
              </h4>
              <ul className="space-y-3 font-mono text-[13px] text-zinc-400 flex flex-col items-center sm:items-start">
                <li>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-white transition-colors duration-200"
                  >
                    <FileText size={14} className="text-zinc-500" aria-hidden="true" />
                    <span>Resume (PDF)</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/jeevapravin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-white transition-colors duration-200"
                  >
                    <Github size={14} className="text-zinc-500" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/jeeva-pravin-2365aa279"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-white transition-colors duration-200"
                  >
                    <Linkedin size={14} className="text-zinc-500" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:jeevapravinhere@gmail.com"
                    className="flex items-center gap-3 hover:text-white transition-colors duration-200"
                  >
                    <Mail size={14} className="text-zinc-500" aria-hidden="true" />
                    <span>jeevapravinhere@gmail.com</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Profile Metadata */}
            <div className="space-y-4 min-w-[220px] w-full sm:w-auto max-w-[280px] sm:max-w-none flex flex-col items-center sm:items-start">
              <h4 className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest flex items-center gap-1.5 font-mono justify-center sm:justify-start">
                <span className="text-zinc-600">▶</span> PROFILE_META
              </h4>
              <div className="space-y-3 font-mono text-[11px] text-zinc-400 w-full sm:w-[220px]">
                <div className="flex justify-between items-center border-b border-zinc-900 pb-2 gap-4">
                  <span className="text-zinc-500 uppercase tracking-wider">LOC</span>
                  <span className="text-zinc-300 font-bold">Chennai, IN</span>
                </div>
                <div className="flex justify-between items-center border-b border-zinc-900 pb-2 gap-4">
                  <span className="text-zinc-500 uppercase tracking-wider">EDU</span>
                  <span className="text-zinc-300 font-bold">SNU Chennai</span>
                </div>
                <div className="flex justify-between items-center border-b border-zinc-900 pb-2 gap-4">
                  <span className="text-zinc-500 uppercase tracking-wider">CGPA</span>
                  <span className="text-cyan-400 font-semibold">8.98 / 10.0</span>
                </div>
                <div className="flex justify-between items-center border-b border-zinc-900 pb-2 gap-4">
                  <span className="text-zinc-500 uppercase tracking-wider">FOCUS</span>
                  <span className="text-zinc-300 text-[10px] text-right leading-tight">
                    Backend Systems
                    <br />
                    AI Developer Tools
                  </span>
                </div>
              </div>
            </div>

            {/* Portrait TiltedCard */}
            <div className="shrink-0 flex items-center justify-center self-center w-full sm:w-auto">
              <TiltedCard
                imageSrc="/images/jeeva-profile.jpg"
                altText="Jeeva Pravin P K"
                captionText=""
                imageHeight="100%"
                imageWidth="100%"
                containerHeight="240px"
                containerWidth="180px"
                rotateAmplitude={10}
                scaleOnHover={1.05}
                showMobileWarning={false}
                showTooltip={false}
                displayOverlayContent={false}
              />
            </div>
          </div>
        </div>

        {/* Footer bottom bar */}
        <div className="max-w-7xl mx-auto border-t border-zinc-900 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-500 uppercase tracking-wider text-center sm:text-left">
          <div>
            &copy; {currentYear} · Jeeva Pravin P K ·{" "}
            <a href="https://www.jeevapravin.me" className="hover:text-zinc-300 transition-colors">
              jeevapravin.me
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span>B.TECH CSE (IoT)</span>
            <span className="text-zinc-700">•</span>
            <span className="text-cyan-500/80">SHIV NADAR UNIVERSITY CHENNAI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
