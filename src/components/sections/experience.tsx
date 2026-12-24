import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { experience } from "@/data/experience";
import { resumeUrl } from "@/data/socials";
import { PillLink } from "@/components/shared/round-link";

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 className="title-xl">Experience</h2>
          <PillLink to={resumeUrl}>Download CV</PillLink>
        </div>
        <div className="mt-14 border-t sm:mt-20">
          {experience.map((job, index) => (
            <details key={job.company} open={index === 0} className="job group border-b">
              <summary className="grid list-none grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-7 sm:py-9 lg:grid-cols-12">
                <h3 className="title-md lg:col-span-4">{job.company}</h3>
                <p className="col-start-1 text-base text-muted-foreground lg:col-span-4 lg:col-start-5">
                  {job.role}
                </p>
                <p className="col-start-1 text-base text-muted-foreground lg:col-span-3 lg:col-start-9">
                  {job.period}
                </p>
                <Plus
                  aria-hidden="true"
                  strokeWidth={1.3}
                  size={30}
                  className="col-start-2 row-span-3 row-start-1 justify-self-end transition-transform duration-500 ease-premium group-open:rotate-45 lg:col-start-12 lg:row-span-1"
                />
              </summary>
              <div className="grid gap-8 pb-12 lg:grid-cols-12 lg:gap-6">
                <div className="lg:col-span-3">
                  <p className="text-base text-muted-foreground">{job.type}</p>
                  {job.projectSlug ? (
                    <Link
                      to="/projects/$slug"
                      params={{ slug: job.projectSlug }}
                      className="mt-1 inline-flex min-h-11 items-center"
                    >
                      <span className="link bg-[length:100%_1px]">Read the case study</span>
                    </Link>
                  ) : null}
                </div>
                <div className="max-w-3xl lg:col-span-8 lg:col-start-5">
                  <p className="text-xl leading-snug tracking-[-0.01em] sm:text-2xl">
                    {job.summary}
                  </p>
                  <ul className="mt-6 list-disc space-y-3 pl-5 text-base leading-relaxed text-muted-foreground marker:text-muted-foreground">
                    {job.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  {job.stack.length ? (
                    <p className="mt-6 text-base">{job.stack.join(", ")}</p>
                  ) : null}
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
