import { achievements } from "@/data/achievements";
import { MaxWidthWrapper } from "@/components/shared/max-width-wrapper";
import { Reveal } from "@/components/shared/motion-primitives";
import { SectionHeader } from "@/components/shared/section-header";
import { AchievementCarousel } from "@/components/achievements/achievement-carousel";

export function Achievements() {
  return (
    <section id="achievements" className="relative isolate overflow-hidden bg-[#0a1020] py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-35" />

      <MaxWidthWrapper className="relative z-10">
        <div className="grid gap-8 border-b border-white/12 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeader
              theme="dark"
              eyebrow="Achievements / 03"
              title={
                <>
                  Recognized product
                  <br />
                  engineering.
                </>
              }
            />
          </div>

          <Reveal delay={0.08} className="lg:col-span-5 lg:justify-self-end">
            <p className="max-w-md text-base leading-relaxed text-white/70 lg:text-right">
              A record of hackathons, awards, and milestones connected to products I
              helped build.
            </p>
          </Reveal>
        </div>

        <div className="mt-10">
          <AchievementCarousel items={achievements} />
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
