import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/site-layout";
import { Reveal, RevealWords } from "@/components/motion/reveal";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { ImageStrips } from "@/components/sections/image-strips";
import { WorkList } from "@/components/sections/work-list";
import { PillLink, RoundLink } from "@/components/shared/round-link";
import { featuredProjects, projects } from "@/data/projects";
import { pageHead, personSchema, websiteSchema } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Taha Djemili | Full-Stack & Mobile Engineer in Algeria",
      description:
        "Taha Djemili is a full-stack and mobile engineer in Annaba, Algeria. He builds web apps, mobile apps and APIs with React, Next.js, React Native and NestJS.",
      path: "/",
      jsonLd: [{ "@graph": [websiteSchema, personSchema] }],
    }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      <Hero />

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <p className="title-md lg:col-span-8 lg:text-[clamp(2rem,3.1vw,2.9rem)]">
            <RevealWords text="I build products people in Algeria use for real things: running Omra trips, comparing car insurance, and saving good food from the bin." />
          </p>
          <div className="lg:col-span-3 lg:col-start-10">
            <Reveal delay={0.15}>
              <p className="lead">
                I work across the whole product, from the database to the App Store release, with
                teams and clients anywhere.
              </p>
              <div className="mt-10">
                <RoundLink to="/about">About me</RoundLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="work" className="pb-24 sm:pb-32 lg:pb-40">
        <div className="wrap">
          <h2 className="label mb-8 text-base">Recent work</h2>
          <WorkList projects={featuredProjects} />
          <div className="mt-16 flex lg:justify-center">
            <PillLink to="/work">All {projects.length} projects</PillLink>
          </div>
        </div>
      </section>

      <ImageStrips />

      <Experience />

      <section className="pb-24 sm:pb-32 lg:pb-40">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <img
              src="/images/profile.webp"
              alt="Taha Djemili at Badji Mokhtar Annaba University with the BITHACK 2026 third place certificate and trophy"
              width={1200}
              height={1058}
              loading="lazy"
              className="w-full"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="title-lg">3rd place at BITHACK 2026</h2>
            <p className="lead mt-6 max-w-lg">
              With my teammate Hamed Nedjmeddine Bougdah, I built UBMA CEIL: one platform for a
              university language centre, from enrolment and payment to certificates you can verify
              online.
            </p>
            <div className="mt-10">
              <PillLink to="/projects/ubma-ceil">See the project</PillLink>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
