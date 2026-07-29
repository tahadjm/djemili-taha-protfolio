import { projects } from "@/data/projects";
import { SectionHeader } from "@/components/shared/section-header";
import { ProjectRow } from "@/components/projects/project-row";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { Reveal } from "@/components/shared/motion-primitives";

export function SelectedWork() {
  return (
    <section id="work" className="bg-secondary/40 py-24 sm:py-32">
      <MaxWidthWrapper>
        <div className="flex items-end justify-between gap-8">
          <SectionHeader
            eyebrow="Selected Work / 02"
            title={
              <>
                Case studies,
                <br />
                not screenshots.
              </>
            }
          />
          <Reveal
            delay={0.1}
            className="hidden shrink-0 text-right text-xs uppercase tracking-[0.2em] text-muted-foreground md:block"
          >
            {projects.length} Projects
            <br />
            2021 → 2026
          </Reveal>
        </div>

        <div className="mt-10 divide-y divide-black/10 border-t border-black/10">
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} project={p} index={i} />
          ))}
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
