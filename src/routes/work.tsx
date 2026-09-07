import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/data/projects";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { SiteLayout } from "@/components/layout/site-layout";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/shared/motion-primitives";
import { SITE_URL } from "../lib/seo";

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
    links: [{ rel: "canonical", href: `${SITE_URL}/work` }],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <SiteLayout>
      <section className="page-intro">
        <MaxWidthWrapper>
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-highlight"
          >
            <ArrowLeft size={16} /> Back home
          </Link>
          <Reveal>
            <p className="eyebrow mt-8">The project collection</p>
            <h1 className="page-title mt-5">
              Built with care.
              <br />
              <span className="text-highlight">Made to work.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">
              Web platforms, mobile apps, and the systems that connect them. Explore the challenges,
              decisions, and work behind each project.
            </p>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
            <span>{projects.length} projects</span>
            <span>Web · Mobile · Backend</span>
          </div>
        </MaxWidthWrapper>
      </section>
      <section className="section-space">
        <MaxWidthWrapper>
          <h2 className="section-title">Selected projects</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                featured={index === 0}
              />
            ))}
          </div>
        </MaxWidthWrapper>
      </section>
    </SiteLayout>
  );
}
