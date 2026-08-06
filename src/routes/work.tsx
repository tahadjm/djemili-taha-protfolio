import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { MediaImage } from "@/components/shared/media-image";
import { ProjectCatalogCard } from "@/components/projects/project-bento-card";
import { Reveal } from "@/components/shared/motion-primitives";
import { SEO_CONFIG, SITE_URL } from "../lib/seo";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: `Selected Projects & Case Studies | Taha Djemili` },
      {
        name: "description",
        content: `Explore the portfolio and archive of full-stack engineering projects developed by Taha Djemili (Djemili Taha Abdelwadoud). Web apps, mobile systems, and backends.`,
      },
      { property: "og:title", content: `Selected Projects & Case Studies | Taha Djemili` },
      {
        property: "og:description",
        content: `Explore the portfolio and archive of full-stack engineering projects developed by Taha Djemili (Djemili Taha Abdelwadoud). Web apps, mobile systems, and backends.`,
      },
      { property: "og:url", content: `${SITE_URL}/work` },
    ],
    links: [
      { rel: "canonical", href: `${SITE_URL}/work` },
    ],
  }),
  component: WorkPage,
});

function getPrimaryImage(project: (typeof projects)[number]) {
  return [...project.images].sort((a, b) => a.order - b.order)[0];
}

function WorkPage() {
  const featured = projects[0];
  const featuredImage = featured ? getPrimaryImage(featured) : undefined;
  const categories = Array.from(new Set(projects.map((project) => project.category)));

  return (
    <main className="min-h-screen bg-secondary/40 text-ink">
      <section className="relative overflow-hidden bg-[#0c1325] py-18 text-white sm:py-24">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-25" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(250,204,21,0.12),transparent_26%),radial-gradient(circle_at_82%_20%,rgba(99,102,241,0.2),transparent_30%)]" />

        <MaxWidthWrapper className="relative z-10">
          <a
            href="/#work"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-highlight"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            Back to selected work
          </a>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-highlight">
                  Work Archive / Full Index
                </p>
                <h1 className="mt-5 max-w-4xl font-display text-[clamp(4rem,11vw,8rem)] leading-[0.82] tracking-tight">
                  Projects with
                  <br />
                  real product weight.
                </h1>
              </Reveal>
            </div>

            <Reveal delay={0.08} className="lg:col-span-4">
              <p className="max-w-md text-base leading-relaxed text-white/72">
                A complete view of the platforms, apps, dashboards, and backend systems I
                worked on — arranged to be quick to scan and easy to open.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/12 bg-white/[0.05] p-5 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/48">
                  Projects
                </p>
                <p className="mt-2 font-display text-5xl leading-none text-white">
                  {projects.length}
                </p>
              </div>

              <div className="rounded-3xl border border-white/12 bg-white/[0.05] p-5 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/48">
                  Years
                </p>
                <p className="mt-2 font-display text-5xl leading-none text-white">
                  2021 → 2026
                </p>
              </div>

              <div className="rounded-3xl border border-white/12 bg-white/[0.05] p-5 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/48">
                  Focus
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/72">
                  Web platforms, mobile apps, and backend systems.
                </p>
              </div>
            </div>
          </Reveal>
        </MaxWidthWrapper>
      </section>

      <section className="py-14 sm:py-20">
        <MaxWidthWrapper>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                Browse projects
              </p>
              <h2 className="mt-3 font-display text-5xl leading-[0.9] text-ink sm:text-6xl">
                Full case study list.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>

          {featured ? (
            <Reveal delay={0.04}>
              <Link
                to="/projects/$slug"
                params={{ slug: featured.slug }}
                className="group mt-10 grid overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-sm transition duration-500 ease-premium hover:-translate-y-1 hover:border-brand/30 hover:shadow-xl lg:grid-cols-[1.1fr_0.9fr]"
              >
                <div className="relative min-h-[15rem] overflow-hidden border-b border-black/10 bg-secondary/60 lg:border-b-0 lg:border-r">
                  <MediaImage
                    src={featuredImage?.src}
                    alt={featuredImage?.alt ?? featured.title}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 54vw, 100vw"
                    wrapperClassName="h-full w-full"
                    imageClassName="object-cover object-top transition duration-700 ease-premium group-hover:scale-[1.035]"
                    fallbackLabel="Project image unavailable"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                      Featured
                    </p>
                    <h3 className="mt-4 font-display text-6xl leading-[0.9] text-ink sm:text-7xl">
                      {featured.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                      {featured.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-end justify-between gap-4 border-t border-black/10 pt-5">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                        Open case
                      </p>
                      <p className="mt-1 text-sm font-semibold text-ink">{featured.category}</p>
                    </div>
                    <ArrowUpRight
                      size={20}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ) : null}

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCatalogCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </MaxWidthWrapper>
      </section>
    </main>
  );
}
