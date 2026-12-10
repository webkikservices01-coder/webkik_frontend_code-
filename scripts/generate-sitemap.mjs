// Writes dist/sitemap.xml from the same route list the SEO module uses (src/seo/meta.ts),
// so new pages / blog posts can never be forgotten here.
import { createServer } from "vite";
import { writeFileSync } from "fs";
import { resolve } from "path";

const vite = await createServer({ server: { middlewareMode: true }, optimizeDeps: { noDiscovery: true }, appType: "custom", logLevel: "error" });
const { sitemapPaths, absoluteUrl, blogDate } = await vite.ssrLoadModule("/src/seo/meta.ts");
await vite.close();

const today = new Date().toISOString().split("T")[0];
const escapeXml = (s) => s.replace(/&/g, "&amp;");

// Legal pages matter least; blog posts keep their real publish date instead of the build date.
const LOW_PRIORITY = new Set(["/privacy-policy", "/t&c"]);
const entry = (path) => {
  const isHome = path === "/";
  const isBlogPost = path.startsWith("/blogs/");
  const priority = isHome ? "1.0" : LOW_PRIORITY.has(path) ? "0.3" : isBlogPost ? "0.6" : "0.8";
  const changefreq = isHome ? "weekly" : LOW_PRIORITY.has(path) ? "yearly" : "monthly";
  return `  <url>
    <loc>${escapeXml(absoluteUrl(path))}</loc>
    <lastmod>${blogDate(path) ?? today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
};

const paths = sitemapPaths();
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(entry).join("\n")}
</urlset>
`;

writeFileSync(resolve(process.cwd(), "dist/sitemap.xml"), xml);
console.log(`sitemap.xml written with ${paths.length} URLs`);
