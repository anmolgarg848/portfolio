"use client";

import { motion } from "framer-motion";

import { systemDesignPrinciples } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function SystemDesignSection() {
  return (
    <section id="system-design" className="section-shell pt-28">
      <div className="section-divider" />
      <SectionHeading
        eyebrow="System Design"
        title="How I design data + AI systems"
        description="This section is here to signal engineering judgment: how I think about boundaries, retrieval, observability, and the tradeoffs that matter in production."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {systemDesignPrinciples.map((principle, index) => (
          <motion.div
            key={principle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            className="glass-panel rounded-[1.6rem] p-5"
          >
            <div className="text-[11px] uppercase tracking-[0.24em] text-accent">
              {String(index + 1).padStart(2, "0")}
            </div>
            <p className="mt-4 text-sm leading-7 text-white/82">{principle}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
