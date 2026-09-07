import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/layout/site-layout";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { SelectedWork } from "@/components/sections/selected-work";
import { Experience } from "@/components/sections/experience";
import { TechStack } from "@/components/sections/tech-stack";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Achievements } from "@/components/sections/achievements";
import { SEO_CONFIG, SITE_URL } from "../lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SEO_CONFIG.defaultTitle },
      {
        name: "description",
        content: SEO_CONFIG.defaultDescription,
      },
      { property: "og:title", content: SEO_CONFIG.defaultTitle },
      {
        property: "og:description",
        content: SEO_CONFIG.defaultDescription,
      },
      { property: "og:url", content: `${SITE_URL}/` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
  component: HomePage,
});

function HomePage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SEO_CONFIG.fullName,
    alternateName: SEO_CONFIG.nameVariations,
    jobTitle: "Senior Full Stack Software Engineer",
    url: SITE_URL,
    image: `${SITE_URL}/images/profile.webp`,
    sameAs: ["https://github.com/tahadjm"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Annaba",
      addressCountry: "Algeria",
    },
    knowsAbout: [
      "Software Engineering",
      "React",
      "Vue.js",
      "TypeScript",
      "Node.js",
      "NestJS",
      "Next.js",
      "Mobile Development",
      "Database Design",
      "Backend Architecture",
      "API Development",
    ],
  };

  return (
    <SiteLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Hero />
      <SelectedWork />
      <Services />
      <Achievements />
      <Experience />
      <TechStack />
      <About />
      <Contact />
    </SiteLayout>
  );
}
