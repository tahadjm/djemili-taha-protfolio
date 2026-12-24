import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { useMotionOk } from "@/hooks/use-motion-ok";

/** Endless line of text that changes direction with the scroll. */
export function NameMarquee({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const motionOk = useMotionOk();
  const inView = useInView(ref);
  const { scrollY } = useScroll();
  const progress = useMotionValue(0);
  const direction = useRef(-1);
  const speed = useRef(-1);
  const x = useTransform(progress, (value) => `${value}%`);

  useAnimationFrame((_, delta) => {
    if (!motionOk || !inView) return;
    const velocity = scrollY.getVelocity();
    if (Math.abs(velocity) > 40) direction.current = velocity > 0 ? 1 : -1;
    // Ease into the new direction instead of snapping.
    speed.current += (direction.current - speed.current) * Math.min(delta / 220, 1);
    const boost = 1 + Math.min(Math.abs(velocity) / 900, 2);
    const next = progress.get() + speed.current * boost * Math.min(delta, 50) * 0.0011;
    // The track holds four copies, so one copy is 25% of its width.
    progress.set(((next % 25) - 25) % 25);
  });

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden whitespace-nowrap select-none">
      <motion.div style={{ x }} className="flex w-max pb-[0.2em] will-change-transform">
        {[0, 1, 2, 3].map((copy) => (
          <span key={copy} className="shrink-0 pr-[0.25em]">
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
