import { TechStack, type Project } from "@/types";

/** Ordered by relevance. The first five appear on the homepage. */
export const projects: Project[] = [
  {
    slug: "rihla-pro",
    title: "RihlaPro",
    category: "Travel operations, SaaS",
    description:
      "The workspace Omra, Hajj and travel agencies use to run a season: trips, bookings, passports, payments and partner agencies.",
    role: "Full-stack software engineer",
    context: "Full-time, part of the Rihla team",
    period: "Feb 2026 to now",
    year: "2026",
    tech: [
      TechStack.NextJS,
      TechStack.TypeScript,
      TechStack.PostgreSQL,
      TechStack.DrizzleORM,
      TechStack.BetterAuth,
      TechStack.TriggerDev,
      TechStack.Playwright,
    ],
    color: "#1f6b4c",
    problem:
      "Agencies run a whole Omra season on phone calls, WhatsApp and spreadsheets. Passport details are typed by hand, two agents can sell the same room, and nobody shares the same picture of a booking.",
    solution:
      "One multi-organization platform covers the season from passport scan to voucher. Capacity is shared between selling agencies, payments and refunds live next to the booking, and every screen works in Arabic, French and English.",
    contributions: [
      "Trips and bookings: flights, hotels, capacity, holds, approvals and cancellations",
      "Email ingestion: visa files that arrive by email are read and matched to the right traveller",
      "Passport scanning with photo cropping, and imports that turn a rooming list into bookings",
      "Room assignment for Mecca and Medina hotels, including family rooms and guides",
      "Payments, refunds, cancellation fees, supplier costs and profit per trip",
      "Background jobs for payment reminders, expiring holds and unpaid bookings",
      "Vouchers, invoices and airline manifests as PDFs, including right-to-left Arabic",
      "Unit, database and browser tests with Vitest and Playwright",
    ],
    engineering: [
      {
        title: "Software suggests, people decide",
        body: "Ingestion reads each visa file, spots duplicates and looks for the matching passenger. When the match isn't certain, it waits for a manager instead of guessing.",
      },
      {
        title: "A held seat has a deadline",
        body: "A hold takes a seat from everyone else, so it expires. The job checks the booking again under a lock before releasing it, so a payment made at the last second still counts.",
      },
      {
        title: "Many agencies, one system",
        body: "Each organization has its own workspace and roles, while partner agencies can sell from the same trip and see the same status.",
      },
      {
        title: "Validation before money moves",
        body: "Bookings, payments and refunds go through stricter checks, so mistakes surface in the form instead of in the accounts.",
      },
      {
        title: "Three languages, two directions",
        body: "Arabic, French and English share one set of components, with layouts that flip correctly for right-to-left reading.",
      },
    ],
    images: [
      {
        src: "/images/rihla-pro/cover.webp",
        alt: "RihlaPro homepage with the headline Run your Omra season without the chaos",
      },
      {
        src: "/images/rihla-pro/arabic.webp",
        alt: "RihlaPro homepage in Arabic, laid out right to left",
      },
      {
        src: "/images/rihla-pro/modules.webp",
        alt: "RihlaPro modules, including passport scanning, vouchers and analytics",
      },
    ],
    page: { src: "/images/rihla-pro/page.webp", width: 1600, height: 4222 },
    phones: [
      { src: "/images/rihla-pro/phone-1.webp", alt: "RihlaPro homepage on a phone" },
      { src: "/images/rihla-pro/phone-2.webp", alt: "RihlaPro modules on a phone" },
      { src: "/images/rihla-pro/phone-3.webp", alt: "RihlaPro homepage in Arabic on a phone" },
    ],
    links: [{ label: "Visit RihlaPro", href: "https://www.rihlapro.com/en" }],
  },
  {
    slug: "cap-compare",
    title: "Cap Go Compare",
    category: "Insurance, web and mobile",
    description:
      "Compare car insurance offers from six companies in Algeria and get a quote in minutes.",
    role: "Full-stack software engineer",
    context: "Freelance",
    period: "Feb 2026 to Jul 2026",
    year: "2026",
    tech: [
      TechStack.NestJS,
      TechStack.Prisma,
      TechStack.PostgreSQL,
      TechStack.NextJS,
      TechStack.ReactNative,
      TechStack.Docker,
    ],
    color: "#f47a1c",
    problem:
      "Comparing car insurance in Algeria means contacting insurers one by one, then trying to line up different prices and guarantees.",
    solution:
      "Drivers describe their vehicle once and see the available offers side by side. Behind it, the team manages providers, pricing rules, applications and documents from a back office.",
    contributions: [
      "Quotation journeys on the web with Next.js and on mobile with React Native",
      "NestJS services for pricing, quotations, providers, applications and documents",
      "Pricing validation and back-office workflows",
      "Automated tests and Linux deployments with Docker, Nginx and PM2",
    ],
    engineering: [
      {
        title: "Pricing rules per provider",
        body: "Every insurer calculates differently. Rules are kept separate for each provider and return results in one comparable format.",
      },
      {
        title: "One API, three clients",
        body: "The website, mobile app and back office all use the same NestJS services, so a quote means the same thing everywhere.",
      },
    ],
    images: [
      {
        src: "/images/cap-compare/cover.webp",
        alt: "Cap Go Compare homepage showing insurance offers compared side by side",
      },
      {
        src: "/images/cap-compare/steps.webp",
        alt: "The three steps to compare insurance offers on Cap Go Compare",
      },
      {
        src: "/images/cap-compare/contact.webp",
        alt: "Contact form on the Cap Go Compare website",
      },
    ],
    page: { src: "/images/cap-compare/page.webp", width: 1600, height: 4222 },
    phones: [
      { src: "/images/cap-compare/phone-1.webp", alt: "Cap Go Compare homepage on a phone" },
      { src: "/images/cap-compare/phone-2.webp", alt: "The comparison steps on a phone" },
      { src: "/images/cap-compare/phone-3.webp", alt: "The contact form on a phone" },
    ],
    links: [{ label: "Visit Cap Go Compare", href: "https://capgocompare.com" }],
  },
  {
    slug: "repasgo",
    title: "RepasGo",
    category: "Anti-waste food, mobile and web",
    description:
      "An app for reserving surplus meals from nearby restaurants in Algeria at a reduced price.",
    role: "Full-stack software engineer",
    context: "Product team",
    period: "Jun 2026 to Sep 2026",
    year: "2026",
    tech: [
      TechStack.ReactNative,
      TechStack.Expo,
      TechStack.NestJS,
      TechStack.DrizzleORM,
      TechStack.PostgreSQL,
      TechStack.Docker,
    ],
    color: "#cfe3d0",
    problem:
      "Restaurants and food shops end the day with good food they can't sell, while people nearby would gladly buy it for less.",
    solution:
      "Customers find packs on a map, reserve in the app, then show a code and pay in cash at pickup. Restaurants publish packs and follow reservations in a separate app of their own.",
    contributions: [
      "Customer and restaurant apps in React Native and Expo",
      "NestJS and PostgreSQL APIs for menus, promotions, orders, rewards, wallets and commissions",
      "Administration interfaces in React",
      "Releases and infrastructure: Docker, Nginx, PM2, SSL, migrations and push notifications",
    ],
    engineering: [
      {
        title: "Two apps, two jobs",
        body: "Customers browse and reserve. Restaurants publish and hand over. Separate apps keep both simple while sharing one backend.",
      },
      {
        title: "Made for cash at pickup",
        body: "The reservation code connects an order in the app to a payment made in person, so no card is needed.",
      },
    ],
    images: [
      {
        src: "/images/repasgo/cover.webp",
        alt: "Three RepasGo app screens: nearby map, offer details and confirmed reservation",
      },
      {
        src: "/images/repasgo/website.webp",
        alt: "RepasGo website section showing example meal packs and prices",
      },
      {
        src: "/images/repasgo/partners.webp",
        alt: "RepasGo website page for restaurants and food shops",
      },
    ],
    page: { src: "/images/repasgo/page.webp", width: 1600, height: 4222 },
    phones: [
      { src: "/images/repasgo/phone-1.webp", alt: "RepasGo app: map of nearby restaurants" },
      { src: "/images/repasgo/phone-2.webp", alt: "RepasGo app: details of an offer" },
      {
        src: "/images/repasgo/phone-3.webp",
        alt: "RepasGo app: confirmed reservation with its pickup code",
      },
    ],
    links: [{ label: "Visit RepasGo", href: "https://repasgo.com" }],
    apps: [
      {
        name: "RepasGo",
        audience: "For customers",
        icon: "/images/repasgo/app-customer.webp",
        appStore: "https://apps.apple.com/dz/app/repasgo/id6792565662",
      },
      {
        name: "RepasGo Vendor",
        audience: "For restaurants and food shops",
        icon: "/images/repasgo/app-restaurant.webp",
        appStore: "https://apps.apple.com/dz/app/repasgo-vendor/id6792729194",
      },
    ],
  },
  {
    slug: "cosmo-beauty",
    title: "Cosmo Beauty Premium",
    category: "Beauty store, e-commerce",
    description:
      "An online beauty store for Algeria: makeup, skincare and perfume, delivered by wilaya and paid in cash on delivery.",
    role: "Full-stack developer",
    context: "Client project, team of two",
    period: "Dec 2026",
    year: "2026",
    tech: [
      TechStack.NextJS,
      TechStack.React,
      TechStack.PostgreSQL,
      TechStack.TailwindCSS,
      TechStack.Docker,
    ],
    color: "#6e0f2c",
    problem:
      "Selling beauty products across Algeria means a delivery fee for every wilaya, payment at the door, and stock that has to stay right when two people want the last item.",
    solution:
      "Customers browse by category or brand, order without an account and pay when the parcel arrives. The shop runs its catalogue, stock, orders and delivery rates from its own admin area.",
    contributions: [
      "Storefront with brand pages, filters, favourites, a persistent cart and search that forgives typos",
      "Checkout for Algerian mobile numbers, with home or pickup-point delivery",
      "Delivery rates per wilaya that the shop edits itself",
      "Admin area for products, photos, shades, brands, orders and customers",
      "Move from SQLite to PostgreSQL",
    ],
    engineering: [
      {
        title: "The last item sells once",
        body: "Each order locks its products while stock is checked and reserved. Two orders placed at the same moment wait their turn, and a repeated request returns the first order instead of creating another.",
      },
      {
        title: "Fewer fake orders",
        body: "Cash on delivery makes false orders cheap to place. Limits per phone number and per address keep them down without asking customers to sign up.",
      },
    ],
    images: [
      {
        src: "/images/cosmo-beauty/cover.webp",
        alt: "Cosmo Beauty Premium homepage with the headline Révélez votre éclat",
      },
      {
        src: "/images/cosmo-beauty/product.webp",
        alt: "Cosmo Beauty Premium product page with price, stock and add to cart button",
      },
      {
        src: "/images/cosmo-beauty/brands.webp",
        alt: "Cosmo Beauty Premium brand directory with logos and an A to Z index",
      },
    ],
    page: { src: "/images/cosmo-beauty/page.webp", width: 1600, height: 3857 },
    phones: [
      { src: "/images/cosmo-beauty/phone-1.webp", alt: "Cosmo Beauty Premium homepage on a phone" },
      { src: "/images/cosmo-beauty/phone-2.webp", alt: "A brand page on a phone" },
      { src: "/images/cosmo-beauty/phone-3.webp", alt: "A product page on a phone" },
    ],
    links: [{ label: "Visit Cosmo Beauty", href: "https://cosmo-premium-beauty.com" }],
  },
  {
    slug: "ubma-ceil",
    title: "UBMA CEIL",
    category: "Education platform",
    description:
      "A platform for a university language centre, from enrolment to verified certificate. 3rd place at BITHACK 2026.",
    role: "Full-stack developer",
    context: "Academic project",
    period: "Apr 2026 to now",
    year: "2026",
    tech: [
      TechStack.NextJS,
      TechStack.NestJS,
      TechStack.PostgreSQL,
      TechStack.DrizzleORM,
      TechStack.TypeScript,
    ],
    color: "#6f7fa8",
    problem:
      "Courses, enrolments, attendance, schedules and payments were spread across tools that didn't talk to each other.",
    solution:
      "Administrators, teachers and learners share one system. A learner can enrol, pay online, follow sessions and receive a certificate that anyone can verify.",
    contributions: [
      "Courses, enrolments, scheduling, attendance and certificates",
      "Online payments through Chargily Pay, with email notifications",
      "Permissions for administrators, teachers and learners",
      "Automated tests across the main journeys",
    ],
    engineering: [
      {
        title: "Built around the learner's path",
        body: "Enrolment, payment, attendance and certification are steps of one record, so nothing has to be copied between tools.",
      },
      {
        title: "Certificates you can check",
        body: "Certificates can be verified online instead of relying on a scan or a phone call.",
      },
    ],
    images: [
      {
        src: "/images/ubma/cover.webp",
        alt: "UBMA CEIL homepage with language courses and enrolment",
      },
      {
        src: "/images/ubma/steps.webp",
        alt: "The four steps to a certificate on UBMA CEIL: choose, enrol, follow and certify",
      },
      {
        src: "/images/ubma/certificate.webp",
        alt: "UBMA CEIL section about verifiable certificates, with a sample certificate",
      },
    ],
    page: { src: "/images/ubma/page.webp", width: 1600, height: 3334 },
    phones: [
      { src: "/images/ubma/phone-1.webp", alt: "UBMA CEIL homepage on a phone" },
      { src: "/images/ubma/phone-2.webp", alt: "The four steps to a certificate on a phone" },
      { src: "/images/ubma/phone-3.webp", alt: "Verifiable certificates on a phone" },
    ],
    links: [],
  },
  {
    slug: "ecotil",
    title: "Ecotil",
    category: "Company website",
    description:
      "A multilingual website for an Algerian aquaculture company developing a red tilapia hatchery.",
    role: "Frontend software engineer",
    context: "Client website",
    period: "2026",
    year: "2026",
    tech: [TechStack.NextJS, TechStack.React, TechStack.TypeScript],
    color: "#6fb3c4",
    problem:
      "Eco Til needed to explain a technical activity, and its partnership between Algeria and Indonesia, to partners who are not aquaculture specialists.",
    solution:
      "A focused website walks through the expertise, services and process in plain steps, with a clear way to start a technical discussion.",
    contributions: [
      "Responsive page sections and reusable interface components",
      "Translated content and routing",
      "Page structure that leads visitors towards a conversation",
    ],
    engineering: [
      {
        title: "Content kept apart from code",
        body: "All text lives in translation files, so the company can change wording or add a language without touching the layout.",
      },
    ],
    images: [
      { src: "/images/ecotil/cover.webp", alt: "Ecotil website homepage" },
      {
        src: "/images/ecotil/expertise.webp",
        alt: "Ecotil section explaining the partnership between Indonesia and Algeria",
      },
      {
        src: "/images/ecotil/method.webp",
        alt: "Ecotil section listing the steps from first discussion to production",
      },
    ],
    page: { src: "/images/ecotil/page.webp", width: 1600, height: 4222 },
    phones: [
      { src: "/images/ecotil/phone-1.webp", alt: "Ecotil homepage on a phone" },
      { src: "/images/ecotil/phone-2.webp", alt: "Ecotil expertise section on a phone" },
      { src: "/images/ecotil/phone-3.webp", alt: "Ecotil vision section on a phone" },
    ],
    links: [],
  },
  {
    slug: "capfun",
    title: "CapFun Seraidi",
    category: "Leisure booking",
    description:
      "A reservation system for an adventure park in Seraïdi, with schedules, availability and online payment.",
    role: "Full-stack developer",
    context: "Project",
    period: "Aug 2025 to Sep 2025",
    year: "2025",
    tech: [
      TechStack.NextJS,
      TechStack.NestJS,
      TechStack.Prisma,
      TechStack.PostgreSQL,
      TechStack.TypeScript,
    ],
    color: "#c4472c",
    problem:
      "Quad rides, paragliding and diving each have their own schedule and capacity, which is hard to manage by phone.",
    solution:
      "Visitors pick an activity and an available slot, then pay online. Staff manage schedules and reservations from an administration area.",
    contributions: [
      "Activity schedules and availability",
      "Reservations and administration tools",
      "Chargily Pay integration",
    ],
    engineering: [
      {
        title: "Availability first",
        body: "Schedules and capacity decide what can be booked, so visitors only see slots that are really open.",
      },
    ],
    images: [{ src: "/images/capfun/cover.webp", alt: "CapFun Seraidi booking website homepage" }],
    links: [],
  },
  {
    slug: "forest-adventure",
    title: "Forest Adventure",
    category: "Multi-park booking",
    description:
      "One booking application for several adventure parks, each with its own activities, rates and schedules.",
    role: "Full-stack developer",
    context: "Project",
    period: "2023",
    year: "2023",
    tech: [
      TechStack.NextJS,
      TechStack.NestJS,
      TechStack.PostgreSQL,
      TechStack.Prisma,
      TechStack.TypeScript,
    ],
    color: "#24382b",
    problem:
      "Every park had different activities, prices and opening times, with no shared way to manage them.",
    solution:
      "A single application where each park sets up its own activities, rates and schedules, and customers book through the same simple flow.",
    contributions: [
      "Customer booking workflow",
      "Administration for activities, rates and schedules",
      "Availability across several parks",
    ],
    engineering: [
      {
        title: "Settings instead of copies",
        body: "Parks differ by configuration, not by code, so one booking flow serves all of them.",
      },
    ],
    images: [{ src: "/images/forest-adventure/cover.webp", alt: "Forest Adventure title card" }],
    links: [],
  },
  {
    slug: "welcoss",
    title: "Welcoss",
    category: "Fleet management",
    description:
      "A fleet management platform for keeping vehicles, users, forms and operational records in one place.",
    role: "Full-stack software engineer",
    context: "Product team",
    period: "Dec 2025 to Apr 2026",
    year: "2026",
    tech: [
      TechStack.NextJS,
      TechStack.TRPC,
      TechStack.Prisma,
      TechStack.TypeScript,
      TechStack.PostgreSQL,
    ],
    color: "#b9c4dc",
    problem:
      "Fleet teams deal with many kinds of records, and each one needs its own forms, checks and history.",
    solution:
      "Reusable building blocks for forms and records, with types shared from the database to the screen.",
    contributions: [
      "Reusable components for vehicles, users, forms and records",
      "Full-stack workflows with tRPC and Prisma",
      "API validation and debugging",
    ],
    engineering: [
      {
        title: "Types from end to end",
        body: "With tRPC and Prisma, a change in the data model shows up as a type error in the interface before it reaches a user.",
      },
    ],
    images: [{ src: "/images/welcoss/cover.webp", alt: "Welcoss title card" }],
    links: [],
  },
];

export const featuredProjects = projects.slice(0, 5);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getNextProject = (slug: string) =>
  projects[(projects.findIndex((p) => p.slug === slug) + 1) % projects.length];
