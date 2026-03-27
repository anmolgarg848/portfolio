"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { contactLinks } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function ContactSection() {
  return (
    <section id="contact" className="section-shell pb-16 pt-28">
      <div className="section-divider" />
      <SectionHeading
        eyebrow="Contact"
        title="If you're hiring for data + AI systems, let's connect."
        description="Built for teams that need someone who can own reliable data foundations and translate them into production-grade AI systems."
      />
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="glass-panel rounded-[1.8rem] p-6"
        >
          <div className="space-y-4">
            {contactLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                className={`flex items-center justify-between rounded-[1.3rem] border border-white/8 bg-white/[0.03] px-4 py-4 transition ${
                  item.href === "#"
                    ? "pointer-events-none opacity-70"
                    : "hover:border-accent/20 hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl border border-accent/20 bg-accentSoft p-2 text-accent">
                    <item.icon size={16} />
                  </div>
                  <p className="text-xs uppercase tracking-[0.24em] text-accent">{item.label}</p>
                  <p className="mt-2 text-sm text-white/80">{item.value}</p>
                </div>
                <ArrowUpRight className="text-white/35" size={18} />
              </Link>
            ))}
          </div>
        </motion.div>
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
          className="glass-panel rounded-[1.8rem] p-6"
        >
          <div className="grid gap-4">
            <label className="text-sm text-white/80">
              Name
              <input
                type="text"
                placeholder="Your name"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-accent/30"
              />
            </label>
            <label className="text-sm text-white/80">
              Email
              <input
                type="email"
                placeholder="you@company.com"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-accent/30"
              />
            </label>
            <label className="text-sm text-white/80">
              Message
              <textarea
                rows={5}
                placeholder="A quick note about the role, team, or opportunity."
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-accent/30"
              />
            </label>
            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-accent"
            >
              Send Message
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
