export type Achievement = {
  id: string;
  eyebrow: string;
  title: string;
  place: string;
  year: string;
  organizer: string;
  location: string;
  summary: string;
  project: string;
  teammate?: string;
  image: string;
  imageAlt: string;
  projectHref?: string;
  highlights: string[];
  tech: string[];
};

export const achievements: Achievement[] = [
  {
    id: "bithack-2026",
    eyebrow: "Hackathon · BITHACK 2026",
    title: "3rd place at BITHACK",
    place: "03",
    year: "2026",
    organizer: "OSCA Club",
    location: "Badji Mokhtar Annaba University",
    summary:
      "Built UBMA CEIL, a platform that centralizes the full lifecycle of language formations for administrators, teachers, and learners.",
    project: "UBMA CEIL Platform",
    teammate: "Hamed Nedjmeddine Bougdah",
    image: "/images/profile.webp",
    imageAlt: "Taha Djemili holding the BITHACK third-place award",
    projectHref: "/projects/ubma-ceil",
    highlights: [
      "Formation creation",
      "Enrollment and payment",
      "Session scheduling",
      "Attendance tracking",
      "Certificate verification",
    ],
    tech: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Drizzle ORM",
      "TypeScript",
      "TanStack Query",
    ],
  },
];
