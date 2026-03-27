"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, Sparkles } from "lucide-react";

import { liveDemo } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function LiveAiDemoSection() {
  const [message, setMessage] = useState(liveDemo.suggestions[0]);
  const [active, setActive] = useState(false);

  function handleRunDemo() {
    setActive(true);
  }

  return (
    <section id="live-demo" className="section-shell pt-28">
      <div className="section-divider" />
      <SectionHeading
        eyebrow="Live AI Demo"
        title={liveDemo.title}
        description="A lightweight interactive preview that signals applied AI capability, not just portfolio claims."
      />
      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="glass-panel rounded-[1.8rem] p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-accent">Suggested Prompts</p>
          <div className="mt-4 space-y-3">
            {liveDemo.suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setMessage(suggestion)}
                className={`w-full rounded-[1.2rem] border px-4 py-3 text-left text-sm transition ${
                  message === suggestion
                    ? "border-accent/25 bg-accentSoft text-white"
                    : "border-white/10 bg-white/[0.03] text-muted hover:border-accent/15 hover:text-white"
                }`}
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-[1.8rem] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-accent">Chat Preview</p>
              <h3 className="mt-2 font-[var(--font-display)] text-2xl tracking-[-0.03em] text-white">
                Simulated AI response
              </h3>
            </div>
            <div className="rounded-full border border-accent/20 bg-accentSoft p-2 text-accent">
              <Bot size={16} />
            </div>
          </div>

          <div className="mt-6 rounded-[1.5rem] border border-white/8 bg-[#0e1118]/90 p-5">
            <div className="rounded-[1.2rem] border border-white/8 bg-white/[0.03] p-4 text-sm text-white/85">
              {message}
            </div>
            <button
              type="button"
              onClick={handleRunDemo}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accentSoft px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent/20"
            >
              <Sparkles size={14} />
              Generate Response
            </button>
            <motion.div
              initial={false}
              animate={{ opacity: active ? 1 : 0.55, y: active ? 0 : 6 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="mt-4 rounded-[1.2rem] border border-white/8 bg-white/[0.03] p-4 text-sm leading-7 text-muted"
            >
              {liveDemo.response}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
