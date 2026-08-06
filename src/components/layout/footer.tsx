import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { location, resumeUrl, socials } from "@/data/socials";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { AvatarImage } from "@/components/shared/avatar-image";

const navigation = [
  { label: "Services", hash: "#services", number: "01" },
  { label: "Selected work", hash: "#work", number: "02" },
  { label: "Experience", hash: "#experience", number: "03" },
  { label: "Tech stack", hash: "#stack", number: "04" },
  { label: "About", hash: "#about", number: "05" },
] as const;

export function Footer() {
  const pathname = useLocation({
    select: (currentLocation) => currentLocation.pathname,
  });

  const hrefFor = (hash: string) => (pathname === "/" ? hash : `/${hash}`);
  const topHref = pathname === "/" ? "#top" : "/";

  return (
    <footer className="relative overflow-hidden bg-[#0a1020] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />

      <MaxWidthWrapper className="relative py-14 sm:py-20">
        <div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/65">
              <span className="h-px w-8 bg-highlight" />
              Have a project in mind?
            </div>

            <h2 className="mt-6 max-w-2xl font-display text-5xl leading-[0.87] sm:text-7xl">
              Let&apos;s build
              <br />
              something <span className="text-highlight">useful.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-sm text-base leading-relaxed text-white/75">
              I work with businesses and teams to build dependable web, mobile, and backend products
              from the first release through production.
            </p>

            <a
              href={hrefFor("#contact")}
              className="group mt-7 inline-flex items-center gap-2 border-b border-highlight pb-2 text-lg font-medium text-white transition hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
            >
              Start a conversation
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-3 text-white"
              aria-label="Djemili Taha Abdelwadoud home"
            >
              <AvatarImage
                src="/images/profile.webp"
                alt="Djemili Taha Abdelwadoud"
                size="md"
                shape="circle"
                frame="plain"
                loading="lazy"
                imageClassName="object-[50%_center] saturate-[0.9] contrast-[1.03]"
                fallbackLabel="TD"
              />

              <span className="min-w-0">
                <span className="block font-display text-xl leading-tight tracking-wide">
                  Djemili Taha
                </span>

                <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.16em] text-white/45">
                  Abdelwadoud · Software Engineer
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
              Web applications, mobile products, and backend systems built for real business needs.
            </p>

            <div className="mt-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
              <span className="h-2 w-2 rounded-full bg-highlight shadow-[0_0_0_4px_rgba(255,228,74,0.08)]" />
              Available for new projects
            </div>
          </div>

          <div className="lg:col-span-3 lg:col-start-6">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
              Explore
            </h3>

            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.hash}>
                  <a
                    href={hrefFor(item.hash)}
                    className="group flex items-center justify-between text-sm text-white/80 transition hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
                  >
                    <span>{item.label}</span>

                    <span className="text-[10px] font-semibold tracking-[0.18em] text-white/35 transition group-hover:text-highlight">
                      {item.number}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
              Connect
            </h3>

            <ul className="mt-5 space-y-3">
              {socials.map((social) => {
                const external = social.href.startsWith("http");

                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 text-sm text-white/80 transition hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
                    >
                      <span>{social.label}</span>

                      <ArrowUpRight
                        size={14}
                        className="shrink-0 opacity-40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
              Based in
            </h3>

            <p className="mt-5 text-sm leading-relaxed text-white/80">{location}</p>

            <a
              href={resumeUrl}
              className="mt-5 inline-flex items-center gap-2 text-sm text-white/80 transition hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
            >
              Download resume
              <Download size={14} />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/15 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Djemili Taha Abdelwadoud. All rights reserved.</span>

          <a
            href={topHref}
            className="group inline-flex items-center gap-2 self-start font-semibold uppercase tracking-[0.16em] text-white/70 transition hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight sm:self-auto"
          >
            Back to top
            <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </MaxWidthWrapper>
    </footer>
  );
}
