import { TechStack } from "@/types";

interface TechMeta {
  label: string;
  /** simpleicons.org slug; omitted when no icon exists for this tech */
  icon?: string;
}

export const techStackMeta: Record<TechStack, TechMeta> = {
  [TechStack.TypeScript]: { label: "TypeScript", icon: "typescript" },
  [TechStack.JavaScript]: { label: "JavaScript", icon: "javascript" },
  [TechStack.Python]: { label: "Python", icon: "python" },
  [TechStack.React]: { label: "React", icon: "react" },
  [TechStack.ReactNative]: { label: "React Native", icon: "react" },
  [TechStack.NextJS]: { label: "Next.js", icon: "nextdotjs" },
  [TechStack.Vite]: { label: "Vite", icon: "vite" },
  [TechStack.Vue]: { label: "Vue", icon: "vuedotjs" },
  [TechStack.TailwindCSS]: { label: "Tailwind CSS", icon: "tailwindcss" },
  [TechStack.TanStackQuery]: { label: "TanStack Query", icon: "reactquery" },
  [TechStack.NestJS]: { label: "NestJS", icon: "nestjs" },
  [TechStack.Express]: { label: "Express", icon: "express" },
  [TechStack.TRPC]: { label: "tRPC", icon: "trpc" },
  [TechStack.Swagger]: { label: "Swagger", icon: "swagger" },
  [TechStack.PostgreSQL]: { label: "PostgreSQL", icon: "postgresql" },
  [TechStack.MongoDB]: { label: "MongoDB", icon: "mongodb" },
  [TechStack.Redis]: { label: "Redis", icon: "redis" },
  [TechStack.Prisma]: { label: "Prisma", icon: "prisma" },
  [TechStack.DrizzleORM]: { label: "Drizzle ORM", icon: "drizzle" },
  [TechStack.Expo]: { label: "Expo", icon: "expo" },
  [TechStack.Docker]: { label: "Docker", icon: "docker" },
  [TechStack.GitHubActions]: { label: "GitHub Actions", icon: "githubactions" },
  [TechStack.BetterAuth]: { label: "Better Auth" },
  [TechStack.DjangoREST]: { label: "Django REST", icon: "django" },
};

export function getTechIconUrl(tech: TechStack, color: string) {
  const icon = techStackMeta[tech].icon;
  return icon ? `https://cdn.simpleicons.org/${icon}/${color}` : undefined;
}
