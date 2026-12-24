import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { email, resumeUrl, socials } from "@/data/socials";

const links = [
  { to: "/", label: "Home" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > window.innerHeight * 0.4);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => menu.current?.close(), [pathname]);

  const openMenu = () => menu.current?.showModal();
  const closeMenu = () => menu.current?.close();

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-4 text-base sm:px-10 sm:py-6">
        <Magnetic>
          <Link to="/" className="inline-flex min-h-11 items-center">
            <span className="link">Taha Djemili</span>
          </Link>
        </Magnetic>
        <nav aria-label="Main" className="hidden gap-9 sm:flex">
          {links.slice(1).map((link) => (
            <Magnetic key={link.to}>
              <Link to={link.to} className="group inline-flex min-h-11 items-center">
                <span className="link" aria-current={pathname === link.to ? "page" : undefined}>
                  {link.label}
                </span>
              </Link>
            </Magnetic>
          ))}
        </nav>
        <button
          type="button"
          onClick={openMenu}
          className="-mr-2 inline-flex min-h-11 items-center gap-2 px-2 sm:hidden"
        >
          <span className="size-1.5 rounded-full bg-current" /> Menu
        </button>
      </header>

      <AnimatePresence>
        {scrolled ? (
          <motion.div
            className="fixed right-4 top-4 z-40 sm:right-8 sm:top-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Magnetic>
              <button
                type="button"
                onClick={openMenu}
                aria-label="Open menu"
                className="fill grid size-14 place-items-center rounded-full bg-ink text-paper ring-1 ring-white/20 [--fill-text:var(--ink)] [--fill:var(--marigold)] sm:size-18"
              >
                <Menu size={22} strokeWidth={1.5} />
              </button>
            </Magnetic>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Clicks on the backdrop land on the dialog itself. */}
      <dialog
        ref={menu}
        aria-label="Menu"
        data-lenis-prevent
        onClick={(event) => event.target === event.currentTarget && closeMenu()}
        className="menu on-ink fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-lg p-0"
      >
        <div className="flex min-h-full flex-col justify-between gap-12 px-8 py-8 sm:px-16 sm:py-14">
          <div>
            <div className="flex items-center justify-between border-b pb-6">
              <span className="label">Menu</span>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="fill grid size-14 place-items-center rounded-full bg-marigold text-ink [--fill-text:var(--ink)] [--fill:var(--paper)]"
              >
                <X size={22} strokeWidth={1.5} />
              </button>
            </div>
            <nav aria-label="Menu" className="mt-8">
              <ul>
                {links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      onClick={closeMenu}
                      aria-current={pathname === link.to ? "page" : undefined}
                      className="group flex items-center gap-4 py-2 text-5xl tracking-[-0.04em] sm:text-6xl"
                    >
                      <span className="transition-transform duration-500 ease-premium group-hover:translate-x-3">
                        {link.label}
                      </span>
                      {pathname === link.to ? (
                        <span className="size-2.5 rounded-full bg-marigold" />
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="flex flex-wrap gap-x-7 gap-y-1">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="me noopener"
                className="inline-flex min-h-11 items-center"
              >
                <span className="link">{social.label}</span>
              </a>
            ))}
            <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center">
              <span className="link">Email</span>
            </a>
            <a href={resumeUrl} className="inline-flex min-h-11 items-center">
              <span className="link">CV</span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
