import { TechStack, type TechGroup } from "@/types";

export const techStack: TechGroup[] = [
  {
    category: "Languages",
    description: "Type-safe foundations for every layer of a product.",
    items: [TechStack.TypeScript, TechStack.JavaScript, TechStack.Python],
  },
  {
    category: "Frontend",
    description: "Fast, accessible interfaces that feel considered.",
    items: [
      TechStack.React,
      TechStack.NextJS,
      TechStack.Vite,
      TechStack.Vue,
      TechStack.TailwindCSS,
      TechStack.TanStackQuery,
    ],
  },
  {
    category: "Backend",
    description: "Reliable services, clean contracts, and secure APIs.",
    items: [TechStack.NestJS, TechStack.Express, TechStack.TRPC, TechStack.Swagger],
  },
  {
    category: "Data",
    description: "Pragmatic persistence built for the shape of the product.",
    items: [
      TechStack.PostgreSQL,
      TechStack.MongoDB,
      TechStack.Redis,
      TechStack.Prisma,
      TechStack.DrizzleORM,
    ],
  },
  {
    category: "Mobile & delivery",
    description: "Native-feeling apps and dependable deployment workflows.",
    items: [TechStack.ReactNative, TechStack.Expo, TechStack.Docker, TechStack.GitHubActions],
  },
];
