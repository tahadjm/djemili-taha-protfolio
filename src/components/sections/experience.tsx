import { experience } from "@/data/experience";
import { Reveal } from "@/components/shared/motion-primitives";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";

export function Experience() {
  return (
    <section id="experience" className="bg-secondary/40 py-20 sm:py-24">
      <MaxWidthWrapper>
        <div className="grid gap-8 border-b border-black/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-px w-8 bg-brand" />
              Experience / 03
            </div>
            <h2 className="mt-5 font-display text-5xl leading-[0.88] text-ink sm:text-6xl">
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

        <ol className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {experience.map((item, index) => (
            <Reveal key={`${item.company}-${item.period}`} delay={index * 0.06}>
              <li className="group relative h-full overflow-hidden border border-black/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-brand/45 sm:p-7">
                <span className="pointer-events-none absolute -right-3 -top-7 font-display text-8xl leading-none text-ink/[0.035] transition group-hover:text-brand/[0.08]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="relative flex items-start justify-between gap-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-right text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <h3 className="relative mt-7 max-w-md font-display text-3xl leading-[0.92] text-ink sm:text-4xl">
                  {item.role}
                </h3>
                <p className="relative mt-3 text-sm font-medium text-brand">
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
                      className="border border-black/10 bg-secondary/40 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/65"
                    >
                      {technology}
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>
      </MaxWidthWrapper>
    </section>
  );
}
