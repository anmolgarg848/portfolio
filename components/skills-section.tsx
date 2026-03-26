"use client";

import { motion } from "framer-motion";

import { skillGroups } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function SkillsSection() {
  return (
    <section id="skills" className="section-shell pt-28">
      <div className="section-divider" />
      <SectionHeading
        eyebrow="Skills"
        title="A toolkit shaped for modern data products and AI-enabled systems."
        description="The focus is depth over noise: fewer categories, clearer signal, and the technologies that matter most when reliability and iteration speed both matter."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
              className="glass-panel rounded-[1.8rem] p-6"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-2xl border border-accent/20 bg-accentSoft p-3 text-accent">
                  <Icon size={22} />
                </div>
                <h3 className="font-[var(--font-display)] text-2xl tracking-[-0.03em] text-white">{group.title}</h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white/78"
                  >
                    {skill}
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
