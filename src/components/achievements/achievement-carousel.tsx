import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import type { Achievement } from "@/data/achievements";
import { MediaImage } from "@/components/shared/media-image";
import { cn } from "@/lib/utils";

type AchievementCarouselProps = {
  items: Achievement[];
  autoPlayMs?: number;
};

export function AchievementCarousel({ items, autoPlayMs = 7000 }: AchievementCarouselProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const hasMultiple = items.length > 1;

  useEffect(() => {
    if (!hasMultiple || reduceMotion || paused) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, autoPlayMs);

    return () => window.clearInterval(interval);
  }, [autoPlayMs, hasMultiple, items.length, paused, reduceMotion]);

  if (items.length === 0) return null;

  const achievement = items[activeIndex];

  const goPrevious = () => {
    setActiveIndex((current) => (current - 1 + items.length) % items.length);
  };

  const goNext = () => {
    setActiveIndex((current) => (current + 1) % items.length);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Achievements"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPaused(false);
        }
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.article
          key={achievement.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${items.length}`}
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[1.75rem] border border-border bg-card text-foreground shadow-[0_22px_70px_rgba(0,0,0,0.3)]"
        >
          <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
            <div className="order-2 flex flex-col p-6 sm:p-8 lg:order-1 lg:p-10">
              <div className="flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-highlight">
                  <Trophy size={15} />
                  {achievement.eyebrow}
                </div>

                <span className="font-display text-5xl leading-none text-muted-foreground sm:text-6xl">
                  {achievement.place}
                </span>
              </div>

              <h3 className="mt-6 max-w-xl font-display text-3xl leading-tight text-foreground sm:text-4xl">
                {achievement.title}
              </h3>

              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
                {achievement.summary}
              </p>

              <dl className="mt-7 grid gap-5 border-y border-border py-5 sm:grid-cols-2">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Project
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-foreground">
                    {achievement.project}
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Event
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-foreground">
                    {achievement.organizer} · {achievement.year}
                  </dd>
                </div>

                {achievement.teammate ? (
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                      Team
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-foreground">
                      Taha Djemili · {achievement.teammate}
                    </dd>
                  </div>
                ) : null}

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Location
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-foreground">
                    {achievement.location}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Product flow
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {achievement.highlights.map((highlight, index) => (
                    <span
                      key={highlight}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-foreground"
                    >
                      <span className="text-[11px] font-semibold text-highlight">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {achievement.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border bg-black/30 px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {achievement.projectHref ? (
                <a
                  href={achievement.projectHref}
                  className="group mt-8 inline-flex w-fit items-center gap-2 border-b border-border pb-1 text-sm font-semibold text-foreground transition hover:border-highlight hover:text-highlight"
                >
                  View UBMA CEIL case study
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              ) : null}
            </div>

            <div className="relative order-1 min-h-[18rem] overflow-hidden bg-card sm:min-h-[24rem] lg:order-2 lg:min-h-full">
              <MediaImage
                src={achievement.image}
                alt={achievement.imageAlt}
                loading={activeIndex === 0 ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={activeIndex === 0 ? "high" : "auto"}
                sizes="(min-width: 1024px) 52vw, 100vw"
                wrapperClassName="absolute inset-0"
                imageClassName="object-cover object-[50%_center]"
                fallbackLabel="Achievement image unavailable"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(12,19,37,0.02)_40%,rgba(12,19,37,0.68)_100%)]"
              />

              <div className="absolute inset-x-5 bottom-5 rounded-xl bg-background/95 p-4 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
                <div className="max-w-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    Recognition
                  </p>
                  <p className="mt-1 font-display text-2xl leading-tight text-foreground sm:text-3xl">
                    BITHACK · 3RD PLACE
                  </p>
                </div>

                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-border bg-white/[0.08] text-highlight backdrop-blur-sm">
                  <Trophy size={24} />
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>

      {hasMultiple ? (
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" aria-label="Choose achievement">
            {items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show achievement ${index + 1}`}
                aria-current={index === activeIndex}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "h-11 rounded-full border border-input transition-all duration-300",
                  index === activeIndex ? "w-10 bg-brand" : "w-11 bg-secondary hover:bg-accent",
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={paused ? "Resume automatic rotation" : "Pause automatic rotation"}
              onClick={() => setPaused((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded-full border border-input bg-card text-foreground transition hover:border-brand/35 hover:text-brand"
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>

            <button
              type="button"
              aria-label="Previous achievement"
              onClick={goPrevious}
              className="grid h-10 w-10 place-items-center rounded-full border border-input bg-card text-foreground transition hover:border-brand/35 hover:text-brand"
            >
              <ArrowLeft size={16} />
            </button>

            <button
              type="button"
              aria-label="Next achievement"
              onClick={goNext}
              className="grid h-10 w-10 place-items-center rounded-full border border-input bg-card text-foreground transition hover:border-brand/35 hover:text-brand"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
