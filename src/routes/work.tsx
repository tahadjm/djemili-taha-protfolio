import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/site-layout";
import { WorkList } from "@/components/sections/work-list";
import { projects } from "@/data/projects";
import { SITE_URL, breadcrumbs, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/work")({
  head: () =>
    pageHead({
      title: "Work: Web and Mobile Case Studies | Taha Djemili",
      description:
        "Case studies by Taha Djemili: travel software, insurance comparison, an anti-waste food app, education and booking platforms.",
      path: "/work",
      jsonLd: [
        breadcrumbs([["Work", "/work"]]),
        {
          "@type": "ItemList",
          name: "Projects by Taha Djemili",
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: project.title,
            url: `${SITE_URL}/projects/${project.slug}`,
          })),
        },
      ],
    }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <SiteLayout>
      <div className="wrap pb-24 pt-40 sm:pb-40 sm:pt-52">
        <h1 className="title-xl max-w-[14ch]">Software that runs real businesses</h1>
        <p className="lead mt-8 max-w-xl">
          Travel, insurance, food, education and leisure. Each case study covers the problem, what I
          built and the decisions behind it.
        </p>
        <h2 className="sr-only">All projects</h2>
        <div className="mt-20 sm:mt-28">
          <WorkList projects={projects} />
        </div>
      </div>
    </SiteLayout>
  );
}
