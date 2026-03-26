type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 md:mb-14">
      <span className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-accent">
        {eyebrow}
      </span>
      <h2 className="section-title font-[var(--font-display)]">{title}</h2>
      <p className="section-copy mt-4">{description}</p>
    </div>
  );
}
