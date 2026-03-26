"use client";

import Link from "next/link";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import { contactLinks, profile, stats } from "@/lib/data";

export function HeroSection() {
  return (
    <section id="top" className="section-shell relative pt-14 md:pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-8 mx-auto h-72 max-w-3xl rounded-full bg-glow blur-3xl" />
      <div className="section-divider" />
      <div className="grid gap-12 lg:grid-cols-[1.28fr_0.72fr] lg:items-start">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-accent"
          >
            <Sparkles size={14} />
            {profile.title}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: "easeOut" }}
            className="mt-6 max-w-4xl font-[var(--font-display)] text-5xl font-medium tracking-[-0.07em] text-white sm:text-6xl md:text-[5.7rem] md:leading-[0.94]"
          >
            {profile.name}
            <br />
            <span className="text-gradient">data engineer,</span>
            <br />
            system builder.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: "easeOut" }}
            className="mt-8 max-w-2xl text-base leading-8 text-muted md:text-[17px]"
          >
            {profile.headline}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: "easeOut" }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px] hover:bg-accent"
            >
              View Work
              <ArrowRight size={16} />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/10"
            >
              Contact
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/20 bg-accentSoft px-6 py-3 text-sm font-semibold text-accent transition hover:bg-accent/20"
            >
              <Download size={16} />
              Resume
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: "easeOut" }}
            className="mt-12 grid gap-4 border-t border-white/8 pt-6 sm:grid-cols-3"
          >
            {contactLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                className={`text-sm text-muted transition ${
                  item.href === "#" ? "pointer-events-none opacity-70" : "hover:text-white"
                }`}
              >
                <span className="block text-[11px] uppercase tracking-[0.24em] text-accent">{item.label}</span>
                <span className="mt-2 block">{item.value}</span>
              </Link>
            ))}
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:pt-5"
        >
          <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6 md:p-7">
            <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.24em] text-muted">Overview</span>
              <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-accent">{profile.availability}</span>
            </div>
            <div className="mt-6 space-y-4 border-b border-white/8 pb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-muted">Location</p>
                <p className="mt-2 text-sm text-white/82">{profile.location}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-muted">Focus</p>
                <p className="mt-2 text-sm leading-7 text-white/82">Big data pipelines, cloud migration, ETL automation, distributed processing, and production-ready data platforms.</p>
              </div>
            </div>
            <div className="mt-6 space-y-5">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
                  <div className="text-3xl font-semibold tracking-[-0.04em] text-white">{stat.value}</div>
                  <div className="mt-2 text-sm leading-6 text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
