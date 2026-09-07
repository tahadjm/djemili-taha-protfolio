import { StackArt } from "@/components/shared/stack-art";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { Reveal } from "@/components/shared/motion-primitives";
import { TechIcon } from "@/components/shared/tech-icon";
import { techStack } from "@/data/tech-stack";
import { techStackMeta } from "@/data/tech-meta";

export function TechStack() {
  return (
    <section
      id="stack"
      className="relative isolate overflow-hidden bg-background section-space text-foreground"
    >
      <MaxWidthWrapper className="relative">
        <div className="flex items-center justify-between gap-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-px w-8 bg-current opacity-60" />
              Tech stack
            </div>
            <h2 className="mt-6 section-title">
              The tools behind
              <br />
              the craft.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              A focused toolkit for turning product ideas into fast, scalable, and maintainable
              software.
            </p>
          </div>

          <StackArt />
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {techStack.map((group, index) => (
            <Reveal key={group.category} delay={index * 0.06}>
              <article className="group h-full rounded-2xl border border-border bg-card p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-highlight/80 hover:bg-white/[0.08] sm:p-7">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-highlight">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-display text-2xl leading-tight text-foreground">
                      {group.category}
                    </h3>
                  </div>
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-border text-xs font-medium text-muted-foreground">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  {group.description}
                </p>
                <ul
                  className="mt-7 grid grid-cols-2 gap-2"
                  aria-label={`${group.category} technologies`}
                >
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="flex min-w-0 items-center gap-2.5 rounded-lg bg-black/20 px-3 py-2.5 text-sm text-foreground"
                    >
                      <TechIcon tech={tech} color="ffffff" className="h-5 w-5 shrink-0" />
                      <span className="truncate">{techStackMeta[tech].label}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
