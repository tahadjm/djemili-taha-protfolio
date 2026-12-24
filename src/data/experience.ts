import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    period: "Feb 2026 to now",
    role: "Full-stack software engineer",
    company: "Rihla",
    type: "Full-time, remote",
    summary:
      "I’m a full-time engineer on the team behind RihlaPro, the platform Omra and Hajj agencies use to run a season.",
    highlights: [
      "Work with the team on the core of the product: trips, bookings, room assignment, payments, refunds and supplier costs.",
      "Worked on email ingestion that reads incoming visa files, matches them to travellers and asks a manager when unsure.",
      "Contributed to passport scanning, booking imports, automatic reminders and the expiry of unpaid bookings.",
      "Help deliver Arabic, French and English interfaces and PDFs, backed by unit, database and browser tests.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Better Auth",
      "Trigger.dev",
      "Playwright",
    ],
    projectSlug: "rihla-pro",
  },
  {
    period: "Jun 2026 to Sep 2026",
    role: "Full-stack software engineer",
    company: "RepasGo",
    type: "Remote",
    summary:
      "I worked across an anti-waste food service: two mobile apps, the admin interface and the API behind them.",
    highlights: [
      "Built the customer and restaurant apps in React Native and Expo, plus administration interfaces in React.",
      "Developed NestJS and PostgreSQL APIs for menus, promotions, orders, loyalty rewards, wallets and commissions.",
      "Supported releases and infrastructure: Docker, Nginx, PM2, SSL, database migrations and push notifications.",
    ],
    stack: ["React Native", "Expo", "NestJS", "PostgreSQL", "Drizzle ORM", "Docker"],
    projectSlug: "repasgo",
  },
  {
    period: "Feb 2026 to Jul 2026",
    role: "Full-stack software engineer",
    company: "Cap Go Compare",
    type: "Freelance, remote",
    summary:
      "I built the web and mobile journeys that let drivers in Algeria compare insurance offers, and the services that price them.",
    highlights: [
      "Built insurance quotation journeys for web and mobile with Next.js, React Native and TypeScript.",
      "Developed NestJS and Prisma services for pricing, quotations, providers, applications and document uploads.",
      "Improved pricing validation, back-office workflows, automated tests and Linux deployments.",
    ],
    stack: ["Next.js", "React Native", "NestJS", "Prisma", "PostgreSQL"],
    projectSlug: "cap-compare",
  },
  {
    period: "Dec 2025 to Apr 2026",
    role: "Full-stack software engineer",
    company: "Welcoss",
    type: "Remote",
    summary: "I contributed to a fleet management platform with a fully typed stack.",
    highlights: [
      "Built reusable components and workflows for vehicles, users, forms and operational records.",
      "Contributed to database design, API validation and debugging across tRPC and Prisma.",
    ],
    stack: ["Next.js", "tRPC", "Prisma", "PostgreSQL"],
    projectSlug: "welcoss",
  },
  {
    period: "Aug 2025 to Jan 2026",
    role: "Frontend software engineer",
    company: "Gentina",
    type: "Remote",
    summary: "I built the dashboards merchants use to run their shops.",
    highlights: [
      "Developed merchant dashboards for catalogs, orders, promotions, wallets and shop administration.",
      "Integrated Django REST APIs and improved filters, multilingual content, data loading and error handling.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Django REST"],
  },
  {
    period: "Sep 2025 to Nov 2025",
    role: "Web and mobile software engineer",
    company: "Createk Solution",
    type: "Remote",
    summary: "I shipped mobile features and improved customer-facing websites.",
    highlights: [
      "Built React Native and Expo features with authentication and API integrations, and prepared builds with EAS.",
      "Improved responsiveness, performance, technical SEO and stability on customer-facing web interfaces.",
    ],
    stack: ["React Native", "Expo", "TypeScript"],
  },
];
