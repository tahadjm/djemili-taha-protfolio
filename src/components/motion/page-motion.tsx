import { useRouter } from "@tanstack/react-router";
import Lenis from "lenis";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { getProject } from "@/data/projects";
import { useMotionOk } from "@/hooks/use-motion-ok";

const curtain = [0.76, 0, 0.24, 1] as const;
const COVER_MS = 650;

function labelFor(pathname: string) {
  if (pathname === "/") return "Home";
  const slug = pathname.match(/^\/projects\/([^/]+)/)?.[1];
  if (slug) return getProject(slug)?.title ?? "Project";
  const name = pathname.split("/")[1] ?? "";
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/** Smooth scrolling, plus the curtain that covers the page between routes. */
export function PageMotion({ children }: { children: ReactNode }) {
  const router = useRouter();
  const motionOk = useMotionOk();
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!motionOk) return;

    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.11 });
    let busy = false;
    let disposed = false;

    async function travel(url: URL) {
      busy = true;
      lenis.stop();
      setLabel(labelFor(url.pathname));
      await new Promise((resolve) => setTimeout(resolve, COVER_MS));
      if (disposed) return;

      // Never leave the curtain down if a page is slow to load.
      const arrived = new Promise<void>((resolve) => {
        const finish = () => {
          stop();
          resolve();
        };
        const stop = router.subscribe("onRendered", finish);
        setTimeout(finish, 2500);
      });
      router.history.push(url.pathname + url.search + url.hash);
      await arrived;
      if (disposed) return;

      lenis.start();
      const target = url.hash ? document.getElementById(url.hash.slice(1)) : null;
      lenis.scrollTo(target ?? 0, { immediate: true, force: true });
      document.getElementById("main-content")?.focus({ preventScroll: true });
      setLabel(null);
      busy = false;
    }

    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      if (link.target || link.hasAttribute("download")) return;
      const url = new URL(link.href);
      const isPage = url.origin === location.origin && !/\.\w+$/.test(url.pathname);
      if (!isPage || url.pathname === location.pathname) return;
      event.preventDefault();
      event.stopPropagation();
      if (!busy) void travel(url);
    }

    document.addEventListener("click", onClick, true);
    return () => {
      disposed = true;
      document.removeEventListener("click", onClick, true);
      lenis.destroy();
      setLabel(null);
    };
  }, [motionOk, router]);

  return (
    <>
      {children}
      <AnimatePresence>
        {label ? (
          <motion.div
            key="curtain"
            aria-hidden="true"
            className="fixed inset-x-0 -inset-y-[12vh] z-[90] grid place-items-center bg-ink text-paper"
            initial={{ y: "115%", borderRadius: "50% 50% 0 0 / 12vh 12vh 0 0" }}
            animate={{ y: "0%", borderRadius: "0% 0% 0 0 / 0vh 0vh 0 0" }}
            exit={{ y: "-115%" }}
            transition={{ duration: COVER_MS / 1000, ease: curtain }}
          >
            <motion.span
              className="title-lg flex items-center gap-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              <span className="size-3 rounded-full bg-marigold" />
              {label}
            </motion.span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
