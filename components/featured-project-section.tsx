"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Github, Play } from "lucide-react";

import { featuredProject } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function FeaturedProjectSection() {
  return (
    <section id="featured-project" className="section-shell pt-28">
      <div className="section-divider" />
      <SectionHeading
        eyebrow="Featured Project"
        title={featuredProject.title}
        description={featuredProject.summary}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="glass-panel relative overflow-hidden rounded-[2rem] border border-accent/15 p-6 shadow-[0_0_0_1px_rgba(215,240,106,0.08),0_28px_100px_rgba(215,240,106,0.08)] md:p-8"
      >
        <div className="absolute right-[-2rem] top-[-2rem] h-36 w-36 rounded-full bg-accent/10 blur-3xl" />
        <div className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="grid gap-3 sm:grid-cols-3">
              {featuredProject.metrics.map((metric) => (
                <div key={metric} className="rounded-[1.4rem] border border-white/8 bg-white/[0.03] px-4 py-4 text-sm text-white/80">
                  {metric}
                </div>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.24em] text-accent">System Details</p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{featuredProject.detail}</p>
            </div>
            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.24em] text-accent">Stack</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {featuredProject.stack.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/75">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={featuredProject.caseStudyHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-accent"
              >
                View Case Study
                <ArrowRight size={16} />
              </Link>
              <Link
                href={featuredProject.githubHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-accent/20 hover:text-accent"
              >
                <Github size={16} />
                View GitHub
              </Link>
              <Link
                href={featuredProject.demoHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/20 bg-accentSoft px-5 py-3 text-sm font-semibold text-accent transition hover:bg-accent/20"
              >
                <Play size={16} />
                Try Live Demo
              </Link>
            </div>
          </div>

          <div className="rounded-[1.7rem] border border-white/8 bg-[#0e1118]/90 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-accent">Architecture</p>
            <div className="mt-6 space-y-4">
              {featuredProject.architecture.map((step, index) => (
                <div key={step} className="flex items-center gap-3">
                  <div className="flex h-11 min-w-[7.5rem] items-center justify-center rounded-full border border-accent/20 bg-accentSoft px-4 text-sm font-medium text-accent">
                    {step}
                  </div>
                  {index < featuredProject.architecture.length - 1 ? (
                    <div className="h-px flex-1 bg-gradient-to-r from-accent/35 to-transparent" />
                  ) : (
                    <div className="h-px flex-1 bg-transparent" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
