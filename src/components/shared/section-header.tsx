import type { ReactNode } from "react";
import { Reveal } from "./motion-primitives";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}) {
  const isDark = theme === "dark";

  return (
    <div className={align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}>
      <Reveal>
        <div
          className={`flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] ${
            isDark ? "text-white/60" : "text-muted-foreground"
          }`}
        >
          <span className="h-px w-8 bg-current opacity-40" />
          {eyebrow}
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2
          className={`mt-6 font-display text-5xl leading-[0.95] sm:text-6xl md:text-7xl ${
            isDark ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.1}>
          <p
            className={`mt-6 max-w-xl text-base leading-relaxed sm:text-lg ${
              isDark ? "text-white/70" : "text-muted-foreground"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
