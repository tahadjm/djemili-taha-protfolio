import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { ImagePlaceholder } from "@/components/shared/image-placeholder";
import { Reveal } from "@/components/shared/motion-primitives";
import { cn } from "@/lib/utils";

export function ProjectRow({ project, index }: { project: Project; index: number }) {
  const imageLeft = index % 2 === 0;
  const large = index < 3;
  return (
    <Reveal>
      <article
        className={cn(
          "grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-16",
          large ? "lg:py-28" : "lg:py-20",
        )}
      >
        <div className={cn("lg:col-span-7", imageLeft ? "lg:order-1" : "lg:order-2")}>
          <Link to="/projects/$slug" params={{ slug: project.slug }} className="block group">
            <ImagePlaceholder
              label={project.title}
              index={Number(project.number)}
              tone={index % 3 === 0 ? "brand" : index % 3 === 1 ? "dark" : "light"}
              className={cn(
                "w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1",
                large ? "aspect-[16/10]" : "aspect-[4/3]",
              )}
            />
          </Link>
        </div>

        <div className={cn("lg:col-span-5", imageLeft ? "lg:order-2" : "lg:order-1")}>
          <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            <span className="font-display text-lg text-brand">{project.number}</span>
            <span>{project.category}</span>
          </div>
          <h3
            className={cn(
              "mt-6 font-display leading-[0.92] text-ink",
              large ? "text-6xl sm:text-7xl md:text-8xl" : "text-5xl sm:text-6xl",
            )}
          >
            {project.title}
          </h3>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
            <div>
              <div className="uppercase tracking-[0.2em] text-muted-foreground">Role</div>
              <div className="mt-1 text-ink">{project.role}</div>
            </div>
            <div>
              <div className="uppercase tracking-[0.2em] text-muted-foreground">Stack</div>
              <div className="mt-1 text-ink">{project.tech.slice(0, 3).join(" · ")}</div>
            </div>
          </div>
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className="group mt-8 inline-flex items-center gap-2 border-b border-ink pb-1 text-sm font-semibold text-ink transition hover:text-brand hover:border-brand"
          >
            View Case Study
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}