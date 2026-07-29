import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";

const navigation = [
  { label: "Services", hash: "#services", number: "01" },
  { label: "Work", hash: "#work", number: "02" },
  { label: "Experience", hash: "#experience", number: "03" },
  { label: "Stack", hash: "#stack", number: "04" },
  { label: "About", hash: "#about", number: "05" },
] as const;

export function Navbar() {
  const { scrollY } = useScroll();
  const pathname = useLocation({ select: (location) => location.pathname });
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  useMotionValueEvent(scrollY, "change", (value) => setCompact(value > 36));

  useEffect(() => {
    if (pathname !== "/") {
      setActiveHash("");
      return;
    }

    const sections = navigation
      .map(({ hash }) => document.querySelector<HTMLElement>(hash))
      .filter((section): section is HTMLElement => Boolean(section));
    if (sections.length === 0) return;

    // Driven directly off scroll position (not IntersectionObserver's threshold
    // callbacks) so the active pill tracks the scroll frame-for-frame instead of lagging.
    const triggerLine = window.innerHeight * 0.35;
    const updateActive = () => {
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= triggerLine) current = section;
      }
      setActiveHash(`#${current.id}`);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const hrefFor = (hash: string) => (pathname === "/" ? hash : `/${hash}`);

  return (
    <motion.header
      initial={false}
      animate={{ paddingTop: compact ? 10 : 20, paddingBottom: compact ? 10 : 20 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors",
        compact ? "border-b border-white/10 bg-[#0c1325]/90 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <MaxWidthWrapper className="flex items-center justify-between gap-4">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-2 text-white"
          aria-label="Home"
        >
          <span className="grid h-8 w-8 place-items-center bg-highlight font-display text-lg text-ink transition-transform duration-300 group-hover:-rotate-6">
            A
          </span>
          <span className="hidden font-display text-lg tracking-wide sm:block">AURELIUS.DEV</span>
        </Link>

        <nav className="hidden lg:block" aria-label="Primary navigation">
          <ul className="flex items-center rounded-full border border-white/15 bg-white/[0.06] p-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/70 backdrop-blur-md">
            {navigation.map((item) => {
              const active = activeHash === item.hash;

              return (
                <li key={item.hash} className="relative">
                  <a
                    href={hrefFor(item.hash)}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "relative z-10 flex items-center gap-2 rounded-full px-3.5 py-2 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight",
                      active && "text-ink",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="active-navigation"
                        className="absolute inset-0 -z-10 rounded-full bg-highlight"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    ) : null}
                    <span className={cn("text-[9px]", active ? "text-ink/65" : "text-white/40")}>
                      {item.number}
                    </span>
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href={hrefFor("#contact")}
            className="hidden items-center gap-2 bg-highlight px-4 py-2.5 text-sm font-semibold text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:inline-flex"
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
            className="grid h-10 w-10 place-items-center border border-white/25 text-white transition hover:border-highlight hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </MaxWidthWrapper>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full border-y border-white/10 bg-[#0c1325]/95 py-5 backdrop-blur-xl lg:hidden"
          >
            <MaxWidthWrapper>
              <nav aria-label="Mobile navigation">
                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {navigation.map((item) => {
                    const active = activeHash === item.hash;

                    return (
                      <li key={item.hash}>
                        <a
                          href={hrefFor(item.hash)}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "location" : undefined}
                          className={cn(
                            "group flex items-center justify-between py-4 font-display text-3xl leading-none transition",
                            active ? "text-highlight" : "text-white hover:text-highlight",
                          )}
                        >
                          <span>{item.label}</span>
                          <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-white/45 group-hover:text-highlight">
                            {item.number}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
                <a
                  href={hrefFor("#contact")}
                  onClick={() => setOpen(false)}
                  className="mt-5 inline-flex items-center gap-2 bg-highlight px-5 py-3 text-sm font-semibold text-ink"
                >
                  Start a project
                  <ArrowUpRight size={16} />
                </a>
              </nav>
            </MaxWidthWrapper>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
