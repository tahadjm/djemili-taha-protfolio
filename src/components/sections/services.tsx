import { services } from "@/data/services";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/motion-primitives";

export function Services() {
  return (
    <section id="services" className="bg-white py-32 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <SectionHeader
          eyebrow="Services / 01"
          title={<>What I do,<br />end to end.</>}
          description="Four disciplines. One engineer. Everything you need to take a product from a napkin sketch to a stable release in production."
        />

        <div className="mt-20 divide-y divide-black/10 border-y border-black/10">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.05}>
              <article className="group grid grid-cols-12 gap-6 py-10 transition-colors hover:bg-secondary/60">
                <div className="col-span-2 md:col-span-1 font-display text-2xl text-brand">{s.number}</div>
                <div className="col-span-10 md:col-span-4">
                  <h3 className="font-display text-3xl leading-none text-ink sm:text-5xl">{s.title}</h3>
                </div>
                <p className="col-span-12 md:col-span-5 text-base leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
                <ul className="col-span-12 md:col-span-2 flex flex-wrap gap-2 self-center">
                  {s.capabilities.map((c) => (
                    <li key={c} className="text-[11px] uppercase tracking-[0.15em] text-ink/70">
                      {c}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}