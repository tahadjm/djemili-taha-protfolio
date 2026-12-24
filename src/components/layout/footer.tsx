import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { PillLink, RoundLink } from "@/components/shared/round-link";
import { email, phone, resumeUrl, socials } from "@/data/socials";

const clock = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Algiers",
});

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = setInterval(tick, 10_000);
    return () => clearInterval(timer);
  }, []);
  return <span className="tabular-nums">{time ? `${time} in Annaba` : "Annaba, Algeria"}</span>;
}

/** Dark closing block. The paper edge above it flattens as it scrolls into view. */
export function Footer({ children }: { children?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const curve = useTransform(scrollYProgress, [0, 1], ["9vw", "0vw"]);
  const button = useTransform(scrollYProgress, [0, 1], ["35%", "0%"]);

  return (
    <footer ref={ref} className="on-ink relative overflow-hidden">
      <motion.div
        aria-hidden="true"
        style={{ height: curve }}
        className="absolute -inset-x-[10%] top-0 rounded-b-[50%] bg-paper"
      />
      <div className="wrap pt-40 sm:pt-52">
        {children ?? (
          <>
            <h2 className="title-xl">
              <img
                src="/images/avatar.webp"
                alt=""
                width={240}
                height={240}
                loading="lazy"
                className="mr-[0.2em] inline-block size-[0.95em] rounded-full align-[-0.1em]"
              />
              Let’s build
              <br />
              something together
            </h2>
            <div className="relative mt-28 border-t sm:mt-24">
              <motion.div
                style={{ x: button }}
                className="absolute right-0 top-0 -translate-y-1/2 sm:right-[8%]"
              >
                <RoundLink to="/contact" className="[--fill-text:var(--ink)] [--fill:var(--paper)]">
                  Get in touch
                </RoundLink>
              </motion.div>
            </div>
            <div className="mt-28 flex flex-wrap gap-3 [--fill-text:var(--ink)] [--fill:var(--marigold)] sm:mt-14">
              <PillLink to={`mailto:${email}`}>{email}</PillLink>
              <PillLink to={phone.href}>{phone.label}</PillLink>
            </div>
          </>
        )}
      </div>
      <div className="mt-24 flex flex-col gap-4 px-5 pb-6 text-sm sm:px-10 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-muted-foreground">
          <span>© {new Date().getFullYear()} Taha Djemili</span>
          <LocalTime />
        </div>
        <div className="flex flex-wrap gap-x-7">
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
          <a href={resumeUrl} className="inline-flex min-h-11 items-center">
            <span className="link">Download CV</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
