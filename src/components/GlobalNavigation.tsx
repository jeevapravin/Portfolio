import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const SECTION_LINKS = [
  { label: "Experience", id: "experience" },
  { label: "Stack", id: "tech-stack" },
  { label: "Projects", id: "projects" },
  { label: "Hardware", id: "hardware" },
  { label: "Ask AI", id: "terminal" },
];

export default function GlobalNavigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigateTo = (id: string) => {
    setMobileOpen(false);
    if (typeof (window as any).scrollToSection === "function") {
      (window as any).scrollToSection(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/85 backdrop-blur-md border-b border-zinc-800/80 font-mono text-xs">
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 h-16 flex justify-between items-center">
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 bg-cyan-400 rounded-sm animate-pulse" aria-hidden="true" />
          <button
            type="button"
            onClick={() => navigateTo("hero")}
            className="font-bold text-white tracking-widest text-[13px] hover:text-cyan-400 transition-colors uppercase cursor-pointer"
          >
            JEEVA PRAVIN
          </button>
        </div>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-5 text-zinc-400">
          {SECTION_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateTo(item.id)}
              className="hover:text-white transition-colors uppercase cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <span className="text-zinc-800" aria-hidden="true">|</span>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors uppercase text-zinc-200"
          >
            Resume (PDF)
          </a>
          <a
            href="https://github.com/jeevapravin"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors uppercase"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/jeeva-pravin-2365aa279"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors uppercase"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={() => navigateTo("contact")}
            className="ml-2 px-4 py-1.5 bg-white text-black font-bold uppercase transition-all duration-200 hover:bg-cyan-400 text-[11px] tracking-wider cursor-pointer"
          >
            [ CONTACT ]
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-white text-black font-bold uppercase text-[11px] tracking-wider hover:bg-cyan-400 transition-colors"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="p-2 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 cursor-pointer"
          >
            {mobileOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-zinc-800/80 bg-[#050505]/95 px-6 py-4 space-y-3"
        >
          <div className="flex flex-col space-y-2.5 text-zinc-300">
            {SECTION_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className="text-left py-1 uppercase hover:text-cyan-400 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => navigateTo("contact")}
              className="text-left py-1 uppercase text-cyan-400 font-semibold cursor-pointer"
            >
              Contact
            </button>
          </div>
          <div className="pt-3 border-t border-zinc-800 flex flex-wrap gap-4 text-zinc-400">
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-white uppercase">
              Resume (PDF)
            </a>
            <a href="https://github.com/jeevapravin" target="_blank" rel="noopener noreferrer" className="hover:text-white uppercase">
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/jeeva-pravin-2365aa279"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white uppercase"
            >
              LinkedIn
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
