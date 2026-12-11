import React, { useState, useRef, useEffect } from "react";
import { Cpu } from "lucide-react";
import { TerminalLine, ChatMessage } from "../types";
import { playKeyClick, playTelemetryCheck, playTelemetryWarning } from "../utils/audio";
import FuzzyText from "./FuzzyText";

export default function LiveTelemetryTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: "sh-1",
      type: "system",
      text: "Portfolio AI Assistant ready. Context: Jeeva Pravin P K's latest résumé, NeevCloud internship, GoalMind, and Knowledge OS.",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [inpValue, setInpValue] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const suggestedCommands = [
    "Tell me about the NeevCloud documentation platform",
    "How does GoalMind's 4-phase pipeline work?",
    "How did hybrid retrieval improve Knowledge OS?",
    "Tell me about the ESP32 indoor localization bot",
    "Tell me about Science Seekers & hackathons",
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, loading]);

  const handleQuerySubmit = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    playTelemetryCheck();

    const userMessage: TerminalLine = {
      id: `usr-${Date.now()}`,
      type: "user",
      text: `> ${trimmed}`,
      timestamp: new Date().toLocaleTimeString(),
    };

    const chatContext: ChatMessage[] = lines
      .filter((l) => l.type === "user" || l.type === "response")
      .slice(-6)
      .map((l) => ({
        role: l.type === "user" ? "user" : "model",
        text: l.text.startsWith("> ") ? l.text.substring(2) : l.text,
      }));

    setLines((prev) => [...prev, userMessage]);
    setInpValue("");
    setLoading(true);

    try {
      const res = await fetch("/api/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: chatContext,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };

      if (res.ok && data.reply) {
        playTelemetryCheck();
        setLines((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            type: "response",
            text: data.reply as string,
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
      } else {
        playTelemetryWarning();
        setLines((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            type: "error",
            text: data.error || "Unable to get a response right now. Please try again shortly.",
            timestamp: new Date().toLocaleTimeString(),
          },
        ]);
      }
    } catch {
      playTelemetryWarning();
      setLines((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          type: "error",
          text: "Network error while contacting the assistant. All portfolio details above remain available.",
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void handleQuerySubmit(inpValue);
  };

  const handleClear = () => {
    playTelemetryCheck();
    setLines([
      {
        id: `sys-${Date.now()}`,
        type: "system",
        text: "Conversation cleared. Ready for your next question.",
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  };

  return (
    <section
      id="terminal"
      aria-labelledby="terminal-heading"
      className="relative py-24 bg-transparent border-b border-zinc-800/60 font-mono"
    >
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" aria-hidden="true" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 w-full">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-400 mb-2">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" aria-hidden="true" />
            <span>AI_TERMINAL // PROJECT_Q&amp;A</span>
          </div>
          <h2 id="terminal-heading" className="select-text">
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
              PROJECT AI TERMINAL
            </FuzzyText>
          </h2>
          <p className="text-zinc-400 text-xs mt-2 font-sans">
            Optional Q&amp;A powered by Gemini to ask about Jeeva&apos;s NeevCloud internship, GoalMind, Knowledge OS, or skills.
          </p>
        </div>

        {/* Console Shell */}
        <div className="border border-zinc-700 bg-black rounded-md overflow-hidden shadow-2xl relative">
          {/* Header Bar */}
          <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" aria-hidden="true" />
              <span className="text-zinc-300 font-mono text-[11px] font-semibold tracking-wider ml-2">
                Ask AI // /api/query
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleClear}
                className="text-[10px] text-zinc-400 hover:text-white transition-colors cursor-pointer border border-zinc-700 px-2 py-0.5 uppercase bg-black"
                title="Clear conversation"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Log Body */}
          <div
            ref={scrollRef}
            aria-live="polite"
            aria-label="AI terminal conversation"
            className="p-5 h-80 sm:h-96 overflow-y-auto text-[13px] leading-relaxed select-text space-y-4"
            style={{ backgroundColor: "#020202" }}
          >
            {lines.map((line) => {
              let textClass = "text-zinc-200";
              if (line.type === "system") textClass = "text-zinc-400 font-medium";
              if (line.type === "user") textClass = "text-cyan-400 font-semibold";
              if (line.type === "error") textClass = "text-rose-400 font-mono";

              return (
                <div key={line.id} className="space-y-1">
                  <div className="flex justify-between text-[10px] text-zinc-600 select-none font-mono">
                    <span>{line.type.toUpperCase()}</span>
                    <span>{line.timestamp}</span>
                  </div>
                  <div className={`${textClass} whitespace-pre-wrap break-words font-mono`}>
                    {line.text}
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-2 text-amber-400 font-mono py-2">
                <Cpu size={14} className="animate-spin" aria-hidden="true" />
                <span>Generating response...</span>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={onFormSubmit}
            className="border-t border-zinc-800 bg-black py-3 px-4 flex items-center gap-2 font-mono"
          >
            <label htmlFor="terminal-query-input" className="sr-only">
              Ask a question about Jeeva&apos;s projects or experience
            </label>
            <span className="text-cyan-400 font-bold select-none" aria-hidden="true">
              &gt;
            </span>
            <input
              type="text"
              value={inpValue}
              onChange={(e) => setInpValue(e.target.value)}
              onKeyDown={() => playKeyClick()}
              placeholder="Ask about NeevCloud, GoalMind, Knowledge OS, or skills..."
              className="flex-1 bg-transparent border-none outline-none text-white placeholder-zinc-500 text-sm focus:ring-0 select-text"
              disabled={loading}
              maxLength={2000}
              id="terminal-query-input"
            />
            <button
              type="submit"
              disabled={loading || !inpValue.trim()}
              className="px-3 py-1 bg-zinc-900 border border-zinc-700 text-zinc-200 uppercase text-xs hover:text-white hover:bg-zinc-800 transition-all rounded-sm disabled:opacity-40 cursor-pointer"
            >
              Send
            </button>
          </form>
        </div>

        {/* Preset Queries */}
        <div className="mt-5 space-y-2">
          <div className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">
            Suggested questions:
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestedCommands.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => void handleQuerySubmit(prompt)}
                disabled={loading}
                className="text-[11px] border border-zinc-800 hover:border-cyan-500/50 hover:text-cyan-400 bg-[#09090b]/85 px-3 py-1.5 text-zinc-300 cursor-pointer rounded-sm transition-all disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
