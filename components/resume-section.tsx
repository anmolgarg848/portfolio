"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { motion } from "framer-motion";

import { profile, resumeHighlights } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function ResumeSection() {
  return (
    <section id="resume" className="section-shell pt-28">
      <div className="section-divider" />
      <SectionHeading
        eyebrow="Resume"
        title="A live resume preview, with the downloadable version one click away."
        description="Structured to be readable at a glance while still feeling aligned with the rest of the portfolio experience."
      />
      <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="glass-panel flex h-full flex-col justify-between rounded-[1.8rem] p-6"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-accent">Download</p>
            <h3 className="mt-3 font-[var(--font-display)] text-3xl tracking-[-0.04em] text-white">Resume</h3>
            <p className="mt-4 text-sm leading-7 text-muted">
              A text version is generated directly from the app so the file stays lightweight and easy to update.
            </p>
          </div>
          <Link
            href="/resume"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-accent"
          >
            <Download size={16} />
            Download Resume
          </Link>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          className="glass-panel rounded-[1.8rem] p-6 md:p-8"
        >
          <div className="flex items-center justify-between border-b border-white/8 pb-5">
            <div>
              <h3 className="font-[var(--font-display)] text-2xl tracking-[-0.03em] text-white">{profile.name}</h3>
              <p className="mt-1 text-sm uppercase tracking-[0.2em] text-accent">{profile.title}</p>
            </div>
            <div className="hidden text-right text-sm text-muted md:block">
              {profile.location}
              <br />
              {profile.availability}
            </div>
          </div>
          <div className="mt-6 space-y-4">
            {resumeHighlights.map((item) => (
              <div key={item} className="rounded-[1.4rem] border border-white/8 bg-white/[0.03] p-4 text-sm leading-7 text-muted">
                {item}
              </div>
            ))}
            <div className="rounded-[1.4rem] border border-white/8 bg-white/[0.03] p-4 text-sm leading-7 text-muted">
              Certifications: Azure Certified Fabric Data Engineer Associate, Databricks Certified Data Engineer Professional.
            </div>
            <div className="rounded-[1.4rem] border border-white/8 bg-white/[0.03] p-4 text-sm leading-7 text-muted">
              Education: Bachelor of Technology in Electronics Engineering, Institute of Technology, Bhopal.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
