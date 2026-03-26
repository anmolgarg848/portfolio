"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";

import { showcaseCards } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { ArchitectureDiagram } from "@/components/architecture-diagram";

export function AiShowcaseSection() {
  return (
    <section id="ai-showcase" className="section-shell pt-28">
      <div className="section-divider" />
      <SectionHeading
        eyebrow="Showcase"
        title="A closer look at the systems patterns behind the work."
        description="This section focuses on operational architecture, streaming readiness, and scalable ETL design drawn from real production work."
      />
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-6">
          {showcaseCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
                className="glass-panel rounded-[1.75rem] p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="rounded-2xl border border-accent/20 bg-accentSoft p-3 text-accent">
                    <Icon size={20} />
                  </div>
                  <ArrowUpRight className="text-white/35" size={18} />
                </div>
                <h3 className="mt-5 font-[var(--font-display)] text-2xl tracking-[-0.03em] text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{card.summary}</p>
              </motion.div>
            );
          })}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
            className="glass-panel rounded-[1.75rem] p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-accent">Interactive Demo</p>
                <h3 className="mt-2 font-[var(--font-display)] text-2xl tracking-[-0.03em] text-white">Architecture walkthrough placeholder</h3>
              </div>
              <button
                type="button"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition hover:border-accent/25 hover:text-accent"
                aria-label="Play demo placeholder"
              >
                <Play size={18} />
              </button>
            </div>
            <p className="mt-3 text-sm leading-7 text-muted">
              A clean placeholder for a future live demo: ideal for pipeline observability, data flow walkthroughs, or an interactive architecture breakdown.
            </p>
          </motion.div>
        </div>
        <ArchitectureDiagram />
      </div>
    </section>
  );
}
