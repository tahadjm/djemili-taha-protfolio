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
    <section id="about" className="relative bg-[#0d1424] py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <MaxWidthWrapper className="relative">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="About / 05"
              title={
                <>
                  Engineer.
                  <br />
                  Operator.
                  <br />
                  Craftsman.
                </>
              }
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="text-xl leading-relaxed text-white sm:text-2xl">
                I&apos;m Djemili Taha Abdelwadoud — a full-stack software engineer building web,
                mobile, and backend applications with JavaScript and TypeScript. I work across APIs,
                databases, UI, testing, deployment, and production support, with a strong focus on
                maintainability, reliability, and user experience.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-base leading-relaxed text-white/70">
                Comfortable working solo or embedded in a team, in the codebase or in the meeting
                room. I write code that other engineers can read, and I ship on schedule.
              </p>
            </Reveal>

            <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-white/12 pt-8">
              {facts.map((f) => (
                <div key={f.k}>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                    {f.k}
                  </dt>
                  <dd className="mt-2 font-display text-2xl text-highlight">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
