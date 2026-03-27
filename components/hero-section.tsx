"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Download, Mail, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import { credibilityStrip, heroSequence, profile, stats } from "@/lib/data";

export function HeroSection() {
  const [activeWord, setActiveWord] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveWord((value) => (value + 1) % heroSequence.length);
    }, 1800);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="top" className="section-shell relative pt-14 md:pt-20">
      <div className="pointer-events-none absolute left-[-6%] top-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute right-[-8%] top-24 h-[28rem] w-[28rem] rounded-full bg-emerald-400/8 blur-3xl" />
      <div className="section-divider" />
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accentSoft px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-accent shadow-[0_0_30px_rgba(215,240,106,0.08)]"
          >
            <Sparkles size={14} />
            {profile.availability}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: "easeOut" }}
            className="mt-6 max-w-4xl font-[var(--font-display)] text-5xl font-semibold tracking-[-0.07em] text-white sm:text-6xl md:text-[5.4rem] md:leading-[0.96]"
          >
            {profile.headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: "easeOut" }}
            className="mt-8 max-w-2xl text-base leading-8 text-muted md:text-[18px]"
          >
            {profile.subheadline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-6 flex items-center gap-3 text-sm text-white/78"
          >
            <span className="text-muted">Batch</span>
            <span className="text-white/25">→</span>
            <span className="text-muted">Streaming</span>
            <span className="text-white/25">→</span>
            <span className="text-muted">RAG</span>
            <span className="text-white/25">→</span>
            <span className="min-w-[10rem] font-medium text-accent">{heroSequence[activeWord]}</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: "easeOut" }}
            className="mt-6 flex flex-wrap gap-3"
          >
            {credibilityStrip.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-white/72"
              >
                {item}
              </span>
            ))}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: "easeOut" }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_40px_rgba(255,255,255,0.08)] transition hover:translate-y-[-1px] hover:bg-accent"
            >
              Explore My Work
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/AnmolGarg_DataEngineer.pdf"
              target="_blank"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/20 bg-accentSoft px-6 py-3 text-sm font-semibold text-accent transition hover:bg-accent/20"
            >
              <Download size={16} />
              Download Resume
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/10"
            >
              <Mail size={16} />
              Let&apos;s Build Something Together
            </Link>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:pt-5"
        >
          <div className="glass-panel relative overflow-hidden rounded-[2rem] border border-accent/10 p-6 shadow-[0_0_0_1px_rgba(215,240,106,0.06),0_24px_100px_rgba(215,240,106,0.08)] md:p-7">
            <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
            <div className="absolute right-[-2rem] top-[-2rem] h-28 w-28 rounded-full bg-accent/12 blur-3xl" />
            <div className="absolute bottom-8 right-8 h-24 w-24 rounded-full bg-emerald-400/8 blur-3xl" />
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.24em] text-muted">System Snapshot</span>
              <span className="rounded-full border border-accent/20 bg-accentSoft px-3 py-1 text-[11px] text-accent">Production-minded</span>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-[1.6rem] border border-white/8 bg-white/[0.03] p-5 transition hover:border-accent/20 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl border border-accent/20 bg-accentSoft p-2 text-accent">
                      <stat.icon size={18} />
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-muted">{stat.label}</span>
                  </div>
                  <div className="mt-4 text-xl font-semibold tracking-[-0.04em] text-white md:text-2xl">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
