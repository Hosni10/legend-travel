import type { ReactNode } from "react";

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "start" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  align = "start",
  tone = "dark",
  as: Heading = "h2",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const muted = tone === "light" ? "text-cream/75" : "text-ink-soft";
  return (
    <header className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      <p className={`eyebrow flex items-center gap-3 ${centered ? "justify-center" : ""} ${tone === "light" ? "text-beige" : "text-terracotta"}`}>
        {index && <span className="font-display text-base tracking-normal">{index}</span>}
        {index && <span className="h-px w-8 bg-current opacity-60" aria-hidden="true" />}
        <span>{eyebrow}</span>
      </p>
      <Heading className="mt-5 text-display-md text-balance">{title}</Heading>
      {intro && <p className={`mt-5 text-base leading-relaxed md:text-lg ${muted}`}>{intro}</p>}
    </header>
  );
}
