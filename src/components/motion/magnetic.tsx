import { motion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { useMotionOk } from "@/hooks/use-motion-ok";

const spring = { stiffness: 170, damping: 14, mass: 0.25 };

/** Pulls its child gently towards the mouse. */
export function Magnetic({
  children,
  strength = 0.3,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const motionOk = useMotionOk();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (!motionOk || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * strength);
    y.set((event.clientY - box.top - box.height / 2) * strength);
  }

  return (
    <motion.div
      style={{ x, y }}
      className={className}
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
