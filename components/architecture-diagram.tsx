"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { architectureNodes } from "@/lib/data";

export function ArchitectureDiagram() {
  return (
    <div className="glass-panel rounded-[2rem] p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-accent">Real-Time Architecture</p>
          <h3 className="mt-2 font-[var(--font-display)] text-2xl tracking-[-0.03em] text-white">
            A production-minded path from event to intelligence.
          </h3>
        </div>
        <div className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70 md:block">
          Low latency • Observable • Governed
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-6">
        {architectureNodes.map((node, index) => (
          <motion.div
            key={node.name}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="relative rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-4"
          >
            <div className="text-xs uppercase tracking-[0.24em] text-accent">{String(index + 1).padStart(2, "0")}</div>
            <div className="mt-4 font-semibold text-white">{node.name}</div>
            <div className="mt-2 text-sm leading-6 text-muted">{node.detail}</div>
            {index < architectureNodes.length - 1 ? (
              <ArrowRight className="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-white/20 md:block" size={18} />
            ) : null}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
