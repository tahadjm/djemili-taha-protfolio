import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeader } from "@/components/shared/section-header";
import { ProjectBentoCard } from "@/components/projects/project-bento-card";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { Reveal } from "@/components/shared/motion-primitives";

export function SelectedWork() {
  const selectedProjects = projects.slice(0, 5);
  const remainingProjects = Math.max(projects.length - selectedProjects.length, 0);

  return (
    <section id="work" className="relative overflow-hidden bg-[#0a1020] py-18 sm:py-24 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <MaxWidthWrapper>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            theme="dark"
            eyebrow="Selected Work / 02"
            title={
              <>
                Selected cases,
                <br />
                built to scan.
              </>
            }
          />

          <Reveal delay={0.08} className="max-w-sm lg:text-right">
            <p className="text-sm leading-relaxed text-white/70">
              A compact preview of five projects. The full archive keeps the rest easy
              to browse without making the homepage feel endless.
            </p>

            <Link
              to="/work"
              className="group mt-5 inline-flex items-center gap-2 border-b border-white/20 pb-1 text-sm font-semibold text-white transition hover:border-highlight hover:text-highlight"
            >
              View all projects
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {selectedProjects.map((project, index) => (
            <ProjectBentoCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        {remainingProjects > 0 ? (
          <Reveal delay={0.1} className="mt-8 flex justify-center">
            <Link
              to="/work"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-white/[0.12] hover:border-brand/40 hover:text-brand hover:shadow-md"
            >
              Explore {remainingProjects} more project{remainingProjects === 1 ? "" : "s"}
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </Reveal>
        ) : null}
      </MaxWidthWrapper>
    </section>
  );
}
