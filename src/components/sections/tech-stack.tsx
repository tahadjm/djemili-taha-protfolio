import { techStack } from "@/data/tech-stack";
import { Reveal } from "@/components/shared/motion-primitives";

export function TechStack() {
  return (
    <section id="stack" className="bg-ink py-32 text-white sm:py-40">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
            <span className="h-px w-8 bg-current opacity-40" />
            Tech Stack / 04
          </div>
          <h2 className="mt-6 font-display text-5xl leading-[0.95] text-white sm:text-6xl md:text-7xl">
            The tools I<br />reach for.
          </h2>
        </div>

        <div className="mt-20 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {techStack.map((g, i) => (
            <Reveal key={g.category} delay={i * 0.05}>
              <div>
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
                    {g.category}
                  </span>
                  <span className="font-display text-lg text-highlight">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-6 space-y-3 font-display text-2xl leading-tight sm:text-3xl">
                  {g.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}