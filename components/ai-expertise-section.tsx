"use client";

import { motion } from "framer-motion";

import { aiExpertise, architectureFlow } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function AiExpertiseSection() {
  return (
    <section id="ai-expertise" className="section-shell pt-28">
      <div className="section-divider" />
      <SectionHeading
        eyebrow="AI / GenAI"
        title="AI Systems & GenAI Expertise"
        description="A practical view of the AI systems work I can build: retrieval pipelines, LLM orchestration, vector search, and the data layers that make those systems reliable."
      />
      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {aiExpertise.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: "easeOut" }}
                className="glass-panel group rounded-[1.6rem] p-5 transition hover:border-accent/20 hover:shadow-[0_0_0_1px_rgba(215,240,106,0.08),0_22px_60px_rgba(215,240,106,0.08)]"
              >
                <div className="rounded-2xl border border-accent/20 bg-accentSoft p-3 text-accent">
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 font-[var(--font-display)] text-2xl tracking-[-0.03em] text-white">{item.title}</h3>
                <div className="mt-4 space-y-3">
                  {item.details.map((detail) => (
                    <div key={detail} className="flex gap-3 text-sm leading-7 text-muted">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="glass-panel relative overflow-hidden rounded-[2rem] p-6 md:p-8"
        >
          <div className="absolute left-[-1rem] top-[-1rem] h-24 w-24 rounded-full bg-accent/10 blur-3xl" />
          <span className="text-[11px] uppercase tracking-[0.24em] text-accent">Architecture Block</span>
          <h3 className="mt-3 font-[var(--font-display)] text-3xl tracking-[-0.04em] text-white">
            Data to intelligence, with clean system boundaries.
          </h3>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
            A minimal view of how I think about AI system design: reliable data in, structured retrieval in the middle, model output at the edge.
          </p>

          <div className="mt-8 grid gap-4">
            {architectureFlow.map((step, index) => (
              <div key={step} className="flex items-center gap-3">
                <div className="flex h-11 min-w-[6.5rem] items-center justify-center rounded-full border border-accent/20 bg-accentSoft px-4 text-sm font-medium text-accent">
                  {step}
                </div>
                {index < architectureFlow.length - 1 ? (
                  <div className="h-px flex-1 bg-gradient-to-r from-accent/35 to-transparent" />
                ) : (
                  <div className="h-px flex-1 bg-transparent" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
