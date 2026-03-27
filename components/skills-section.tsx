"use client";

import { motion } from "framer-motion";

import { groupedSkills } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function SkillsSection() {
  return (
    <section id="skills" className="section-shell pt-28">
      <div className="section-divider" />
      <SectionHeading
        eyebrow="Skills"
        title="A structured stack across data engineering, AI systems, and cloud delivery."
        description="Grouped to stay high-signal and scannable for recruiters, while still showing the breadth of systems I can build."
      />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {groupedSkills.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
              className="glass-panel group rounded-[1.5rem] p-5 transition hover:border-accent/20 hover:shadow-[0_0_0_1px_rgba(215,240,106,0.08),0_22px_60px_rgba(215,240,106,0.08)]"
            >
              <div className="rounded-2xl border border-accent/20 bg-accentSoft p-3 text-accent transition group-hover:bg-accent/15">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 font-[var(--font-display)] text-2xl tracking-[-0.03em] text-white">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-white/72"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
