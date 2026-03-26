"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { navItems, profile } from "@/lib/data";

export function SiteHeader() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 bg-[rgba(6,7,11,0.72)] backdrop-blur-xl"
    >
      <div className="section-shell flex h-16 items-center justify-between border-b border-white/6">
        <Link
          href="#top"
          className="font-[var(--font-display)] text-[13px] font-medium uppercase tracking-[0.3em] text-white/92 transition hover:text-accent"
        >
          {profile.name}
        </Link>
        <nav className="hidden items-center gap-5 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[11px] uppercase tracking-[0.22em] text-muted transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
