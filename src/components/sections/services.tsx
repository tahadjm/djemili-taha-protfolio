import { services } from "@/data/services";
import { Reveal } from "@/components/shared/motion-primitives";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";

export function Services() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden bg-card section-space text-foreground"
    >
      <MaxWidthWrapper className="relative z-10">
        <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-px w-8 bg-highlight" />
              Services
            </div>
            <h2 className="mt-5 section-title">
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

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.06}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-highlight/60 hover:bg-white/[0.08] sm:p-7">
                <div className="relative flex items-start justify-between gap-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-highlight">
                    {service.number}
                  </span>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-border text-[11px] font-semibold text-muted-foreground">
                    0{service.capabilities.length}
                  </span>
                </div>
                <h3 className="relative mt-6 max-w-sm font-display text-2xl leading-tight text-foreground sm:text-3xl">
                  {service.title}
                </h3>
                <p className="relative mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {service.description}
                </p>
                <ul
                  className="relative mt-6 flex flex-wrap gap-2"
                  aria-label={`${service.title} capabilities`}
                >
                  {service.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="rounded-full border border-border bg-secondary px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-muted-foreground"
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
