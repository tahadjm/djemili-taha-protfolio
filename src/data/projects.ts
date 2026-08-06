import { TechStack, type Project } from "@/types";

export const projects: Project[] = [
  // {
  //   slug: "rihla",
  //   number: "01",
  //   title: "Rihla",
  //   category: "Travel · Booking Platform",
  //   description:
  //     "A booking and operations platform for Umrah and tourism agencies — multi-organization, role-based, and built for real agency workflows.",
  //   role: "Full-Stack Software Engineer",
  //   year: "2026",
  //   tech: [
  //     TechStack.NextJS,
  //     TechStack.TypeScript,
  //     TechStack.PostgreSQL,
  //     TechStack.DrizzleORM,
  //     TechStack.BetterAuth,
  //   ],
  //   featured: true,
  //   overview:
  //     "Rihla is a booking and operations platform for Umrah and tourism agencies, unifying bookings, payments, documents, and multi-org collaboration in one system.",
  //   problem:
  //     "Agencies run bookings, payments, refunds, and pilgrim documents across spreadsheets and chat threads — with no shared source of truth and no role separation.",
  //   solution:
  //     "A multi-organization platform with role-based workflows for agents, managers, admins, and external collaborators, plus safe booking, payment, and document flows.",
  //   responsibilities: [
  //     "Built role-based workflows across multiple organizations",
  //     "Hardened booking, payment, refund, and customer flows",
  //     "Shipped multilingual UI, secure file storage, and PDF generation",
  //     "Owned testing, production config, and performance work",
  //   ],
  //   images: [
  //     {
  //       src: "/images/placholder.svg",
  //       url: "/images/placholder.svg",
  //       alt: "Rihla project preview",
  //       order: 1,
  //     },
  //   ],
  //   engineering: [
  //     {
  //       title: "Role-based access",
  //       body: "Fine-grained permissions across agents, managers, admins, and external collaborators in a multi-org model.",
  //     },
  //     {
  //       title: "Safer business logic",
  //       body: "Stronger validation across booking, payment, and refund flows to prevent inconsistent financial state.",
  //     },
  //     {
  //       title: "Documents & PDFs",
  //       body: "Secure file storage and PDF generation for contracts, vouchers, and traveler documents.",
  //     },
  //   ],
  //   architecture:
  //     "Next.js · TypeScript · PostgreSQL · Drizzle ORM · Better Auth · secure file storage · PDF generation.",
  //   results: [
  //     { label: "Org roles", value: "4+" },
  //     { label: "Languages", value: "Multi" },
  //     { label: "Status", value: "Live" },
  //   ],
  // },
  {
    slug: "cap-compare",
    number: "01",
    title: "Cap Compare",
    category: "InsurTech · Web & Mobile",
    description:
      "An automobile insurance comparison platform spanning web, mobile, admin, and backend — quotations, pricing rules, and secure documents.",
    role: "Full-Stack Software Engineer (Freelance)",
    year: "2026",
    tech: [
      TechStack.NestJS,
      TechStack.Prisma,
      TechStack.PostgreSQL,
      TechStack.NextJS,
      TechStack.ReactNative,
      TechStack.Docker,
    ],
    featured: true,
    overview:
      "An end-to-end automobile insurance comparison stack — simulations, offers, onboarding, documents, and admin — across web and mobile.",
    problem:
      "Insurance shopping is opaque: pricing rules are hidden, providers are inconsistent, and document handling is manual and error-prone.",
    solution:
      "A unified platform where users simulate, compare, and apply, while admins manage providers, pricing rules, and applications in one back office.",
    responsibilities: [
      "NestJS APIs for auth, quotations, pricing, providers, and documents",
      "Next.js and React Native apps for simulation, comparison, and tracking",
      "Pricing logic and administrative workflows",
      "Automated testing and Linux deployments with Docker, Nginx, PM2",
    ],
    images: [
      {
        src: "/images/cap-compare/cover.webp",
        url: "/images/cap-compare/cover.webp",
        alt: "Cap Compare project preview",
        order: 1,
      },
    ],
    engineering: [
      {
        title: "Pricing engine",
        body: "Configurable pricing rules per provider with deterministic quotation output and full audit trail.",
      },
      {
        title: "Secure documents",
        body: "Encrypted upload and access flow for driver licenses, registrations, and application attachments.",
      },
      {
        title: "Cross-platform clients",
        body: "Shared contracts between Next.js web and React Native mobile app for consistent behavior.",
      },
    ],
    architecture:
      "NestJS · Prisma · PostgreSQL · Next.js · React Native · Docker · Nginx · PM2 on Linux.",
    results: [
      { label: "Surfaces", value: "Web · Mobile · Admin" },
      { label: "Delivery", value: "Freelance" },
    ],
  },
  {
    slug: "repasgo",
    number: "02",
    title: "RepasGo",
    category: "Food & Restaurants · Platform",
    description:
      "A food promotion and restaurant management platform linking customers, restaurants, and admins across mobile and web.",
    role: "Full-Stack Software Engineer",
    year: "2026",
    tech: [
      TechStack.NestJS,
      TechStack.DrizzleORM,
      TechStack.PostgreSQL,
      TechStack.ReactNative,
      TechStack.Expo,
      TechStack.Docker,
    ],
    featured: true,
    overview:
      "Customer and restaurant mobile apps, an admin interface, and a NestJS backend with orders, promotions, rewards, wallets, and commissions.",
    problem:
      "Restaurants need a lightweight way to promote offers and manage orders without gluing five different tools together.",
    solution:
      "One platform covering auth, catalog, promotions, orders, rewards, wallets, and commissions — with production-grade infrastructure.",
    responsibilities: [
      "NestJS APIs for auth, restaurants, products, promotions, orders, rewards, wallets, commissions",
      "Customer & restaurant React Native apps with Expo",
      "Admin dashboard with React, Vite, TypeScript",
      "Production infra: Docker, Linux, Nginx, PM2, SSL, migrations, push",
    ],
    images: [
      {
        src: "/images/repasgo/cover.webp",
        url: "/images/repasgo/cover.webp",
        alt: "RepasGo project preview",
        order: 1,
      },
    ],
    engineering: [
      {
        title: "Wallets & commissions",
        body: "Money movement between customers, restaurants, and the platform with auditable transactions.",
      },
      {
        title: "Push & media",
        body: "Reliable push notifications and media upload pipeline for menus, promotions, and receipts.",
      },
    ],
    architecture:
      "NestJS · Drizzle ORM · PostgreSQL · React Native + Expo · React + Vite admin · Docker · Nginx · PM2 · SSL.",
    results: [
      { label: "Apps", value: "3" },
      { label: "Status", value: "Live" },
    ],
  },
  {
    slug: "ecotil",
    number: "03",
    title: "Ecotil",
    category: "Business Website · Digital Product",
    description:
      "A polished product website for Ecotil — clear positioning, responsive sections, and a clean marketing experience for web visitors.",
    role: "Frontend Software Engineer",
    year: "2026",
    tech: [TechStack.NextJS, TechStack.React, TechStack.TypeScript],
    overview:
      "Ecotil is a public-facing product website focused on presenting the brand, product value, and key information through a clean responsive interface.",
    problem:
      "The product needed a professional web presence that explains the offer quickly, builds trust, and works well across desktop and mobile.",
    solution:
      "A focused landing experience with structured sections, responsive layouts, clear calls to action, and a polished visual direction.",
    responsibilities: [
      "Built responsive landing page sections",
      "Implemented clean UI components and page structure",
      "Optimized the experience for desktop and mobile visitors",
      "Prepared the project for deployment on Vercel",
    ],
    images: [
      {
        src: "/images/ecotil/cover.webp",
        url: "/images/ecotil/cover.webp",
        alt: "Ecotil project preview",
        order: 1,
      },
    ],
    engineering: [
      {
        title: "Responsive marketing UI",
        body: "Reusable sections and responsive layouts keep the website clear, polished, and easy to scan on every device.",
      },
      {
        title: "Product positioning",
        body: "Structured content blocks make the offer easier to understand and guide visitors toward the next action.",
      },
    ],
    architecture: "Next.js · React · TypeScript · Vercel.",
    results: [
      { label: "Website", value: "Live" },
      { label: "Scope", value: "Landing page" },
    ],
  },
  {
    slug: "ubma-ceil",
    number: "04",
    title: "UBMA CEIL",
    category: "EdTech · Web Platform",
    description:
      "A language training management platform — formations, enrollments, attendance, scheduling, payments, and certificates.",
    role: "Full-Stack Software Engineer",
    year: "2026",
    tech: [
      TechStack.NextJS,
      TechStack.NestJS,
      TechStack.PostgreSQL,
      TechStack.DrizzleORM,
      TechStack.TypeScript,
    ],
    overview:
      "A single system to run a language institute end-to-end — from enrollment to certificate delivery.",
    problem:
      "Formations, enrollments, attendance, scheduling, and payments were spread across disconnected tools.",
    solution:
      "A Next.js + NestJS platform with role-based access, Chargily Pay, email notifications, and E2E tests.",
    responsibilities: [
      "Formations, enrollments, attendance, scheduling, certificates",
      "Chargily Pay integration and email notifications",
      "Role-based access and end-to-end tests",
    ],
    images: [
      {
        src: "/images/ubma/cover.webp",
        url: "/images/ubma/cover.webp",
        alt: "UBMA CEIL project preview",
        order: 1,
      },
    ],
    engineering: [
      {
        title: "Payments & certificates",
        body: "Chargily Pay integration paired with automated certificate delivery closes the enrollment loop.",
      },
    ],
    architecture: "Next.js · NestJS · PostgreSQL · Drizzle ORM · TypeScript · Chargily Pay.",
    results: [{ label: "Scope", value: "End-to-end" }],
  },
  {
    slug: "capfun",
    number: "05",
    title: "CapFun Seraidi",
    category: "Leisure · Booking",
    description:
      "An adventure park booking platform — scheduling, availability, reservations, admin tools, and Chargily Pay.",
    role: "Full-Stack Software Engineer",
    year: "2025",
    tech: [
      TechStack.NextJS,
      TechStack.NestJS,
      TechStack.Prisma,
      TechStack.PostgreSQL,
      TechStack.TypeScript,
    ],
    overview:
      "A booking platform for an adventure park with scheduling, availability, reservations, and full admin control.",
    problem:
      "Park operators need a booking system that respects capacity and stays consistent under real reservation load.",
    solution:
      "A Next.js + NestJS platform with availability, scheduling, admin tools, and Chargily Pay for payments.",
    responsibilities: [
      "Scheduling and availability",
      "Reservations and admin tools",
      "Chargily Pay integration",
    ],
    images: [
      {
        src: "/images/capfun/cover.webp",
        url: "/images/capfun/cover.webp",
        alt: "CapFun Seraidi project preview",
        order: 1,
      },
    ],
    engineering: [
      {
        title: "Availability model",
        body: "A capacity-aware scheduling model that keeps reservations consistent across concurrent bookings.",
      },
    ],
    architecture: "Next.js · NestJS · Prisma · PostgreSQL · Chargily Pay.",
    results: [{ label: "Bookings", value: "Live" }],
  },
  {
    slug: "forest-adventure",
    number: "06",
    title: "Forest Adventure",
    category: "Tourism · Multi-Park Booking",
    description:
      "A multi-park booking platform with configurable activities, pricing, schedules, and availability.",
    role: "Full-Stack Software Engineer",
    year: "2023",
    tech: [
      TechStack.NextJS,
      TechStack.NestJS,
      TechStack.PostgreSQL,
      TechStack.Prisma,
      TechStack.TypeScript,
    ],
    overview:
      "One platform for multiple adventure parks — configurable activities, pricing, and schedules from a single admin.",
    problem:
      "Each park had different activities, prices, and schedules with no shared operational tooling.",
    solution:
      "A configurable multi-park booking core with customer and admin workflows on a single Next.js + NestJS stack.",
    responsibilities: [
      "Customer booking workflows",
      "Admin configuration for activities and pricing",
      "Schedules and availability",
    ],
    images: [
      {
        src: "/images/placholder.svg",
        url: "/images/placholder.svg",
        alt: "Forest Adventure project preview",
        order: 1,
      },
    ],
    engineering: [
      {
        title: "Configurable core",
        body: "One booking core drives all parks; per-park settings control activities, pricing, and schedules.",
      },
    ],
    architecture: "Next.js · NestJS · PostgreSQL · Prisma · TypeScript.",
    results: [{ label: "Parks", value: "Multi" }],
  },
  {
    slug: "welcoss",
    number: "07",
    title: "Welcoss",
    category: "Fleet Management · SaaS",
    description:
      "A fleet management platform for vehicles, users, forms, and operational data — end-to-end typed with tRPC.",
    role: "Full-Stack Software Engineer",
    year: "2026",
    tech: [
      TechStack.NextJS,
      TechStack.TRPC,
      TechStack.Prisma,
      TechStack.TypeScript,
      TechStack.PostgreSQL,
    ],
    overview:
      "A typed full-stack fleet platform where every workflow — from vehicles to forms — is a first-class, reusable building block.",
    problem:
      "Fleet operations sprawl across spreadsheets and ad-hoc tools, with weak validation and no shared data model.",
    solution:
      "A typed Next.js + tRPC app with reusable components and validated workflows for vehicles, users, and operational data.",
    responsibilities: [
      "Reusable components and full-stack workflows",
      "Database design and validation",
      "tRPC procedures, debugging, and product improvements",
    ],
    images: [
      {
        src: "/images/placholder.svg",
        url: "/images/placholder.svg",
        alt: "Welcoss project preview",
        order: 1,
      },
    ],
    engineering: [
      {
        title: "End-to-end types",
        body: "tRPC + Prisma give a single source of truth from database to client with zero hand-written glue.",
      },
    ],
    architecture: "Next.js · tRPC · Prisma · PostgreSQL · TypeScript.",
    results: [{ label: "Type-safety", value: "End-to-end" }],
  },
  // {
  //   slug: "gentina",
  //   number: "05",
  //   title: "Gentina",
  //   category: "Merchant Platform · Web",
  //   description:
  //     "A merchant platform for orders, catalogs, promotions, wallets, and shop profiles — built on a reusable design system.",
  //   role: "Frontend Software Engineer",
  //   year: "2025 – 2026",
  //   tech: [TechStack.NextJS, TechStack.React, TechStack.TypeScript, TechStack.DjangoREST],
  //   overview:
  //     "A merchant-facing platform where shop owners run their catalog, orders, promotions, and wallet from a single, consistent interface.",
  //   problem:
  //     "Merchants were juggling scattered tools with inconsistent UX and no shared component language.",
  //   solution:
  //     "A Next.js + TypeScript platform on a reusable design system, integrated with a Django REST backend and multilingual content.",
  //   responsibilities: [
  //     "Orders, catalog, promotions, wallets, and shop profile interfaces",
  //     "Django REST integration and data fetching",
  //     "Filtering, multilingual content, and error handling",
  //   ],
  //   images: [
  //     {
  //       src: "/images/placholder.svg",
  //       url: "/images/placholder.svg",
  //       alt: "Gentina project preview",
  //       order: 1,
  //     },
  //   ],
  //   engineering: [
  //     {
  //       title: "Design system",
  //       body: "A reusable component library that unified merchant surfaces and kept iteration speed high.",
  //     },
  //   ],
  //   architecture: "Next.js · React · TypeScript · Django REST · reusable design system.",
  //   results: [{ label: "Surfaces", value: "Merchant · Ops" }],
  // },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
