import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, Download } from "lucide-react";
import { location, resumeUrl, socials } from "@/data/socials";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";

const navigation = [
  { label: "Services", hash: "#services", number: "01" },
  { label: "Selected work", hash: "#work", number: "02" },
  { label: "Experience", hash: "#experience", number: "03" },
  { label: "Tech stack", hash: "#stack", number: "04" },
  { label: "About", hash: "#about", number: "05" },
] as const;

export function Footer() {
  const pathname = useLocation({ select: (currentLocation) => currentLocation.pathname });
  const hrefFor = (hash: string) => (pathname === "/" ? hash : `/${hash}`);
  const topHref = pathname === "/" ? "#top" : "/";

  return (
    <footer className="relative isolate overflow-hidden bg-ink text-white">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-35" />
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" />

      <MaxWidthWrapper className="relative py-14 sm:py-20">
        <div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/65">
              <span className="h-px w-8 bg-highlight" />
              Have a project in mind?
            </div>
            <h2 className="mt-6 max-w-2xl font-display text-5xl leading-[0.87] sm:text-7xl">
              Let&apos;s make
              <br />
              something <span className="text-highlight">useful.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-sm text-base leading-relaxed text-white/75">
              I partner with teams that care about thoughtful products, reliable delivery, and the
              details that make software feel right.
            </p>
            <a
              href="mailto:djemili.contact@gmail.com"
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
              className="inline-flex items-center gap-2 text-white"
              aria-label="Taha Djemili home"
            >
              <span className="grid h-8 w-8 place-items-center bg-highlight font-display text-lg font-bold text-ink">
                TD
              </span>
              <span className="font-display text-xl tracking-wide">TAHA DJEMILI</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
              Independent full-stack engineering for web, mobile, and backend products.
            </p>
            <div className="mt-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
              <span className="h-2 w-2 rounded-full bg-highlight" />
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
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 text-sm text-white/80 transition hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 opacity-40 transition group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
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
              Resume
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
