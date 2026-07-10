import { writeFileSync } from "fs";
import { resolve } from "path";

const baseUrl = "https://webkik.co.in";

const staticRoutes = [
  "", "about-us", "branding", "career-page", "companyprofile", "contact",
  "creative-motion-graphic", "full-stack-development", "hybrid-app-development",
  "landing-page-development", "logo-design", "mobile-app-development",
  "mobile-development", "native-app-development", "performance-marketing",
  "privacy-policy", "projects", "seo", "social-media-marketing", "t&c",
  "ui-ux-design", "web-development", "web-mobile-design",
  "ai-chatbot-development", "ai-website-solutions", "ai-agent-development",
  "ai-video-generation", "ai-video-illustrations", "blogs",
];

// Blog post ids — keep in sync with src/constants/blog-data.ts
const blogIds = [1, 2, 3, 4, 5, 6, 7];

const today = new Date().toISOString().split("T")[0];

const escapeXml = (str) => str.replace(/&/g, "&amp;");

const urls = [
  ...staticRoutes.map((route) => `${baseUrl}/${route}${route ? "/" : ""}`),
  ...blogIds.map((id) => `${baseUrl}/blogs/${id}/`),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${escapeXml(url)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${url === baseUrl + "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${url === baseUrl + "/" ? "1.0" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

writeFileSync(resolve(process.cwd(), "dist/sitemap.xml"), xml);
console.log(`sitemap.xml written with ${urls.length} URLs`);
