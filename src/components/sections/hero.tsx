import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Github, Mail, Phone } from "lucide-react";
import { Spotlight } from "@/components/ui/spotlight";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";

const disciplines = ["Web platforms", "Mobile apps", "Backend systems"];

export function Hero() {
  const reduceMotion = useReducedMotion() ?? false;
  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#0c1325] text-white">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-35" />
      <Spotlight className="-left-1/4 -top-1/3 h-[120%] w-[120%] opacity-70" fill="#9eb5ff" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_42%,rgba(90,121,220,0.25),transparent_28%),linear-gradient(120deg,rgba(255,255,255,0.04),transparent_38%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0c1325] to-transparent" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.11] noise-overlay mix-blend-overlay" />

      <MaxWidthWrapper className="relative z-10 flex min-h-svh flex-col pb-8 pt-28 sm:min-h-[min(100svh,960px)] sm:pb-10 sm:pt-32">
        <motion.div
          {...rise(0)}
          className="flex items-center justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/75"
        >
          <span>Portfolio / 2026</span>
          <span className="hidden sm:inline">Djemili Taha Abdelwadoud</span>
          <span>Annaba · Remote</span>
        </motion.div>

        <div className="grid flex-1 items-center gap-12 py-14 lg:grid-cols-12 lg:py-8">
          <div className="lg:col-span-7 xl:col-span-6">
            <motion.div
              {...rise(0.08)}
              className="inline-flex items-center gap-2 border border-white/25 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-highlight opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-highlight" />
              </span>
              Available for new projects
            </motion.div>

            <motion.h1
              {...rise(0.15)}
              className="mt-7 max-w-3xl font-display text-[17vw] leading-[0.78] tracking-tight text-white sm:text-[7.75rem] lg:text-[8.8vw] xl:text-[8rem]"
            >
              FULL STACK
              <br />
              <span className="text-white/45">ENGINEER.</span>
            </motion.h1>

            <motion.p
              {...rise(0.22)}
              className="mt-8 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
            >
              I turn ambitious product ideas into reliable web, mobile, and backend experiences -
              designed with care, built to perform, and made to last.
            </motion.p>

            <motion.div {...rise(0.3)} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 bg-highlight px-6 py-3.5 text-sm font-semibold text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Explore selected work
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="/resume.pdf"
                className="group inline-flex items-center gap-2 border border-white/30 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/60 hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Download resume
                <ArrowDown size={16} />
              </a>
            </motion.div>
          </div>

          <motion.div
            {...rise(0.26)}
            className="relative hidden lg:col-span-5 lg:block xl:col-span-6"
            aria-hidden="true"
          >
            <div className="ml-auto aspect-square max-w-[34rem] border border-white/10 bg-white/[0.025] backdrop-blur-[2px]" />
          </motion.div>
        </div>

        <motion.div
          {...rise(0.38)}
          className="flex flex-col justify-between gap-6 border-t border-white/15 pt-5 text-xs text-white/75 sm:flex-row sm:items-end"
        >
          <ul className="flex flex-wrap gap-x-5 gap-y-2 uppercase tracking-[0.15em]">
            {disciplines.map((discipline) => (
              <li key={discipline}>{discipline}</li>
            ))}
          </ul>
          <div className="flex items-center justify-between gap-8 sm:justify-end">
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/tahadjm"
                aria-label="GitHub"
                className="transition hover:text-highlight"
              >
                <Github size={17} />
              </a>
              <a
                href="mailto:djemili.contact@gmail.com"
                aria-label="Email"
                className="transition hover:text-highlight"
              >
                <Mail size={17} />
              </a>
              <a
                href="tel:+213673303140"
                aria-label="Phone"
                className="transition hover:text-highlight"
              >
                <Phone size={17} />
              </a>
            </div>
            <a
              href="#services"
              aria-label="Scroll to services"
              className="hidden items-center gap-2 uppercase tracking-[0.16em] transition hover:text-highlight sm:inline-flex"
            >
              Scroll to explore
              <ArrowDown size={15} />
            </a>
          </div>
        </motion.div>
      </MaxWidthWrapper>
    </section>
  );
}
