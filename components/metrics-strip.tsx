"use client";

import { motion } from "framer-motion";

import { impactMetrics } from "@/lib/data";

export function MetricsStrip() {
  return (
    <section className="section-shell pt-10">
      <div className="grid gap-4 md:grid-cols-4">
        {impactMetrics.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="glass-panel rounded-[1.4rem] p-5"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-2xl border border-accent/20 bg-accentSoft p-2 text-accent">
                  <Icon size={18} />
                </div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-muted">{item.label}</span>
              </div>
              <div className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white">{item.value}</div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
