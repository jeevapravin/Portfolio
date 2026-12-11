import React from "react";
import { Code2, Layers, Server, Cpu } from "lucide-react";
import { motion } from "motion/react";
import FuzzyText from "./FuzzyText";

export default function TechStack() {
  const techCategories = [
    {
      title: "LANGUAGES",
      icon: <Code2 size={16} className="text-amber-500" aria-hidden="true" />,
      items: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "Go"],
      status: "CORE",
    },
    {
      title: "FRONTEND & BACKEND",
      icon: <Layers size={16} className="text-cyan-400" aria-hidden="true" />,
      items: ["React", "Next.js", "Node.js", "FastAPI", "REST API Design"],
      status: "PRODUCTION",
    },
    {
      title: "DATABASES & DEVOPS",
      icon: <Server size={16} className="text-emerald-400" aria-hidden="true" />,
      items: ["PostgreSQL", "Qdrant", "Docker", "Git/GitHub", "Nginx"],
      status: "INFRA",
    },
    {
      title: "AI / ML & CS CORE",
      icon: <Cpu size={16} className="text-purple-400" aria-hidden="true" />,
      items: ["RAG", "LLM Integration", "OOP", "DSA", "DBMS", "Computer Networks", "Agile/SDLC"],
      status: "SYSTEMS",
    },
  ];

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="relative py-24 bg-transparent border-b border-zinc-800/60 font-sans"
    >
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-400 mb-2">
            <span className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" aria-hidden="true" />
            <span>TECH_MATRIX // CORE_CAPABILITIES</span>
          </div>
          <h2 id="tech-stack-heading" className="select-text">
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
              TECHNICAL STACK
            </FuzzyText>
          </h2>
          <p className="text-zinc-400 font-mono text-xs mt-2 uppercase tracking-wide">
            LANGUAGES / FRAMEWORKS / DATABASES / AI &amp; CS FUNDAMENTALS
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group relative bg-[#09090b]/85 border border-zinc-800 p-6 rounded-sm hover:border-zinc-700 hover:bg-zinc-900/60 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-zinc-950 border border-zinc-800/80 rounded-sm">
                    {category.icon}
                  </div>
                  <h3 className="font-mono text-sm font-semibold text-white uppercase tracking-wider">
                    {category.title}
                  </h3>
                </div>

                <ul className="space-y-2.5 font-mono text-xs text-zinc-300">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 group/item">
                      <span className="text-zinc-600 group-hover/item:text-cyan-400 transition-colors duration-200" aria-hidden="true">
                        ▹
                      </span>
                      <span className="group-hover/item:text-white transition-colors duration-200">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-800/80 flex items-center justify-between font-mono text-[10px]">
                <span className="text-zinc-500 uppercase">MODULE</span>
                <span className="text-cyan-400/90 font-semibold tracking-wider">[{category.status}]</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
