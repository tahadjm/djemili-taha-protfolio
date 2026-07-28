import { Link } from "@tanstack/react-router";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Work", hash: "#work" },
  { label: "Services", hash: "#services" },
  { label: "Experience", hash: "#experience" },
  { label: "About", hash: "#about" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setCompact(v > 40));

  return (
    <motion.header
      initial={false}
      animate={{ paddingTop: compact ? 12 : 24, paddingBottom: compact ? 12 : 24 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors",
        compact ? "backdrop-blur-md bg-brand/85 border-b border-white/10" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 sm:px-10">
        <Link to="/" className="group flex items-center gap-2 text-white">
          <span className="grid h-8 w-8 place-items-center bg-highlight text-ink font-display text-lg">A</span>
          <span className="hidden font-display text-lg tracking-wide sm:block">AURELIUS.DEV</span>
        </Link>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-white/85">
            {nav.map((n) => (
              <li key={n.label}>
                <a href={n.hash} className="relative py-1 transition hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 bg-highlight px-5 py-2.5 text-sm font-semibold text-ink transition hover:brightness-95"
          >
            Start a project
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((s) => !s)}
            className="grid h-10 w-10 place-items-center border border-white/20 text-white md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden mx-auto mt-3 max-w-[1400px] px-6 sm:px-10">
          <ul className="flex flex-col gap-4 border-t border-white/10 pt-4 text-white/85">
            {nav.map((n) => (
              <li key={n.label}>
                <a href={n.hash} onClick={() => setOpen(false)}>{n.label}</a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex bg-highlight px-4 py-2 text-sm font-semibold text-ink"
              >
                Start a project
              </a>
            </li>
          </ul>
        </div>
      )}
    </motion.header>
  );
}