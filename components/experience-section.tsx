"use client";

import { motion } from "framer-motion";

import { experiences } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell pt-28">
      <div className="section-divider" />
      <SectionHeading
        eyebrow="Experience"
        title="A timeline shaped by systems, scale, and measurable outcomes."
        description="I’ve spent the last several years modernizing data platforms for organizations that needed both speed and trust. The through-line has always been impact you can measure."
      />
      <div className="relative pl-6 before:absolute before:left-2 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-white/10">
        {experiences.map((item, index) => (
          <motion.div
            key={`${item.company}-${item.period}`}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
            className="relative mb-8 rounded-[1.75rem] border border-white/8 bg-white/[0.03] p-6 last:mb-0"
          >
            <div className="absolute left-[-1.8rem] top-8 h-4 w-4 rounded-full border border-accent/40 bg-background shadow-[0_0_0_6px_rgba(7,11,20,1)]" />
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="font-[var(--font-display)] text-2xl tracking-[-0.03em] text-white">{item.company}</h3>
                <p className="mt-1 text-sm uppercase tracking-[0.2em] text-accent">{item.role}</p>
              </div>
              <span className="text-sm text-muted">{item.period}</span>
            </div>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-muted md:text-base">{item.impact}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              {item.metrics.map((metric) => (
                <span
                  key={metric}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-white/70"
                >
                  {metric}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
