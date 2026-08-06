import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { MediaImage } from "@/components/shared/media-image";
import { Reveal } from "@/components/shared/motion-primitives";
import { TechIcon } from "@/components/shared/tech-icon";
import { techStackMeta } from "@/data/tech-meta";
import { cn } from "@/lib/utils";

function getPrimaryImage(project: Project) {
  return [...project.images].sort((a, b) => a.order - b.order)[0];
}

function getBentoLayout(index: number) {
  switch (index) {
    case 0:
      return "sm:col-span-2 lg:col-span-6";
    case 1:
    case 2:
      return "lg:col-span-3";
    case 3:
    case 4:
      return "lg:col-span-6";
    default:
      return "lg:col-span-4";
  }
}

function getImageHeight(index: number) {
  if (index === 0) {
    return "h-52 sm:h-64 lg:h-60 xl:h-64";
  }

  if (index === 1 || index === 2) {
    return "h-44 sm:h-48 lg:h-40 xl:h-44";
  }

  return "h-48 sm:h-52";
}

export function ProjectBentoCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const primaryImage = getPrimaryImage(project);
  const featured = index === 0;

  return (
    <Reveal delay={Math.min(index * 0.035, 0.14)} className={cn("min-h-0", getBentoLayout(index))}>
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className={cn(
          "group flex h-full min-h-[22rem] flex-col overflow-hidden rounded-[1.75rem] border bg-white text-ink shadow-sm transition duration-500 ease-premium hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl",
          featured &&
            "min-h-[25rem] bg-[#0c1325] text-white shadow-[0_22px_70px_rgba(15,23,42,0.16)] hover:shadow-[0_28px_80px_rgba(15,23,42,0.22)]",
          featured ? "border-white/12" : "border-black/10",
        )}
      >
        <div
          className={cn(
            "relative overflow-hidden border-b",
            getImageHeight(index),
            featured ? "border-white/12 bg-white/[0.04]" : "border-black/10 bg-secondary/60",
          )}
        >
          <MediaImage
            src={primaryImage?.src}
            alt={primaryImage?.alt ?? project.title}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={index === 0 ? "high" : "auto"}
            sizes={
              featured
                ? "(min-width: 1024px) 48vw, 100vw"
                : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            }
            wrapperClassName="h-full w-full"
            imageClassName="object-cover object-top transition duration-700 ease-premium group-hover:scale-[1.04]"
            fallbackLabel="Project image unavailable"
          />

          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 opacity-80",
              featured
                ? "bg-[linear-gradient(180deg,rgba(12,19,37,0)_45%,rgba(12,19,37,0.5)_100%)]"
                : "bg-[linear-gradient(180deg,rgba(255,255,255,0)_60%,rgba(255,255,255,0.36)_100%)]",
            )}
          />
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div
            className={cn(
              "flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em]",
              featured ? "text-white/58" : "text-muted-foreground",
            )}
          >
            <span className={featured ? "text-highlight" : "text-brand"}>
              {project.number}
            </span>
            <span>{project.category}</span>
          </div>

          <h3
            className={cn(
              "mt-3 font-display leading-[0.9]",
              featured ? "text-5xl text-white sm:text-6xl" : "text-4xl text-ink sm:text-5xl",
            )}
          >
            {project.title}
          </h3>

          <p
            className={cn(
              "mt-3 max-h-[3rem] overflow-hidden text-sm leading-relaxed",
              featured ? "text-white/72" : "text-muted-foreground",
            )}
          >
            {project.description}
          </p>

          <div className="mt-auto flex items-end justify-between gap-4 pt-5">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, featured ? 4 : 3).map((tech) => (
                <span
                  key={tech}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium",
                    featured ? "bg-white/[0.08] text-white/82" : "bg-secondary text-ink",
                  )}
                >
                  <TechIcon tech={tech} color={featured ? "ffffff" : "0a0a0a"} />
                  {techStackMeta[tech].label}
                </span>
              ))}
            </div>

            <span
              aria-hidden="true"
              className={cn(
                "grid h-10 w-10 shrink-0 place-items-center rounded-full border transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                featured
                  ? "border-white/15 bg-white/[0.06] text-white"
                  : "border-black/10 bg-white text-ink",
              )}
            >
              <ArrowUpRight size={17} />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export function ProjectCatalogCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const primaryImage = getPrimaryImage(project);

  return (
    <Reveal delay={Math.min(index * 0.035, 0.18)}>
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className="group flex h-full min-h-[24rem] flex-col overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-sm transition duration-500 ease-premium hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl"
      >
        <div className="relative h-52 overflow-hidden border-b border-black/10 bg-secondary/60 sm:h-56">
          <MediaImage
            src={primaryImage?.src}
            alt={primaryImage?.alt ?? project.title}
            loading={index < 3 ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={index === 0 ? "high" : "auto"}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            wrapperClassName="h-full w-full"
            imageClassName="object-cover object-top transition duration-700 ease-premium group-hover:scale-[1.04]"
            fallbackLabel="Project image unavailable"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="text-brand">{project.number}</span>
            <span>{project.category}</span>
          </div>

          <h2 className="mt-3 font-display text-5xl leading-[0.9] text-ink">
            {project.title}
          </h2>

          <p className="mt-3 max-h-[4.4rem] overflow-hidden text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-auto flex items-end justify-between gap-4 pt-5">
            <div className="flex flex-wrap gap-1.5">
              {project.tech.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-ink"
                >
                  <TechIcon tech={tech} color="0a0a0a" />
                  {techStackMeta[tech].label}
                </span>
              ))}
            </div>

            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/10 bg-white text-ink transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              <ArrowUpRight size={17} />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
