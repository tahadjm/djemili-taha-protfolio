import { experience } from "@/data/experience";
import { Reveal } from "@/components/shared/motion-primitives";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";

export function Experience() {
  return (
    <section id="experience" className="bg-background section-space text-foreground">
      <MaxWidthWrapper>
        <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-px w-8 bg-brand" />
              Experience
            </div>
            <h2 className="mt-5 section-title">
              Work shaped by
              <br />
              production.
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:justify-self-end">
            Product teams, real users, and complex systems - built with a practical engineering
            mindset.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {experience.map((item, index) => (
            <Reveal key={`${item.company}-${item.period}`} delay={index * 0.06}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-secondary backdrop-blur-sm p-6 transition duration-300 hover:-translate-y-1 hover:border-highlight/80 hover:bg-white/[0.1] sm:p-7">
                <div className="relative flex items-start justify-between gap-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-highlight">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-right text-[11px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <h3 className="relative mt-7 max-w-md font-display text-2xl leading-tight text-foreground">
                  {item.role}
                </h3>
                <p className="relative mt-3 text-sm font-medium text-highlight">
                  {item.company} · {item.location}
                </p>
                <p className="relative mt-5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <ul
                  className="relative mt-6 flex flex-wrap gap-2"
                  aria-label={`${item.company} technology stack`}
                >
                  {item.stack.map((technology) => (
                    <li
                      key={technology}
                      className="border border-border bg-black/20 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground"
                    >
                      {technology}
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
