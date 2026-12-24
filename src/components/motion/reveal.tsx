import { motion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Slides a block up as it enters the screen. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Raises a sentence word by word. Screen readers get the plain sentence. */
export function RevealWords({ text }: { text: string }) {
  return (
    <motion.span
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: 0.018 }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, index) => (
          <span key={index}>
            <span className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-top">
              <motion.span
                className="inline-block"
                variants={{ hidden: { y: "115%" }, shown: { y: "0%" } }}
                transition={{ duration: 0.75, ease }}
              >
                {word}
              </motion.span>
            </span>{" "}
          </span>
        ))}
      </span>
    </motion.span>
  );
}
