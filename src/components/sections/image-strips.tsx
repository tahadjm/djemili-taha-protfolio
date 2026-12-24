import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { getProject } from "@/data/projects";
import { useMotionOk } from "@/hooks/use-motion-ok";
import { ProjectImage } from "@/components/shared/project-image";

const rows = [
  [
    ["rihla-pro", 2],
    ["repasgo", 0],
    ["cap-compare", 1],
    ["ubma-ceil", 0],
  ],
  [
    ["ecotil", 0],
    ["rihla-pro", 1],
    ["repasgo", 2],
    ["cap-compare", 0],
  ],
] as const;

/** Two rows of project images that slide against each other while scrolling. */
export function ImageStrips() {
  const ref = useRef<HTMLDivElement>(null);
  const motionOk = useMotionOk();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const range = motionOk ? 9 : 0;
  const left = useTransform(scrollYProgress, [0, 1], [`${range}vw`, `${-range}vw`]);
  const right = useTransform(scrollYProgress, [0, 1], [`${-range}vw`, `${range}vw`]);

  return (
    <div ref={ref} aria-hidden="true" className="space-y-[2.2vw] overflow-hidden">
      {rows.map((row, index) => (
        <motion.div
          key={index}
          style={{ x: index ? right : left }}
          className="relative -left-[30vw] flex w-[160vw] gap-[2.2vw] md:-left-[10vw] md:w-[120vw]"
        >
          {row.map(([slug, image]) => {
            const project = getProject(slug);
            const picture = project?.images[image];
            return picture ? (
              <ProjectImage
                key={slug}
                sizes="(min-width: 768px) 29vw, 40vw"
                src={picture.src}
                alt=""
                className="aspect-[16/11] min-w-0 flex-1 object-cover"
              />
            ) : null;
          })}
        </motion.div>
      ))}
    </div>
  );
}
