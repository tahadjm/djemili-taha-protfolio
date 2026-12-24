/** Every technology referenced by a project or the tech-stack section. Add a member here + a matching entry in `techStackMeta` (src/data/tech-meta.ts) to extend. */
export enum TechStack {
  TypeScript = "typescript",
  JavaScript = "javascript",
  Python = "python",
  React = "react",
  ReactNative = "react-native",
  NextJS = "nextjs",
  Vite = "vite",
  Vue = "vue",
  TailwindCSS = "tailwindcss",
  TanStackQuery = "tanstack-query",
  NestJS = "nestjs",
  Express = "express",
  TRPC = "trpc",
  Swagger = "swagger",
  PostgreSQL = "postgresql",
  MongoDB = "mongodb",
  Redis = "redis",
  Prisma = "prisma",
  DrizzleORM = "drizzle-orm",
  Expo = "expo",
  Docker = "docker",
  GitHubActions = "github-actions",
  BetterAuth = "better-auth",
  TriggerDev = "trigger-dev",
  Playwright = "playwright",
  DjangoREST = "django-rest",
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface ProjectApp {
  name: string;
  audience: string;
  icon: string;
  appStore: string;
  /** Leave out until the app is published. The page then shows "Coming soon". */
  googlePlay?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  /** One plain sentence: what it is and who it is for. */
  description: string;
  role: string;
  context: string;
  period: string;
  year: string;
  /** Leave empty to hide "Built with" on the project page. */
  tech: TechStack[];
  /** Backdrop colour, matched to the cover artwork. */
  color: string;
  problem: string;
  solution: string;
  contributions: string[];
  engineering: { title: string; body: string }[];
  images: [ProjectImage, ...ProjectImage[]];
  /** Full-page desktop capture that scrolls inside the laptop, with an "-800.webp" copy. */
  page?: { src: string; width: number; height: number };
  phones?: ProjectImage[];
  apps?: ProjectApp[];
  links: { label: string; href: string }[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  type: string;
  summary: string;
  highlights: string[];
  /** Leave empty to hide the stack line. */
  stack: string[];
  projectSlug?: string;
}

export interface Social {
  label: string;
  href: string;
  handle: string;
}
