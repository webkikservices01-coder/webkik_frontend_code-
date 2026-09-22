// Writes dist/sitemap.xml from the same route list the SEO module uses (src/seo/meta.ts),
// so new pages / blog posts can never be forgotten here.
import { createServer } from "vite";
import { writeFileSync } from "fs";
import { resolve } from "path";

const vite = await createServer({ server: { middlewareMode: true }, optimizeDeps: { noDiscovery: true }, appType: "custom", logLevel: "error" });
const { sitemapPaths, absoluteUrl } = await vite.ssrLoadModule("/src/seo/meta.ts");
await vite.close();

const today = new Date().toISOString().split("T")[0];
const escapeXml = (s) => s.replace(/&/g, "&amp;");
const home = absoluteUrl("/");
const urls = sitemapPaths().map(absoluteUrl);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${url === home ? "weekly" : "monthly"}</changefreq>
    <priority>${url === home ? "1.0" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

writeFileSync(resolve(process.cwd(), "dist/sitemap.xml"), xml);
console.log(`sitemap.xml written with ${urls.length} URLs`);
