import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "mobile",
    number: "01",
    title: "Mobile Development",
    description:
      "Native-quality cross-platform apps in React Native and Expo, shipped to the App Store and Play Store with CI/CD, OTA updates, and observability built in.",
    capabilities: ["React Native", "Expo EAS", "Offline-first", "Push & Deep Links"],
  },
  {
    id: "web",
    number: "02",
    title: "Web Development",
    description:
      "Fast, accessible product interfaces built with React, Next.js and TypeScript — design-system-driven, SEO-ready, measured in Core Web Vitals.",
    capabilities: ["Next.js", "TypeScript", "Design Systems", "Performance"],
  },
  {
    id: "backend",
    number: "03",
    title: "Backend Development",
    description:
      "APIs and services designed for scale — typed contracts, event-driven flows, background jobs, and databases modelled around real business rules.",
    capabilities: ["Node.js", "Postgres", "REST & GraphQL", "Event Systems"],
  },
  {
    id: "devops",
    number: "04",
    title: "Deployment & DevOps",
    description:
      "Production infrastructure that stays boring — containers, IaC, CI pipelines, monitoring, and cost-aware deploys on AWS, Vercel, and bare metal.",
    capabilities: ["Docker", "AWS", "CI/CD", "Observability"],
  },
];
