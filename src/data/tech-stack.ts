import type { TechGroup } from "@/types";

export const techStack: TechGroup[] = [
  { category: "Languages", items: ["JavaScript", "TypeScript", "Python"] },
  { category: "Frontend", items: ["React", "Next.js", "Vite", "Vue.js", "Tailwind CSS", "shadcn/ui", "TanStack Query"] },
  { category: "Backend", items: ["NestJS", "Express.js", "REST APIs", "Swagger", "JWT", "RBAC", "tRPC"] },
  { category: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Redis", "Prisma", "Drizzle ORM"] },
  { category: "Mobile", items: ["React Native", "Expo", "EAS", "iOS deployment", "Android deployment"] },
  { category: "DevOps & Tools", items: ["AWS", "Docker", "Linux", "Nginx", "PM2", "CI/CD", "GitHub", "Jira", "E2E testing"] },
];