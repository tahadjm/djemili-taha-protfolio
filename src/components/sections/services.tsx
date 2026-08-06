import { services } from "@/data/services";
import { Reveal } from "@/components/shared/motion-primitives";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";

export function Services() {
  return (
    <section id="services" className="relative isolate overflow-hidden bg-[#0d1424] py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-35" />

      <MaxWidthWrapper className="relative z-10">
        <div className="grid gap-8 border-b border-white/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
              <span className="h-px w-8 bg-highlight" />
              Services / 01
            </div>
            <h2 className="mt-5 font-display text-5xl leading-[0.88] text-white sm:text-6xl md:text-7xl">
              One partner.
              <br />
              Every layer.
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-white/70 lg:col-span-5 lg:justify-self-end">
            Four connected disciplines for taking a product from early direction to a dependable
            release.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.06}>
              <article className="group relative h-full overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-highlight/60 hover:bg-white/[0.08] sm:p-7">
                <div className="pointer-events-none absolute right-5 top-5 font-display text-7xl leading-none text-white/[0.03] transition group-hover:text-highlight/[0.08] sm:right-6 sm:top-6 sm:text-8xl">
                  {service.number}
                </div>
                <div className="relative flex items-start justify-between gap-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-highlight">
                    {service.number}
                  </span>
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-white/12 text-[11px] font-semibold text-white/50">
                    0{service.capabilities.length}
                  </span>
                </div>
                <h3 className="relative mt-6 max-w-sm font-display text-4xl leading-[0.9] text-white sm:text-5xl">
                  {service.title}
                </h3>
                <p className="relative mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
                  {service.description}
                </p>
                <ul
                  className="relative mt-6 flex flex-wrap gap-2"
                  aria-label={`${service.title} capabilities`}
                >
                  {service.capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-white/80"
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
