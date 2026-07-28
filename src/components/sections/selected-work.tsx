import { projects } from "@/data/projects";
import { SectionHeader } from "@/components/shared/section-header";
import { ProjectRow } from "@/components/projects/project-row";

export function SelectedWork() {
  return (
    <section id="work" className="bg-secondary/40 py-32 sm:py-40">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="flex items-end justify-between gap-8">
          <SectionHeader
            eyebrow="Selected Work / 02"
            title={<>Case studies,<br />not screenshots.</>}
          />
          <div className="hidden shrink-0 text-right text-xs uppercase tracking-[0.2em] text-muted-foreground md:block">
            {projects.length} Projects<br />2021 → 2026
          </div>
        </div>

        <div className="mt-10 divide-y divide-black/10 border-t border-black/10">
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}