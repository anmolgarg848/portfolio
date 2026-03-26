"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { differentiators, profile } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function AboutSection() {
  return (
    <section id="about" className="section-shell pt-28">
      <div className="section-divider" />
      <SectionHeading
        eyebrow="About"
        title="Building data systems that reduce friction and create operational clarity."
        description={profile.summary}
      />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="glass-panel rounded-[2rem] p-8"
        >
          <p className="text-lg leading-8 text-white/88">
            My work sits at the intersection of distributed data processing, cloud platforms, and workflow automation. I care about systems that not only scale technically, but also make day-to-day business operations measurably smoother.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["Data Engineering", "Cloud Migration", "Workflow Automation"].map((item) => (
              <div key={item} className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-5 text-sm text-white/82">
                {item}
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="space-y-4"
        >
          {differentiators.map((item) => (
            <div key={item} className="glass-panel flex items-start gap-4 rounded-[1.6rem] p-5">
              <div className="mt-1 rounded-full border border-accent/20 bg-accentSoft p-2 text-accent">
                <ArrowUpRight size={16} />
              </div>
              <p className="text-sm leading-7 text-muted">{item}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
