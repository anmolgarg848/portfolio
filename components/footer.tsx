import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="section-shell pb-10 pt-6">
      <div className="flex flex-col gap-3 border-t border-white/8 pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>{profile.name} Portfolio</p>
        <p>Crafted with Next.js, Tailwind CSS, and Framer Motion.</p>
      </div>
    </footer>
  );
}
