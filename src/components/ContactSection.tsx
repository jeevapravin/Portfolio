import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Terminal, Check, Loader2 } from "lucide-react";
import FuzzyText from "./FuzzyText";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Software Engineering Internship Inquiry",
    message: "",
  });

  const [state, setState] = useState<"idle" | "transmitting" | "success">("idle");
  const [logs, setLogs] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [useMailtoFallback, setUseMailtoFallback] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const triggerMailto = () => {
    const mailtoSubject = encodeURIComponent(formData.subject.trim() || "Portfolio Inquiry");
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`,
    );
    window.location.href = `mailto:jeevapravinhere@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  const handleTransmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg("Please fill out your name, email, and message.");
      return;
    }

    setErrorMsg(null);
    setState("transmitting");
    setUseMailtoFallback(false);
    setLogs(["Preparing contact payload...", "Sending request to /api/contact..."]);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        fallback?: boolean;
        error?: string;
      };

      if (response.ok && result.success) {
        setLogs((prev) => [...prev, "Message delivered via server mail relay."]);
        setState("success");
      } else if (response.ok && result.fallback) {
        setLogs((prev) => [
          ...prev,
          "Direct mail relay unconfigured; opening your default email client.",
        ]);
        setUseMailtoFallback(true);
        triggerMailto();
        setState("success");
      } else {
        throw new Error(result.error || "Unable to deliver message.");
      }
    } catch {
      setLogs((prev) => [
        ...prev,
        "Mail relay unavailable; opening your default email client as fallback.",
      ]);
      setUseMailtoFallback(true);
      triggerMailto();
      setState("success");
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      subject: "Software Engineering Internship Inquiry",
      message: "",
    });
    setState("idle");
    setErrorMsg(null);
    setUseMailtoFallback(false);
    setLogs([]);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-24 bg-transparent border-t border-zinc-900/60 font-sans"
    >
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" aria-hidden="true" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-12 text-center md:text-left">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] text-zinc-400 mb-2">
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" aria-hidden="true" />
            <span>CONTACT_GATEWAY // jeevapravinhere@gmail.com</span>
          </div>
          <h2 id="contact-heading" className="select-text">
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
              className="font-extrabold font-sans uppercase block mx-auto md:mx-0"
            >
              GET IN TOUCH
            </FuzzyText>
          </h2>
          <p className="text-zinc-400 font-mono text-xs mt-2 uppercase tracking-wide">
            OPEN TO SOFTWARE ENGINEERING INTERNSHIPS &amp; TECHNICAL COLLABORATIONS
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Contact Form */}
          <div className="md:col-span-7 border border-zinc-800 bg-[#0c0c0e]/95 backdrop-blur-md p-6 rounded-sm relative flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-3 h-[1px] bg-cyan-400/80" aria-hidden="true" />
            <div className="absolute top-0 left-0 w-[1px] h-3 bg-cyan-400/80" aria-hidden="true" />
            <div className="absolute bottom-0 right-0 w-3 h-[1px] bg-cyan-400/80" aria-hidden="true" />
            <div className="absolute bottom-0 right-0 w-[1px] h-3 bg-cyan-400/80" aria-hidden="true" />

            <AnimatePresence mode="wait">
              {state !== "success" ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleTransmit}
                  className="space-y-4"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 font-mono text-xs">
                      <label htmlFor="contact-name" className="text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                        <span className="text-cyan-400 font-bold" aria-hidden="true">&#187;</span> NAME
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        disabled={state === "transmitting"}
                        placeholder="Your name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-[#050507] border border-zinc-800 focus:border-cyan-400 py-2 px-3 text-white placeholder-zinc-500 rounded-none outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-1.5 font-mono text-xs">
                      <label htmlFor="contact-email" className="text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                        <span className="text-cyan-400 font-bold" aria-hidden="true">&#187;</span> EMAIL
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        disabled={state === "transmitting"}
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-[#050507] border border-zinc-800 focus:border-cyan-400 py-2 px-3 text-white placeholder-zinc-500 rounded-none outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5 font-mono text-xs">
                    <label htmlFor="contact-subject" className="text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                      <span className="text-cyan-400 font-bold" aria-hidden="true">&#187;</span> SUBJECT
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      required
                      disabled={state === "transmitting"}
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full bg-[#050507] border border-zinc-800 focus:border-cyan-400 py-2 px-3 text-white rounded-none outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1.5 font-mono text-xs">
                    <label htmlFor="contact-message" className="text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                      <span className="text-cyan-400 font-bold" aria-hidden="true">&#187;</span> MESSAGE
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      disabled={state === "transmitting"}
                      placeholder="Share role details, project questions, or an opportunity..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full bg-[#050507] border border-zinc-800 focus:border-cyan-400 py-2 px-3 text-white placeholder-zinc-500 rounded-none outline-none transition-all resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <div role="alert" className="text-xs font-mono text-rose-400 border border-rose-500/30 bg-rose-500/10 p-2.5">
                      {errorMsg}
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={state === "transmitting"}
                      className="w-full py-3 bg-white text-black font-mono font-bold text-xs uppercase tracking-widest transition-all duration-300 hover:bg-cyan-400 disabled:opacity-50 rounded-none cursor-pointer flex items-center justify-center gap-2"
                    >
                      {state === "transmitting" ? (
                        <>
                          <Loader2 size={14} className="animate-spin text-black" aria-hidden="true" />
                          <span>SENDING MESSAGE...</span>
                        </>
                      ) : (
                        <>
                          <Send size={14} aria-hidden="true" />
                          <span>[ SEND MESSAGE ]</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="transmission-success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 flex flex-col justify-center items-center text-center space-y-6 py-6"
                >
                  <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500 rounded-full flex items-center justify-center text-emerald-400">
                    <Check size={28} aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-mono text-sm text-emerald-400 uppercase tracking-widest font-bold">
                      {useMailtoFallback ? "[ EMAIL DRAFT OPENED ]" : "[ MESSAGE DELIVERED ]"}
                    </h3>
                    <p className="text-zinc-300 text-xs leading-relaxed max-w-md">
                      {useMailtoFallback
                        ? "Your default email client should open with a pre-filled draft to jeevapravinhere@gmail.com."
                        : "Your message has been delivered to Jeeva directly."}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-2 bg-zinc-900 border border-zinc-700 text-zinc-200 font-mono text-xs uppercase hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    [ SEND ANOTHER MESSAGE ]
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Panel: Delivery Log & Direct Details */}
          <div className="md:col-span-5 flex flex-col justify-between border border-zinc-800 bg-[#050506]/98 p-5 rounded-sm font-mono text-xs">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-2.5">
                <div className="flex items-center gap-1.5 text-zinc-300 font-bold">
                  <Terminal size={12} className="text-cyan-400" aria-hidden="true" />
                  <span>DELIVERY STATUS</span>
                </div>
                <span className="text-[10px] text-zinc-500">READY</span>
              </div>

              <div className="space-y-2 min-h-[150px] text-zinc-400 leading-relaxed">
                {state === "idle" ? (
                  <p className="text-zinc-500">
                    Messages are delivered via <span className="text-zinc-300">/api/contact</span> or automatically fall back to your local email app.
                  </p>
                ) : (
                  logs.map((log, index) => (
                    <div key={index} className="flex gap-2 text-[11px]">
                      <span className="text-cyan-400">&#187;</span>
                      <span>{log}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-zinc-950/80 border border-zinc-900 px-3.5 py-3 space-y-2 text-[11px] text-zinc-400 mt-4 md:mt-0">
              <div className="flex justify-between gap-2">
                <span className="text-zinc-500">EMAIL</span>
                <a href="mailto:jeevapravinhere@gmail.com" className="text-cyan-400 hover:underline truncate">
                  jeevapravinhere@gmail.com
                </a>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-zinc-500">LOCATION</span>
                <span className="text-zinc-200">Chennai, India</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-zinc-500">RESUME</span>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                  /resume.pdf
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
