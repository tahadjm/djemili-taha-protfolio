import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Github, Mail, Phone } from "lucide-react";
import { PortraitPlaceholder } from "@/components/shared/portrait-placeholder";

const disciplines = ["WEB", "MOBILE", "BACKEND"];

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 32 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative isolate overflow-hidden bg-brand text-white">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.15] noise-overlay mix-blend-overlay" />

      <div className="relative mx-auto max-w-[1400px] px-6 pt-40 pb-24 sm:px-10 md:pt-48 lg:pt-56">
        <motion.div
          {...rise(0)}
          className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.25em] text-white/70"
        >
          <span>Portfolio / 2026</span>
          <span className="hidden sm:inline">Djemili Taha Abdelwadoud</span>
          <span>Annaba · Remote</span>
        </motion.div>

        <div className="mt-14 grid grid-cols-12 items-end gap-8 lg:gap-12">
          <div className="col-span-12 lg:col-span-6 xl:col-span-5">
            <motion.h1
              {...rise(0.1)}
              className="font-display text-white leading-[0.82] tracking-tight text-[18vw] sm:text-[14vw] lg:text-[9vw] xl:text-[8.5vw]"
            >
              FULL
              <br />
              STACK
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">ENGINEER</span>
                <span className="absolute inset-x-0 bottom-[0.12em] h-[0.18em] bg-highlight z-0" />
              </span>
            </motion.h1>
          </div>

          <div className="relative col-span-12 lg:col-span-4 xl:col-span-4">
            <motion.div {...rise(0.15)} className="relative mx-auto aspect-[3/4] w-full max-w-[420px]">
              <div className="absolute inset-x-0 bottom-0 top-[8%]">
                <PortraitPlaceholder className="h-full w-full" />
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 font-display text-[26vw] leading-none text-white/[0.06] sm:text-[18vw] lg:text-[12vw]"
              >
                2026
              </div>
            </motion.div>
          </div>

          <div className="col-span-12 lg:col-span-2 xl:col-span-3">
            <motion.div {...rise(0.2)} className="flex flex-col items-start gap-6 lg:items-end lg:text-right">
              <ul className="flex flex-row gap-6 lg:flex-col lg:gap-3">
                {disciplines.map((d) => (
                  <li key={d} className="font-display text-2xl leading-none text-white/90 lg:text-3xl">
                    {d}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-4 text-white/80">
                <a href="https://github.com/tahadjm" aria-label="GitHub" className="hover:text-highlight"><Github size={18} /></a>
                <a href="mailto:djemili.contact@gmail.com" aria-label="Email" className="hover:text-highlight"><Mail size={18} /></a>
                <a href="tel:+213673303140" aria-label="Phone" className="hover:text-highlight"><Phone size={18} /></a>
              </div>

              <div className="inline-flex items-center gap-2 border border-white/25 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/90">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-highlight opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-highlight" />
                </span>
                Available for Remote Work
              </div>
            </motion.div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-12 gap-8 lg:mt-24">
          <motion.p
            {...rise(0.3)}
            className="col-span-12 max-w-md text-sm leading-relaxed text-white/80 sm:text-base lg:col-span-5"
          >
            I design and build reliable software products — from mobile applications to
            scalable backend systems — with a focus on craft, performance and honest engineering.
          </motion.p>

          <motion.div
            {...rise(0.35)}
            className="col-span-12 flex flex-wrap items-center gap-3 lg:col-span-7 lg:justify-end"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 bg-highlight px-6 py-3.5 text-sm font-semibold text-ink transition hover:brightness-95"
            >
              View Projects
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="/resume.pdf"
              className="group inline-flex items-center gap-2 border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Download Resume
              <ArrowDown size={16} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}