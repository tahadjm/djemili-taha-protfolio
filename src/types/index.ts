export type ProjectSlug =
  | "rihla"
  | "cap-compare"
  | "repasgo"
  | "welcoss"
  | "gentina"
  | "ubma-ceil"
  | "capfun"
  | "forest-adventure";

export interface Project {
  slug: ProjectSlug;
  number: string;
  title: string;
  category: string;
  description: string;
  role: string;
  year: string;
  tech: string[];
  featured?: boolean;
  overview: string;
  problem: string;
  solution: string;
  responsibilities: string[];
  gallery: number;
  engineering: { title: string; body: string }[];
  architecture: string;
  results: { label: string; value: string }[];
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
  items: string[];
}