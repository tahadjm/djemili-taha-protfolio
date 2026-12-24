import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/site-layout";
import { Reveal, RevealWords } from "@/components/motion/reveal";
import { PillLink } from "@/components/shared/round-link";
import { skills } from "@/data/skills";
import { resumeUrl } from "@/data/socials";
import { breadcrumbs, pageHead, personSchema } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: "About Taha Djemili | Full-Stack Engineer, Annaba",
      description:
        "Taha Djemili (Djemili Taha Abdelwadoud) is a software engineer from Annaba, Algeria, working with TypeScript, React, Next.js, NestJS and React Native.",
      path: "/about",
      type: "profile",
      jsonLd: [
        { "@type": "ProfilePage", mainEntity: personSchema },
        breadcrumbs([["About", "/about"]]),
      ],
    }),
  component: AboutPage,
});

const services = [
  {
    title: "Web apps",
    body: "Dashboards, booking systems and customer websites in React and Next.js that load fast and work in several languages, Arabic included.",
  },
  {
    title: "Mobile apps",
    body: "iOS and Android apps in React Native and Expo, from the first screen to store releases and push notifications.",
  },
  {
    title: "APIs and infrastructure",
    body: "NestJS services, PostgreSQL data models, payments, roles and permissions, then deployment with Docker and Linux.",
  },
];

function AboutPage() {
  return (
    <SiteLayout>
      <div className="wrap pt-40 sm:pt-52">
        <h1 className="title-xl max-w-[15ch]">I like taking a product all the way</h1>
      </div>

      <section className="pt-16 sm:pt-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="self-end overflow-hidden bg-marigold pt-12 lg:col-span-6">
            <img
              src="/images/portrait-cutout.webp"
              srcSet="/images/portrait-cutout-640.webp 640w, /images/portrait-cutout-1000.webp 1000w, /images/portrait-cutout.webp 1423w"
              sizes="(min-width: 1024px) 45vw, 90vw"
              alt="Portrait of Taha Djemili"
              width={1423}
              height={1290}
              className="mx-auto w-[112%] max-w-none -translate-x-[5.5%]"
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="title-md">
              <RevealWords text="I’m Djemili Taha Abdelwadoud, a software engineer from Annaba, Algeria. Most people call me Taha." />
            </p>
            <Reveal className="lead mt-8 space-y-5">
              <p>
                I work mainly in TypeScript, across web apps, mobile apps and the APIs and databases
                behind them. Right now I’m building RihlaPro, the platform Omra and travel agencies
                use to run their season.
              </p>
              <p>
                I enjoy the parts users never see as much as the parts they do: a payment that can’t
                be recorded twice, a form that explains its own mistakes, a release that goes out
                quietly.
              </p>
              <p>I work remotely, alone or inside a team, in Arabic, English and French.</p>
            </Reveal>
            <div className="mt-10 flex flex-wrap gap-3">
              <PillLink to={resumeUrl}>Download CV</PillLink>
              <PillLink to="/contact">Contact me</PillLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="title-lg">How I can help</h2>
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.08} className="border-t pt-7">
                <h3 className="title-md">{service.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {service.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32 lg:pb-40">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <h2 className="title-lg lg:col-span-4">Tools I use</h2>
          <dl className="border-t lg:col-span-8">
            {skills.map((group) => (
              <div key={group.title} className="grid gap-2 border-b py-6 sm:grid-cols-4">
                <dt className="text-lg">{group.title}</dt>
                <dd className="text-lg leading-relaxed text-muted-foreground sm:col-span-3">
                  {group.items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
          <h2 className="title-lg lg:col-span-4">Education</h2>
          <div className="border-t pt-6 lg:col-span-8">
            <h3 className="text-lg">Bachelor’s degree in Computer Science, Information Systems</h3>
            <p className="mt-2 text-lg text-muted-foreground">
              Badji Mokhtar University, Annaba, 2022 to 2025
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
