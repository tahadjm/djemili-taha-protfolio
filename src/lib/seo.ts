// Configuration for site-wide SEO metadata

// Fallback to https://djemili-taha-protfolio.vercel.app if VITE_SITE_URL is not set
export const SITE_URL =
  import.meta.env.VITE_SITE_URL || "https://djemili-taha-protfolio.vercel.app";

export const SEO_CONFIG = {
  defaultName: "Taha Djemili",
  fullName: "Djemili Taha Abdelwadoud",
  nameVariations: ["Taha Djemili", "Djemili Taha", "Djemili Taha Abdelwadoud", "tahadjm"],
  defaultTitle: "Taha Djemili (Djemili Taha Abdelwadoud) — Senior Full Stack Software Engineer",
  defaultDescription:
    "Independent senior full-stack software engineer designing and building reliable web, mobile, and backend products end-to-end.",
  author: "Taha Djemili (Djemili Taha Abdelwadoud)",
};
