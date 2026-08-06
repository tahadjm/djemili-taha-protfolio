import { writeFileSync, mkdirSync } from "fs";
import { projects } from "../src/data/projects";

// Determine the base site URL
const SITE_URL = process.env.VITE_SITE_URL || "https://tahadjemili.dev";

function generateSitemap() {
  const staticRoutes = ["", "work"];
  const dynamicRoutes = projects.map((p) => `projects/${p.slug}`);
  const allRoutes = [...staticRoutes, ...dynamicRoutes];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (route) => `  <url>
    <loc>${SITE_URL}/${route ? route : ""}</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
    <changefreq>${route === "" ? "weekly" : "monthly"}</changefreq>
    <priority>${route === "" ? "1.0" : route === "work" ? "0.8" : "0.6"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  try {
    mkdirSync("public", { recursive: true });
  } catch (e) {}

  writeFileSync("public/sitemap.xml", sitemapXml, "utf-8");
  console.log(`✅ Sitemap successfully generated at public/sitemap.xml with ${allRoutes.length} URLs.`);
}

function generateRobotsTxt() {
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

  try {
    mkdirSync("public", { recursive: true });
  } catch (e) {}

  writeFileSync("public/robots.txt", robotsTxt, "utf-8");
  console.log("✅ Robots.txt successfully generated at public/robots.txt");
}

generateSitemap();
generateRobotsTxt();
