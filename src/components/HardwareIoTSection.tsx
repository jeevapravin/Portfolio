import React from "react";
import { Cpu, Radio, Bot, Wrench, Flame, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import FuzzyText from "./FuzzyText";

export default function HardwareIoTSection() {
  const featuredBotTech = [
    "ESP32",
    "ESP-NOW",
    "Wi-Fi RSSI",
    "Log-Distance Path-Loss Model",
    "2D Trilateration",
    "Node-RED",
    "MQTT",
  ];

  const prototypes = [
    {
      title: "Automatic Pest-Spraying Bot",
      tag: "PROTOTYPE · 4-WHEEL ROVER",
      icon: <Bot size={18} className="text-emerald-400" aria-hidden="true" />,
      description:
        "A 4-wheel mobile robot prototype that inspects each plant, checks whether it is affected, triggers targeted spraying if needed, and advances to the next plant.",
      accent: "border-zinc-800 hover:border-emerald-500/50",
    },
    {
      title: "Smart Dustbin",
      tag: "SENSOR AUTOMATION",
      icon: <Trash2 size={18} className="text-cyan-400" aria-hidden="true" />,
      description:
        "Automated waste-bin prototype built with proximity/trigger sensors and embedded actuation for hands-free operation.",
      accent: "border-zinc-800 hover:border-cyan-500/50",
    },
    {
      title: "Smart Stove",
      tag: "SAFETY & SENSORS",
      icon: <Flame size={18} className="text-amber-400" aria-hidden="true" />,
      description:
        "Embedded stove monitoring prototype integrating sensor feedback for safer, automated kitchen control.",
      accent: "border-zinc-800 hover:border-amber-500/50",
    },
    {
      title: "Sensor & Embedded Builds",
      tag: "MICROCONTROLLERS & IOT",
      icon: <Wrench size={18} className="text-purple-400" aria-hidden="true" />,
      description:
        "Multiple hands-on hardware prototypes combining microcontrollers, wireless protocols, Node-RED dashboards, and MQTT messaging.",
      accent: "border-zinc-800 hover:border-purple-500/50",
    },
  ];

  return (
    <section
      id="hardware"
      aria-labelledby="hardware-heading"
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
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" aria-hidden="true" />
            <span>HARDWARE_LAB // EMBEDDED_&_ROBOTICS</span>
          </div>
          <h2 id="hardware-heading" className="select-text">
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
              HARDWARE & IOT LAB
            </FuzzyText>
          </h2>
          <p className="text-zinc-400 font-mono text-xs mt-2 uppercase tracking-wide">
            ROBOTICS PROTOTYPES / ESP32 LOCALIZATION / SENSOR SYSTEMS
          </p>
        </motion.div>

        {/* Flagship 2-Month Hardware Project */}
        <motion.article
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="border border-zinc-800 bg-[#0c0c0e]/95 hover:border-cyan-500/50 transition-colors rounded-md p-6 md:p-8 mb-8 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                <span className="px-2 py-0.5 border border-cyan-500/40 bg-cyan-950/30 text-cyan-300 uppercase tracking-wider font-semibold">
                  FEATURED BUILD · 2 MONTHS · TEAM OF 2
                </span>
                <span className="text-zinc-500 uppercase">INDOOR LOCALIZATION &amp; AUTONOMOUS NAVIGATION</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-zinc-950 border border-zinc-800 rounded">
                  <Radio size={20} className="text-cyan-400" aria-hidden="true" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                  ESP32 Wi-Fi RSSI Localization &amp; Autonomous Navigation Bot
                </h3>
              </div>

              <p className="text-zinc-300 text-sm md:text-base leading-relaxed select-text">
                Built an ESP32-based robot that estimates its indoor position using Wi-Fi signal strength from three fixed ESP-NOW beacons. I collected RSSI readings at known distances, fitted a separate signal model for each beacon, and used the estimated distances to calculate the robot’s 2D position. Calibrating each beacon individually helped account for differences in how their signals weakened over distance.
              </p>

              <p className="text-zinc-400 text-sm leading-relaxed select-text">
                Over two months as a two-person team, we mapped signal strength across arena coordinates, tuned calibration curves, and iterated on autonomous navigation logic so the bot could steer itself toward a target goal state using live signal strength—alongside working with AI routing logic, Node-RED flows, and the MQTT protocol.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {featuredBotTech.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] bg-zinc-950 text-cyan-300 border border-zinc-800 px-2.5 py-1 rounded-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Spec Box */}
            <div className="lg:col-span-4 bg-[#050507] border border-zinc-800/90 p-5 rounded-sm font-mono text-xs space-y-3">
              <div className="flex items-center gap-2 text-cyan-400 font-semibold border-b border-zinc-800 pb-2.5">
                <Cpu size={14} aria-hidden="true" />
                <span>LOCALIZATION PIPELINE</span>
              </div>
              <div className="space-y-2.5 text-[11px]">
                <div className="flex justify-between gap-2 border-b border-zinc-900 pb-2">
                  <span className="text-zinc-500">BEACONS</span>
                  <span className="text-zinc-200 text-right">3 Fixed ESP-NOW Nodes</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-zinc-900 pb-2">
                  <span className="text-zinc-500">CALIBRATION</span>
                  <span className="text-zinc-200 text-right">Per-Beacon Path-Loss Fit</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-zinc-900 pb-2">
                  <span className="text-zinc-500">SOLVER</span>
                  <span className="text-cyan-400 text-right">2D Trilateration</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-zinc-900 pb-2">
                  <span className="text-zinc-500">COMMS / FLOW</span>
                  <span className="text-zinc-200 text-right">MQTT · Node-RED</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-zinc-500">DURATION</span>
                  <span className="text-emerald-400 text-right">2 Months · Team of 2</span>
                </div>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Other Prototypes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {prototypes.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`bg-[#09090b]/90 border ${item.accent} p-5 rounded-sm transition-colors flex flex-col justify-between space-y-4`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2 bg-zinc-950 border border-zinc-800 rounded-sm">
                    {item.icon}
                  </div>
                  <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-wider">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed select-text">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
