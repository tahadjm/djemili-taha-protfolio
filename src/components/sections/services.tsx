import { services } from "@/data/services";
import { Reveal } from "@/components/shared/motion-primitives";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";

export function Services() {
  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <MaxWidthWrapper>
        <div className="grid gap-8 border-b border-black/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-px w-8 bg-brand" />
              Services / 01
            </div>
            <h2 className="mt-5 font-display text-5xl leading-[0.88] text-ink sm:text-6xl">
              One partner.
              <br />
              Every layer.
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:justify-self-end">
            Four connected disciplines for taking a product from early direction to a dependable
            release.
          </p>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.06}>
              <article className="group relative h-full overflow-hidden border border-black/10 bg-secondary/35 p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/45 hover:bg-white sm:p-6">
                <div className="pointer-events-none absolute right-5 top-5 font-display text-7xl leading-none text-ink/[0.035] transition group-hover:text-brand/[0.08] sm:right-6 sm:top-6 sm:text-8xl">
                  {service.number}
                </div>
                <div className="relative flex items-start justify-between gap-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                    {service.number}
                  </span>
                  <span className="grid h-8 w-8 place-items-center border border-black/10 text-[11px] font-semibold text-ink/50">
                    0{service.capabilities.length}
                  </span>
                </div>
                <h3 className="relative mt-6 max-w-sm font-display text-4xl leading-[0.9] text-ink sm:text-5xl">
                  {service.title}
                </h3>
                <p className="relative mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {service.description}
                </p>
                <ul
                  className="relative mt-5 flex flex-wrap gap-2"
                  aria-label={`${service.title} capabilities`}
                >
                  {service.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="border border-black/10 bg-white px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-ink/70"
                    >
                      {capability}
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
