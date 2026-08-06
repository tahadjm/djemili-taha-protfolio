import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { AvatarImage } from "@/components/shared/avatar-image";

const navigation = [
  { label: "Services", hash: "#services" },
  { label: "Work", hash: "#work" },
  { label: "Experience", hash: "#experience" },
  { label: "Stack", hash: "#stack" },
  { label: "About", hash: "#about" },
] as const;

export function Navbar() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const updateCompact = () => setCompact(window.scrollY > 24);

    updateCompact();
    window.addEventListener("scroll", updateCompact, { passive: true });

    return () => window.removeEventListener("scroll", updateCompact);
  }, []);

  useEffect(() => {
    setOpen(false);

    if (pathname !== "/") {
      setActiveHash("");
      return;
    }

    const sections = navigation
      .map(({ hash }) => document.querySelector<HTMLElement>(hash))
      .filter((section): section is HTMLElement => Boolean(section));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target instanceof HTMLElement) {
          setActiveHash(`#${visibleEntry.target.id}`);
        }
      },
      {
        rootMargin: "-22% 0px -62% 0px",
        threshold: [0, 0.05, 0.15],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const hrefFor = (hash: string) => (pathname === "/" ? hash : `/${hash}`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition duration-300",
        compact
          ? "border-white/10 bg-[#0a1020]/92 backdrop-blur-xl"
          : "border-transparent bg-[#0a1020]/72 backdrop-blur-md",
      )}
    >
      <MaxWidthWrapper
        className={cn(
          "flex items-center justify-between gap-3 transition-[height] duration-300 sm:gap-5",
          compact ? "h-16" : "h-20",
        )}
      >
        <Link
          to="/"
          className="group flex min-w-0 flex-1 items-center gap-3 text-white sm:flex-none"
          aria-label="Taha Djemili home"
        >
          <AvatarImage
            src="/images/profile.webp"
            alt=""
            size="nav"
            shape="circle"
            frame="plain"
            loading="eager"
            imageClassName="object-[50%_center]"
            fallbackLabel="TD"
          />

          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-[-0.01em]">
              Taha Djemili
            </span>

            <span className="hidden text-[10px] font-medium uppercase tracking-[0.16em] text-white/42 sm:block">
              Software Engineer
            </span>
          </span>
        </Link>

        <nav className="hidden lg:block" aria-label="Primary navigation">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const active = activeHash === item.hash;

              return (
                <li key={item.hash}>
                  <a
                    href={hrefFor(item.hash)}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "relative block px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight",
                      active ? "text-white" : "text-white/56 hover:text-white",
                    )}
                  >
                    {item.label}

                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 -bottom-px h-px bg-highlight transition-transform duration-300",
                        active ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={hrefFor("#contact")}
            aria-label="Contact Taha"
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-highlight px-3.5 text-xs font-semibold text-ink transition hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:hidden"
          >
            <Mail size={14} />
            Contact
          </a>

          <a
            href={hrefFor("#contact")}
            className="hidden items-center gap-2 rounded-full bg-highlight px-4 py-2.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:inline-flex"
          >
            Start a project
            <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/18 text-white transition hover:border-white/35 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </MaxWidthWrapper>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{
              duration: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden border-t border-white/10 bg-[#0a1020]/98 lg:hidden"
          >
            <MaxWidthWrapper className="py-5">
              <nav aria-label="Mobile navigation">
                <ul>
                  {navigation.map((item) => {
                    const active = activeHash === item.hash;

                    return (
                      <li key={item.hash} className="border-b border-white/8">
                        <a
                          href={hrefFor(item.hash)}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "location" : undefined}
                          className={cn(
                            "flex items-center justify-between py-4 text-lg font-semibold transition",
                            active ? "text-highlight" : "text-white/76 hover:text-white",
                          )}
                        >
                          <span>{item.label}</span>

                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              active ? "bg-highlight" : "bg-white/18",
                            )}
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/42">
                    Have a project in mind?
                  </p>

                  <p className="mt-1.5 text-sm leading-6 text-white/68">
                    Tell me what you are building and where you need help.
                  </p>

                  <a
                    href={hrefFor("#contact")}
                    onClick={() => setOpen(false)}
                    className="mt-4 flex items-center justify-center gap-2 rounded-full bg-highlight px-5 py-3 text-sm font-semibold text-ink"
                  >
                    Start a project
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </nav>
            </MaxWidthWrapper>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
