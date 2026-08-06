export type ProjectSlug =
  | "rihla"
  | "cap-compare"
  | "repasgo"
  | "welcoss"
  | "gentina"
  | "ubma-ceil"
  | "capfun"
  | "forest-adventure"
  | string;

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
  DjangoREST = "django-rest",
}

export interface Project {
  slug: ProjectSlug;
  number: string;
  title: string;
  category: string;
  description: string;
  role: string;
  year: string;
  tech: TechStack[];
  featured?: boolean;
  overview: string;
  problem: string;
  solution: string;
  responsibilities: string[];
  images: [ProjectImage, ...ProjectImage[]];
  engineering: { title: string; body: string }[];
  architecture: string;
  results: { label: string; value: string }[];
}

export interface ProjectImage {
  src: string;
  url: string;
  alt: string;
  order: number;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  capabilities: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  stack: string[];
}

export interface Social {
  label: string;
  href: string;
  handle: string;
}

export interface TechGroup {
  category: string;
  description: string;
  items: TechStack[];
}
