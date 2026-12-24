import { writeFileSync } from "node:fs";
import { projects } from "../src/data/projects";
import { SITE_URL } from "../src/lib/site";

const paths = ["/", "/work", "/about", "/contact", ...projects.map((p) => `/projects/${p.slug}`)];

writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join("\n")}
</urlset>
`,
);

writeFileSync(
  "public/robots.txt",
  `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`,
);

console.log(`Generated sitemap.xml (${paths.length} URLs) and robots.txt for ${SITE_URL}`);
