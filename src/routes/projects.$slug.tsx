import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/site-layout";
import { Reveal } from "@/components/motion/reveal";
import { LaptopShowcase, PhoneShowcase } from "@/components/sections/case-study-media";
import { AppStores } from "@/components/shared/app-stores";
import { PillLink } from "@/components/shared/round-link";
import { getNextProject, getProject } from "@/data/projects";
import { techStackMeta } from "@/data/tech-meta";
import { breadcrumbs, pageHead, projectSchema } from "@/lib/seo";
import type { Project } from "@/types";
import { ProjectImage } from "@/components/shared/project-image";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }): { project: Project; next: Project } => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project, next: getNextProject(project.slug) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Page not found" }, { name: "robots", content: "noindex" }] };
    }
    const { project } = loaderData;
    const path = `/projects/${project.slug}`;
    return pageHead({
      title: `${project.title} Case Study | Taha Djemili`,
      description: project.description,
      path,
      type: "article",
      image: project.images[0].src,
      imageAlt: project.images[0].alt,
      imageSize: [1600, 1100],
      jsonLd: [
        projectSchema(project),
        breadcrumbs([
          ["Work", "/work"],
          [project.title, path],
        ]),
      ],
    });
  },
  component: CaseStudy,
});

function CaseStudy() {
  const { project, next } = Route.useLoaderData();
  const screens = project.images.slice(1);
  const facts = [
    ["Role", project.role],
    ["Context", project.context],
    ["When", project.period],
    ["Built with", project.tech.map((tech) => techStackMeta[tech].label).join(", ")],
  ].filter(([, value]) => value);

  return (
    <SiteLayout>
      <article>
        <header className="wrap pt-40 sm:pt-52">
          <h1 className="title-xl">{project.title}</h1>
          <p className="title-md mt-8 max-w-3xl text-muted-foreground">{project.description}</p>
          {project.links.length ? (
            <div className="mt-10 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <PillLink key={link.href} to={link.href}>
                  {link.label}
                </PillLink>
              ))}
            </div>
          ) : null}
          {project.apps ? (
            <div className="mt-14 max-w-4xl">
              <AppStores apps={project.apps} />
            </div>
          ) : null}
          <dl className="mt-16 grid gap-x-8 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
            {facts.map(([term, value]) => (
              <div key={term} className="border-t py-5">
                <dt className="label">{term}</dt>
                <dd className="mt-2 text-base leading-relaxed">{value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="mt-12 sm:mt-20">
          <LaptopShowcase project={project} />
        </div>
        <div className="wrap section grid gap-14 lg:grid-cols-2 lg:gap-20">
          {[
            ["The problem", project.problem],
            ["The solution", project.solution],
          ].map(([title, body], index) => (
            <Reveal key={title} delay={index * 0.1}>
              <h2 className="title-lg">{title}</h2>
              <p className="lead mt-6">{body}</p>
            </Reveal>
          ))}
        </div>

        {screens.length ? (
          <div className="wrap grid gap-6 md:grid-cols-2">
            {screens.map((image) => (
              <Reveal key={image.src}>
                <ProjectImage
                  sizes="(min-width: 768px) 45vw, 92vw"
                  src={image.src}
                  alt={image.alt}
                  className="aspect-[16/11] w-full object-cover"
                />
              </Reveal>
            ))}
          </div>
        ) : null}

        {project.phones ? (
          <div className="mt-24 sm:mt-32">
            <PhoneShowcase project={project} />
          </div>
        ) : null}

        <div className={screens.length ? "wrap section" : "wrap pb-24 sm:pb-32 lg:pb-40"}>
          <div className="grid gap-10 lg:grid-cols-12">
            <h2 className="title-lg lg:col-span-4">What I worked on</h2>
            <ul className="border-t lg:col-span-8">
              {project.contributions.map((item) => (
                <li key={item} className="border-b py-6 text-xl leading-snug">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-24 grid gap-10 lg:grid-cols-12">
            <h2 className="title-lg lg:col-span-4">
              {project.engineering.length > 1 ? "Key decisions" : "Key decision"}
            </h2>
            <div className="space-y-10 lg:col-span-8">
              {project.engineering.map((decision) => (
                <div key={decision.title}>
                  <h3 className="text-xl">{decision.title}</h3>
                  <p className="lead mt-2 max-w-2xl">{decision.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>

      <nav aria-label="Next project" className="wrap pb-24 sm:pb-32">
        <Link
          to="/projects/$slug"
          params={{ slug: next.slug }}
          className="group grid items-center gap-8 border-t pt-10 md:grid-cols-2"
        >
          <span>
            <span className="label text-base">Next project</span>
            <span className="title-xl mt-3 block transition-transform duration-500 ease-premium group-hover:translate-x-3">
              {next.title}
            </span>
          </span>
          <span className="block overflow-hidden">
            <ProjectImage
              sizes="(min-width: 768px) 45vw, 92vw"
              src={next.images[0].src}
              alt=""
              className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
            />
          </span>
        </Link>
      </nav>
    </SiteLayout>
  );
}
