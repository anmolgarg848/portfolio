"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell pt-28">
      <div className="section-divider" />
      <SectionHeading
        eyebrow="Projects"
        title="Selected work across data platforms, streaming systems, and AI workflows."
        description="Each project here solves a real bottleneck: stale data, fragile orchestration, or missing context in high-velocity environments."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
            className="group glass-panel rounded-[1.8rem] p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-[var(--font-display)] text-2xl tracking-[-0.03em] text-white">{project.title}</h3>
              <div className="rounded-full border border-white/10 p-2 text-muted transition group-hover:border-accent/25 group-hover:text-accent">
                <ArrowUpRight size={16} />
              </div>
            </div>
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-accent">Problem</p>
                <p className="mt-2 text-sm leading-7 text-muted">{project.problem}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-accent">Tech Stack</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/75">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-accent">Impact</p>
                <p className="mt-2 text-sm leading-7 text-white/85">{project.impact}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
