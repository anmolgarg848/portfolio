"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoonStar, TimerReset } from "lucide-react";

import { focusModes } from "@/lib/data";

export function FocusModeWidget() {
  const [activeMode, setActiveMode] = useState(focusModes[0].label);
  const [minutes, setMinutes] = useState(50);

  const activeSummary = useMemo(
    () => focusModes.find((mode) => mode.label === activeMode)?.summary ?? focusModes[0].summary,
    [activeMode]
  );

  return (
    <section className="section-shell pt-28">
      <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6 md:p-8">
        <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-accent/10 blur-3xl" />
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-accent">
              <MoonStar size={14} />
              Extra
            </span>
            <h2 className="mt-5 font-[var(--font-display)] text-3xl tracking-[-0.04em] text-white md:text-4xl">
              Focus Mode
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted md:text-base">
              A small interaction for how I like to work: intentional, calm, and optimized for deep execution instead of shallow busyness.
            </p>
          </div>
          <div className="rounded-[1.7rem] border border-white/8 bg-white/[0.04] p-5">
            <div className="flex flex-wrap gap-3">
              {focusModes.map((mode) => (
                <button
                  key={mode.label}
                  type="button"
                  onClick={() => setActiveMode(mode.label)}
                  className={`rounded-full px-4 py-2 text-sm transition ${
                    activeMode === mode.label
                      ? "bg-white text-slate-950"
                      : "border border-white/10 bg-white/[0.03] text-white/78 hover:bg-white/[0.08]"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
            <motion.div
              key={activeMode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="mt-5 rounded-[1.4rem] border border-accent/15 bg-accentSoft p-5"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-accent">Current Mode</p>
              <h3 className="mt-2 font-[var(--font-display)] text-2xl tracking-[-0.03em] text-white">{activeMode}</h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/74">{activeSummary}</p>
            </motion.div>
            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-muted">Session Length</p>
                <div className="mt-2 flex items-center gap-3">
                  {[30, 50, 90].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setMinutes(value)}
                      className={`rounded-full px-3 py-1.5 text-sm transition ${
                        minutes === value
                          ? "bg-white text-slate-950"
                          : "border border-white/10 bg-transparent text-white/70 hover:bg-white/[0.06]"
                      }`}
                    >
                      {value}m
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/78">
                <span className="mr-2 inline-flex align-middle text-accent">
                  <TimerReset size={16} />
                </span>
                Deep work window: {minutes} minutes
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
