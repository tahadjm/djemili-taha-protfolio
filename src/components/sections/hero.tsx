import { ArrowDown, ArrowUpRight, Github, Mail, MapPin, Phone } from "lucide-react";
import { projects } from "@/data/projects";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { AvatarImage } from "@/components/shared/avatar-image";

const stats = [
  {
    value: "3+",
    mobileLabel: "Experience",
    desktopLabel: "Years building products",
  },
  {
    value: String(projects.length),
    mobileLabel: "Projects",
    desktopLabel: "Projects in this portfolio",
  },
  {
    value: "3",
    mobileLabel: "Disciplines",
    desktopLabel: "Web · Mobile · Backend",
  },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#0a1020] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(91,112,171,0.16),transparent_30%),radial-gradient(circle_at_12%_2%,rgba(255,228,74,0.06),transparent_22%)]" />

      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />

      <MaxWidthWrapper className="relative z-10 pb-10 pt-24 sm:pb-14 sm:pt-28 lg:pb-12 lg:pt-32">
        <div className="grid gap-10 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-8 xl:col-span-7">
            <div className="overflow-hidden rounded-[1.5rem] border border-white/12 bg-white/[0.035] lg:hidden">
              <div className="flex items-center gap-4 p-3.5">
                <AvatarImage
                  src="/images/profile.webp"
                  alt="Taha Djemili"
                  size="mobileHero"
                  shape="rounded"
                  frame="accent"
                  loading="eager"
                  fetchPriority="high"
                  wrapperClassName="h-24 w-20 sm:h-28 sm:w-24"
                  imageClassName="object-[50%_center] saturate-[0.9] contrast-[1.03]"
                  fallbackLabel="Profile"
                />

                <div className="min-w-0 flex-1">
                  <div className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/52 sm:text-[10px]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-highlight shadow-[0_0_0_4px_rgba(255,228,74,0.1)]" />
                    Available for remote projects
                  </div>

                  <p className="mt-2 truncate text-base font-semibold text-white">Taha Djemili</p>

                  <p className="mt-0.5 text-sm text-white/58">Software Engineer</p>

                  <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-white/42">
                    <MapPin size={12} />
                    Annaba, Algeria
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/10 bg-black/10 px-4 py-3">
                <div className="min-w-0">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-white/38">
                    Have a project in mind?
                  </p>
                  <p className="mt-0.5 truncate text-xs font-medium text-white/68">
                    Let&apos;s discuss your product
                  </p>
                </div>

                <a
                  href="#contact"
                  className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-highlight px-4 py-2.5 text-xs font-semibold text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Contact me
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/58">
                <span className="h-2 w-2 rounded-full bg-highlight shadow-[0_0_0_4px_rgba(255,228,74,0.1)]" />
                Available for remote projects
              </div>

              <p className="mt-5 text-base font-medium text-white/68">
                Djemili Taha Abdelwadoud · Software Engineer
              </p>
            </div>

            <h1 className="mt-7 max-w-4xl font-display text-[clamp(3.6rem,15vw,7.4rem)] leading-[0.84] tracking-[-0.015em] text-white sm:text-[clamp(4.8rem,10vw,7.4rem)]">
              WEB, MOBILE,
              <br />
              <span className="text-white/46">AND BACKEND.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-[15px] leading-7 text-white/70 sm:text-lg sm:leading-8">
              I design and ship customer apps, internal tools, and backend systems — from the first
              working release to production.
            </p>

            <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
              <a
                href="#work"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-highlight px-6 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                View selected work
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>

              <a
                href="/resume.pdf"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/18 bg-white/[0.035] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Download resume
                <ArrowDown size={16} />
              </a>
            </div>

            <dl className="mt-8 grid grid-cols-3 overflow-hidden rounded-[1.25rem] border border-white/12 bg-white/[0.025]">
              {stats.map((stat, index) => (
                <div
                  key={stat.desktopLabel}
                  className={`min-w-0 px-3 py-4 sm:px-5 sm:py-5 ${
                    index > 0 ? "border-l border-white/12" : ""
                  }`}
                >
                  <dd className="font-display text-3xl leading-none text-white sm:text-4xl">
                    {stat.value}
                  </dd>

                  <dt className="mt-2 text-[8px] font-semibold uppercase leading-3 tracking-[0.1em] text-white/40 sm:text-[10px] sm:leading-4 sm:tracking-[0.13em]">
                    <span className="sm:hidden">{stat.mobileLabel}</span>
                    <span className="hidden sm:inline">{stat.desktopLabel}</span>
                  </dt>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/12 pt-5">
              <div className="hidden items-center gap-2 text-xs font-medium text-white/42 sm:flex">
                <MapPin size={14} />
                Annaba, Algeria · Working remotely
              </div>

              <div className="flex items-center gap-2 text-white/55">
                <a
                  href="https://github.com/tahadjm"
                  aria-label="GitHub"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 transition hover:border-white/32 hover:bg-white/[0.04] hover:text-highlight"
                >
                  <Github size={17} />
                </a>

                <a
                  href="tel:+213673303140"
                  aria-label="Phone"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 transition hover:border-white/32 hover:bg-white/[0.04] hover:text-highlight"
                >
                  <Phone size={17} />
                </a>

                <a
                  href="mailto:djemili.contact@gmail.com"
                  aria-label="Email"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 transition hover:border-white/32 hover:bg-white/[0.04] hover:text-highlight"
                >
                  <Mail size={17} />
                </a>
              </div>

              <span className="text-right text-[9px] font-semibold uppercase leading-4 tracking-[0.13em] text-white/35 sm:hidden">
                Annaba
                <br />
                Remote
              </span>
            </div>
          </div>

          <div className="relative hidden lg:col-span-4 lg:flex lg:justify-end xl:col-span-5">
            <div className="w-fit">
              <AvatarImage
                src="/images/profile.webp"
                alt="Taha Djemili holding his BITHACK award"
                size="hero"
                shape="rounded"
                frame="accent"
                glow
                loading="eager"
                fetchPriority="high"
                imageClassName="object-[50%_center] saturate-[0.9] contrast-[1.03]"
                fallbackLabel="Profile photo unavailable"
                overlay={
                  <div
                    className="h-full w-full bg-[linear-gradient(180deg,transparent_58%,rgba(10,16,32,0.42)_100%)]"
                    aria-hidden="true"
                  />
                }
              />

              <div className="mt-5 flex items-start justify-between gap-8 border-t border-white/14 pt-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/38">
                    Recognition
                  </p>
                  <p className="mt-1 text-sm font-medium text-white/82">BITHACK 2026 · 3rd place</p>
                </div>

                <div className="text-right">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/38">
                    Based in
                  </p>
                  <p className="mt-1 text-sm font-medium text-white/82">Annaba, Algeria</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
