import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useInView, useSpring } from "motion/react";
import { useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";
import { ProjectImage } from "@/components/shared/project-image";

const ease = [0.76, 0, 0.24, 1] as const;
const follow = { stiffness: 150, damping: 20, mass: 0.5 };
const followFast = { stiffness: 260, damping: 24, mass: 0.4 };

/** Large project names with a preview that follows the mouse. Touch screens get images instead. */
export function WorkList({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const near = useInView(ref, { once: true, margin: "400px" });
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const x = useSpring(0, follow);
  const y = useSpring(0, follow);
  const tagX = useSpring(0, followFast);
  const tagY = useSpring(0, followFast);

  function move(event: PointerEvent) {
    if (event.pointerType !== "mouse") return;
    for (const [value, next] of [
      [x, event.clientX],
      [y, event.clientY],
      [tagX, event.clientX],
      [tagY, event.clientY],
    ] as const) {
      if (open) value.set(next);
      else value.jump(next);
    }
    setOpen(true);
  }

  return (
    <>
      <ul
        ref={ref}
        onPointerMove={move}
        onPointerLeave={() => setOpen(false)}
        className="group/list lg:border-t"
      >
        {projects.map((project, index) => (
          <li key={project.slug} className="mb-14 last:mb-0 lg:mb-0 lg:border-b">
            <Link
              to="/projects/$slug"
              params={{ slug: project.slug }}
              onPointerEnter={() => setActive(index)}
              className="group block transition-opacity duration-300 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:py-11 lg:group-hover/list:opacity-35 lg:hover:!opacity-100"
            >
              <ProjectImage
                sizes="(min-width: 1024px) 1px, 90vw"
                src={project.images[0].src}
                alt=""
                className="mb-6 aspect-[16/11] w-full object-cover lg:hidden"
              />
              <h3 className="title-lg transition-transform duration-500 ease-premium lg:text-[clamp(2.75rem,5vw,5rem)] lg:group-hover:-translate-x-3">
                {project.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed lg:hidden xl:ml-auto xl:block xl:w-72 xl:shrink-0">
                {project.description}
              </p>
              <p className="mt-3 text-base text-muted-foreground transition-transform duration-500 ease-premium lg:mt-0 lg:w-64 lg:shrink-0 lg:group-hover:translate-x-3 lg:group-hover:text-ink">
                {project.category}
                <span className="block">{project.year}</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {near && open ? (
          <div key="preview" aria-hidden="true" className="hidden lg:contents">
            <motion.div
              style={{ x, y, translateX: "-50%", translateY: "-50%" }}
              className="pointer-events-none fixed left-0 top-0 z-30 h-[358px] w-[520px] overflow-hidden"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ duration: 0.4, ease }}
            >
              <motion.div
                className="h-full"
                initial={false}
                animate={{ y: `${active * -100}%` }}
                transition={{ duration: 0.55, ease }}
              >
                {projects.map((project) => (
                  <ProjectImage
                    key={project.slug}
                    sizes="520px"
                    src={project.images[0].src}
                    alt=""
                    style={{ background: project.color }}
                    className="h-full w-full object-cover"
                  />
                ))}
              </motion.div>
            </motion.div>
            <motion.span
              style={{ x: tagX, y: tagY, translateX: "-50%", translateY: "-50%" }}
              className={cn(
                "pointer-events-none fixed left-0 top-0 z-30 grid size-20 place-items-center rounded-full",
                "bg-marigold text-base text-ink",
              )}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ duration: 0.35, ease }}
            >
              View
            </motion.span>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
