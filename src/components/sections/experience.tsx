import { experience } from "@/data/experience";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/motion-primitives";

export function Experience() {
  return (
    <section id="experience" className="bg-white py-32 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeader
          eyebrow="Experience / 03"
          title={<>Six years, real<br />production work.</>}
        />

        <div className="mt-20 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-10 lg:col-start-2">
            <ol className="divide-y divide-black/10 border-y border-black/10">
              {experience.map((e, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <li className="grid grid-cols-12 gap-6 py-10">
                    <div className="col-span-12 md:col-span-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      {e.period}
                    </div>
                    <div className="col-span-12 md:col-span-9">
                      <h3 className="font-display text-3xl text-ink sm:text-4xl">{e.role}</h3>
                      <div className="mt-1 text-sm text-brand">{e.company} · {e.location}</div>
                      <p className="mt-4 max-w-2xl text-base text-muted-foreground">{e.description}</p>
                      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.15em] text-ink/70">
                        {e.stack.map((s) => <span key={s}>{s}</span>)}
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}