import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeader } from "@/components/shared/section-header";
import { ProjectCard } from "@/components/projects/project-card";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";

export function SelectedWork() {
  return (
    <section id="work" className="section-space bg-background">
      <MaxWidthWrapper>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Selected work"
            title={
              <>
                Ideas brought
                <br />
                to life.
              </>
            }
          />
          <Link to="/work" className="button-secondary self-start sm:self-auto">
            All projects <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {projects.slice(0, 3).map((project, index) => (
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
  );
}
