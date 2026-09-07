import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/motion-primitives";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";

const facts = [
  { k: "Based in", v: "Annaba, Algeria" },
  { k: "Working", v: "Worldwide · Remote" },
  { k: "Languages", v: "AR · EN · FR" },
  { k: "Focus", v: "Full stack · Mobile" },
];

export function About() {
  return (
    <section id="about" className="relative bg-card section-space text-foreground">
      <MaxWidthWrapper className="relative">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="About"
              title={
                <>
                  A thoughtful partner.
                  <br />
                  From idea to release.
                </>
              }
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="text-xl leading-relaxed text-foreground sm:text-2xl">
                I&apos;m Djemili Taha Abdelwadoud — a full-stack software engineer building web,
                mobile, and backend applications with JavaScript and TypeScript. I work across APIs,
                databases, UI, testing, deployment, and production support, with a strong focus on
                maintainability, reliability, and user experience.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-base leading-relaxed text-muted-foreground">
                Comfortable working solo or embedded in a team, in the codebase or in the meeting
                room. I write code that other engineers can read, and I ship on schedule.
              </p>
            </Reveal>

            <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-border pt-8">
              {facts.map((f) => (
                <div key={f.k}>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    {f.k}
                  </dt>
                  <dd className="mt-2 text-base font-medium text-foreground">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
