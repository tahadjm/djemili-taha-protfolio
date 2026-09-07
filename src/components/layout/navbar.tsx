import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { AvatarImage } from "@/components/shared/avatar-image";

const navigation = [
  { label: "Work", hash: "#work" },
  { label: "About", hash: "#about" },
  { label: "Contact", hash: "#contact" },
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

    const updateActiveSection = () => {
      const current = [...sections]
        .reverse()
        .find((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.3);
      setActiveHash(current ? `#${current.id}` : "");
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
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
          ? "border-border bg-background/95 backdrop-blur-xl"
          : "border-border bg-background/95 backdrop-blur-md",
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
          className="group flex min-w-0 flex-1 items-center gap-3 text-foreground sm:flex-none"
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

            <span className="hidden text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:block">
              Software Engineer
            </span>
          </span>
        </Link>

        <nav className="hidden md:block" aria-label="Primary navigation">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const active =
                activeHash === item.hash ||
                (item.hash === "#work" &&
                  (pathname === "/work" || pathname.startsWith("/projects/")));

              return (
                <li key={item.hash}>
                  <a
                    href={hrefFor(item.hash)}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "relative block px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight",
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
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
            className="inline-flex h-11 items-center gap-1.5 rounded-full bg-highlight px-3.5 text-xs font-semibold text-ink transition hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:hidden"
          >
            <Mail size={14} />
            Contact
          </a>

          <a
            href={hrefFor("#contact")}
            className="hidden min-h-11 items-center gap-2 rounded-full bg-highlight px-4 py-2.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:inline-flex"
          >
            Let’s talk
            <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-full border border-border text-foreground transition hover:border-border hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight md:hidden"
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
            className="overflow-hidden border-t border-border bg-background/98 md:hidden"
          >
            <MaxWidthWrapper className="py-5">
              <nav aria-label="Mobile navigation">
                <ul>
                  {navigation.map((item) => {
                    const active =
                      activeHash === item.hash ||
                      (item.hash === "#work" &&
                        (pathname === "/work" || pathname.startsWith("/projects/")));

                    return (
                      <li key={item.hash} className="border-b border-border">
                        <a
                          href={hrefFor(item.hash)}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "location" : undefined}
                          className={cn(
                            "flex items-center justify-between py-4 text-lg font-semibold transition",
                            active
                              ? "text-highlight"
                              : "text-muted-foreground hover:text-foreground",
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

                <div className="mt-5 rounded-2xl border border-border bg-white/[0.035] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Have a project in mind?
                  </p>

                  <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                    Tell me what you are building and where you need help.
                  </p>

                  <a
                    href={hrefFor("#contact")}
                    onClick={() => setOpen(false)}
                    className="mt-4 flex items-center justify-center gap-2 rounded-full bg-highlight px-5 py-3 text-sm font-semibold text-ink"
                  >
                    Let’s talk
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
