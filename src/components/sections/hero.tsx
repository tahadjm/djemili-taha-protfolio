import { ArrowDownRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { NameMarquee } from "@/components/motion/name-marquee";
import { useMotionOk } from "@/hooks/use-motion-ok";

/** A turning globe: each meridian sweeps across the front, a quarter turn behind the last. */
function Globe() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="size-8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <g transform="rotate(-14 16 16)">
        <circle cx="16" cy="16" r="13" />
        <path d="M3 16h26M5.2 9h21.6M5.2 23h21.6" />
        {[0, 1, 2, 3].map((index) => (
          <path
            key={index}
            d="M16 3a13 13 0 0 1 0 26"
            vectorEffect="non-scaling-stroke"
            className="meridian"
            style={{ animationDelay: `${index * -1.5 - 0.75}s` }}
          />
        ))}
      </g>
    </svg>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const motionOk = useMotionOk();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", motionOk ? "22%" : "0%"]);

  return (
    <section ref={ref} className="relative h-svh min-h-[600px] overflow-hidden bg-brand text-ink">
      <motion.div style={{ y: drift }} className="hero-rise absolute inset-0">
        <img
          src="/images/taha-djemili-cutout.webp"
          srcSet="/images/taha-djemili-cutout-640.webp 640w, /images/taha-djemili-cutout.webp 1120w"
          sizes="(min-width: 640px) 58vh, 42vh"
          alt="Taha Djemili smiling with his arms crossed"
          width={1120}
          height={1660}
          fetchPriority="high"
          className="absolute -bottom-px left-1/2 h-[62%] w-auto max-w-none -translate-x-1/2 sm:h-[86%]"
        />
        <div className="absolute inset-x-0 bottom-[3%] text-[clamp(7rem,17.5vw,20rem)] leading-none tracking-[-0.055em]">
          <NameMarquee text="Taha Djemili —" />
        </div>
      </motion.div>

      <p className="absolute left-0 top-[27%] hidden items-center gap-6 rounded-r-full bg-ink py-3 pl-10 pr-3 text-base leading-tight text-paper lg:flex">
        <span>
          Based in
          <br />
          Annaba, Algeria
        </span>
        <span className="grid size-14 place-items-center rounded-full bg-brand text-ink">
          <Globe />
        </span>
      </p>

      <h1 className="absolute left-5 top-24 text-[1.65rem] leading-[1.2] tracking-[-0.02em] sm:left-auto sm:right-10 sm:top-[22%] sm:text-[clamp(1.4rem,2.3vw,2.2rem)] lg:right-[6%]">
        <ArrowDownRight
          className="mb-8 hidden sm:block"
          strokeWidth={1.3}
          size={34}
          aria-hidden="true"
        />
        <span className="sr-only">Taha Djemili, </span>
        Full-stack
        <br />
        &amp; mobile engineer
      </h1>
    </section>
  );
}
