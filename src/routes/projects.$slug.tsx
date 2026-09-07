import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, getNextProject } from "@/data/projects";
import { techStackMeta } from "@/data/tech-meta";
import { SiteLayout } from "@/components/layout/site-layout";
import { MediaImage } from "@/components/shared/media-image";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { Reveal } from "@/components/shared/motion-primitives";
import { TechIcon } from "@/components/shared/tech-icon";
import { cn } from "@/lib/utils";
import { SITE_URL } from "../lib/seo";
import type { Project, TechStack } from "@/types";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }): { project: Project; next: Project } => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project, next: getNextProject(project.slug) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }] };
    }
    const { project } = loaderData;
    const title = `${project.title} | Case Study by Taha Djemili`;
    const description = `${project.title} case study: ${project.overview} Engineered by Taha Djemili (Djemili Taha Abdelwadoud).`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${SITE_URL}/projects/${project.slug}` },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/projects/${project.slug}` }],
    };
  },
  component: CaseStudy,
});

function CaseStudy() {
  const { project, next } = Route.useLoaderData();
  const projectImages = [...project.images].sort((a, b) => a.order - b.order);

  return (
    <SiteLayout>
      <section className="page-intro">
        <MaxWidthWrapper className="relative">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 min-h-11 text-sm text-muted-foreground transition-colors hover:text-highlight"
          >
            <ArrowLeft size={14} /> Back to work
          </Link>
          <Reveal>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <span className="font-display text-lg text-highlight">{project.number}</span>
              <span>{project.category}</span>
              <span>· {project.year}</span>
            </div>
            <h1 className="page-title mt-6">{project.title}</h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {project.overview}
            </p>
          </Reveal>
        </MaxWidthWrapper>
      </section>

      <section className="section-space">
        <MaxWidthWrapper>
          <div className="grid gap-8 border-b border-border pb-10 sm:grid-cols-2 lg:grid-cols-4">
            <Meta k="Role" v={project.role} />
            <Meta k="Year" v={project.year} />
            <Meta k="Category" v={project.category} />
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Stack
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <TechChip key={tech} tech={tech} />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 sm:mt-20 grid gap-16 md:grid-cols-12">
            <TextBlock className="md:col-span-6" eyebrow="Problem" title="The challenge.">
              {project.problem}
            </TextBlock>
            <TextBlock className="md:col-span-6" eyebrow="Solution" title="The approach.">
              {project.solution}
            </TextBlock>
          </div>

          <div className="mt-16 sm:mt-20">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Responsibilities
            </div>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {project.responsibilities.map((r, i) => (
                <li key={i} className="flex gap-4 border-t border-border pt-6">
                  <span className="font-display text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-base text-foreground">{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </MaxWidthWrapper>
      </section>

      <section className="bg-card section-space">
        <MaxWidthWrapper>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            A closer look
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-6">
            {projectImages.map((image, i) => (
              <Reveal
                key={`${image.src}-${image.order}`}
                delay={i * 0.05}
                className={i === 0 ? "md:col-span-6" : "md:col-span-3"}
              >
                <a
                  href={image.url}
                  className={cn(
                    "group block overflow-hidden rounded-2xl border border-border bg-secondary",
                    i === 0 ? "aspect-[16/10]" : "aspect-[4/3]",
                  )}
                >
                  <MediaImage
                    wrapperClassName="h-full w-full"
                    fallbackLabel={`${project.title} — preview coming soon`}
                    src={image.src}
                    alt={image.alt}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    fetchPriority={i === 0 ? "high" : "auto"}
                    sizes={i === 0 ? "(min-width: 768px) 90vw, 100vw" : "50vw"}
                    imageClassName="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </a>
              </Reveal>
            ))}
          </div>
        </MaxWidthWrapper>
      </section>

      <section className="section-space">
        <MaxWidthWrapper>
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-7">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Engineering Decisions
              </div>
              <ol className="mt-8 divide-y divide-border border-y border-border">
                {project.engineering.map((e, i) => (
                  <li key={i} className="grid grid-cols-12 gap-4 py-6">
                    <span className="col-span-2 font-display text-2xl text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="col-span-10">
                      <h3 className="font-display text-2xl text-foreground">{e.title}</h3>
                      <p className="mt-2 text-base text-muted-foreground">{e.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="md:col-span-5">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Architecture
              </div>
              <p className="mt-8 text-base leading-8 text-muted-foreground">
                {project.architecture}
              </p>
            </div>
          </div>

          <div className="mt-16 sm:mt-20 border-t border-border pt-12">
            <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Results</div>
            <dl className="mt-8 grid gap-10 sm:grid-cols-3">
              {project.results.map((r) => (
                <div key={r.label}>
                  <dt className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {r.label}
                  </dt>
                  <dd className="mt-3 font-display text-2xl leading-snug text-foreground sm:text-3xl">
                    {r.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </MaxWidthWrapper>
      </section>

      <section className="bg-card section-space border-y border-border">
        <MaxWidthWrapper>
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Next project
          </div>
          <Link
            to="/projects/$slug"
            params={{ slug: next.slug }}
            className="group mt-6 flex items-end justify-between gap-8"
          >
            <span className="min-w-0 font-display text-3xl leading-tight transition group-hover:text-highlight sm:text-5xl">
              {next.title}
            </span>
            <ArrowUpRight
              size={40}
              className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </MaxWidthWrapper>
      </section>
    </SiteLayout>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{k}</div>
      <div className="mt-2 text-base text-foreground">{v}</div>
    </div>
  );
}

function TechChip({ tech }: { tech: TechStack }) {
  return (
    <span className="flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1.5 text-xs text-foreground">
      <TechIcon tech={tech} color="f5f3eb" />
      {techStackMeta[tech].label}
    </span>
  );
}

function TextBlock({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{eyebrow}</div>
      <h2 className="section-title mt-4">{title}</h2>
      <p className="mt-6 text-base leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}
