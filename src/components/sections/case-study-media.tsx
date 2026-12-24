import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Laptop, Phone } from "@/components/shared/devices";
import { ProjectImage } from "@/components/shared/project-image";
import { RoundLink } from "@/components/shared/round-link";
import { useMotionOk } from "@/hooks/use-motion-ok";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/**
 * The project on a laptop. With a full-page capture, the band is taller than the
 * window and the site inside the laptop scrolls while the laptop stays in place.
 */
export function LaptopShowcase({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const motionOk = useMotionOk();
  const { page, images, links, color } = project;
  // Large screens pin the laptop. On small ones the page moves as the band passes by.
  const pinned = useScroll({ target: ref, offset: ["start start", "end end"] }).scrollYProgress;
  const passing = useScroll({ target: ref, offset: ["start 0.4", "end 0.1"] }).scrollYProgress;
  // The screen is 16:10, so it shows this share of the page at once.
  const visible = page ? (page.width * 0.625) / page.height : 1;
  const y = useTransform(() => {
    const [whenPinned, whenPassing] = [pinned.get(), passing.get()];
    const isPinned =
      (ref.current?.offsetHeight ?? 0) >
      (typeof window === "undefined" ? 0 : window.innerHeight * 1.5);
    return `${(visible - 1) * 100 * (isPinned ? whenPinned : whenPassing)}%`;
  });
  const link = links[0];

  if (!page) {
    return (
      <div className="wrap">
        <ProjectImage
          sizes="(min-width: 1440px) 1280px, 92vw"
          src={images[0].src}
          alt={images[0].alt}
          loading="eager"
          fetchPriority="high"
          style={{ background: color }}
          className="aspect-[16/11] w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div ref={ref} style={{ background: color }} className="motion-safe:lg:h-[290vh]">
      <div className="flex flex-col items-center justify-center py-16 sm:py-24 lg:min-h-screen lg:py-0 motion-safe:lg:sticky motion-safe:lg:top-0">
        <div className="relative w-[94vw] lg:w-[min(86vw,calc((100vh-9rem)*1.72))]">
          <Laptop>
            <motion.img
              src={page.src}
              srcSet={`${page.src.replace(/\.webp$/, "-800.webp")} 800w, ${page.src} 1600w`}
              sizes="(min-width: 1024px) 72vw, 80vw"
              width={page.width}
              height={page.height}
              alt={images[0].alt}
              fetchPriority="high"
              style={{ y: motionOk ? y : 0 }}
              className="block h-auto w-full"
            />
          </Laptop>
          {link ? (
            <div className="absolute -top-8 right-0 z-10 max-lg:hidden">
              <RoundLink to={link.href}>{link.label}</RoundLink>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** Three phones on the project colour. The outer two drift against the middle one. */
export function PhoneShowcase({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const motionOk = useMotionOk();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const outer = useTransform(scrollYProgress, [0, 1], ["14%", "-6%"]);
  const middle = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  if (!project.phones) return null;
  return (
    <div ref={ref} style={{ background: project.color }} className="overflow-hidden">
      <div className="wrap flex justify-center gap-[4vw] py-20 sm:py-28 lg:gap-20 lg:py-36">
        {project.phones.map((phone, index) => (
          <motion.div
            key={phone.src}
            style={{ y: motionOk ? (index === 1 ? middle : outer) : 0 }}
            className={cn("w-[25vw] max-w-[320px] shrink-0", index === 1 && "max-sm:w-[31vw]")}
          >
            <Phone src={phone.src} alt={phone.alt} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
