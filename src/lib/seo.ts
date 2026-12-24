import type { Project } from "@/types";
import { email, phone, socials } from "@/data/socials";
import { SITE_URL } from "./site";

export { SITE_URL };

export const NAME = "Taha Djemili";
const FULL_NAME = "Djemili Taha Abdelwadoud";
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type JsonLd = Record<string, unknown>;

export function pageHead({
  title,
  description,
  path,
  image = "/og.jpg",
  imageAlt = "Taha Djemili, full-stack and mobile engineer in Annaba, Algeria",
  imageSize = [1200, 630],
  type = "website",
  jsonLd = [],
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  imageSize?: [number, number];
  type?: "website" | "article" | "profile";
  jsonLd?: JsonLd[];
}) {
  const url = `${SITE_URL}${path}`;
  const imageUrl = `${SITE_URL}${image}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: type },
      { property: "og:site_name", content: NAME },
      { property: "og:locale", content: "en_US" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: imageUrl },
      { property: "og:image:width", content: String(imageSize[0]) },
      { property: "og:image:height", content: String(imageSize[1]) },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: jsonLd.map((data) => ({
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
        /</g,
        "\\u003c",
      ),
    })),
  };
}

export const personSchema: JsonLd = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: NAME,
  alternateName: [FULL_NAME, "Djemili Taha", "tahadjm"],
  jobTitle: "Full-Stack Software Engineer",
  description:
    "Full-stack and mobile engineer in Annaba, Algeria, building web apps, mobile apps and the APIs behind them.",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/taha-djemili.webp`,
  email: `mailto:${email}`,
  telephone: phone.label,
  sameAs: socials.map((social) => social.href),
  address: { "@type": "PostalAddress", addressLocality: "Annaba", addressCountry: "DZ" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Badji Mokhtar University, Annaba" },
  award: "3rd place, BITHACK 2026",
  knowsLanguage: ["ar", "en", "fr"],
  knowsAbout: [
    "TypeScript",
    "React",
    "Next.js",
    "React Native",
    "Expo",
    "NestJS",
    "PostgreSQL",
    "API development",
    "Mobile app development",
  ],
};

export const websiteSchema: JsonLd = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: NAME,
  alternateName: `${NAME} portfolio`,
  url: `${SITE_URL}/`,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

export function breadcrumbs(items: [name: string, path: string][]): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...items].map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

export function projectSchema(project: Project): JsonLd {
  return {
    "@type": "CreativeWork",
    name: project.title,
    headline: `${project.title} case study`,
    description: project.description,
    url: `${SITE_URL}/projects/${project.slug}`,
    image: `${SITE_URL}${project.images[0].src}`,
    keywords: project.category,
    inLanguage: "en",
    creator: { "@type": "Person", "@id": PERSON_ID, name: NAME, url: `${SITE_URL}/` },
  };
}
