import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { MediaImage } from "@/components/shared/media-image";
import { Reveal } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  const image = [...project.images].sort((a, b) => a.order - b.order)[0];
  return (
    <Reveal
      delay={Math.min(index * 0.05, 0.15)}
      className={cn("min-w-0", featured && "sm:col-span-2")}
    >
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className={cn(
          "group surface-card flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-highlight/60",
          featured && "lg:grid lg:grid-cols-[1.25fr_1fr]",
        )}
      >
        <div
          className={cn(
            "relative aspect-[16/10] overflow-hidden border-b border-border bg-secondary",
            featured && "lg:aspect-auto lg:min-h-96 lg:border-b-0 lg:border-r",
          )}
        >
          <MediaImage
            src={image?.src}
            alt={image?.alt ?? project.title}
            loading={featured ? "eager" : "lazy"}
            decoding="async"
            sizes="(min-width: 1280px) 580px, (min-width: 640px) 50vw, 100vw"
            wrapperClassName="absolute inset-0"
            imageClassName="object-cover object-top transition-transform duration-500 ease-premium group-hover:scale-[1.025]"
            fallbackLabel={`${project.title} — preview coming soon`}
          />
        </div>
        <div
          className={cn("flex flex-1 flex-col p-6 sm:p-8", featured && "lg:justify-center lg:p-10")}
        >
          <div className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 leading-5">
            <span className="text-highlight">{project.number}</span>
            <span>{project.category}</span>
          </div>
          <h3
            className={cn(
              "mt-4 font-display text-3xl leading-tight text-foreground",
              featured && "sm:text-4xl",
            )}
          >
            {project.title}
          </h3>
          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            {project.description}
          </p>
          <div className="mt-auto flex items-center justify-between gap-4 pt-8 text-sm">
            <span className="text-muted-foreground">{project.year}</span>
            <span className="inline-flex items-center gap-2 font-medium text-foreground transition-colors group-hover:text-highlight">
              View case study{" "}
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
