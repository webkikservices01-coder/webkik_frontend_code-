// Build guard: fails the build if any page's static HTML has a wrong or duplicated canonical,
// a missing/duplicate title/H1/description, or a banned SEO leftover. Runs last in "npm run build".
import { readdirSync, readFileSync, existsSync } from "fs";
import { join, resolve, relative, sep } from "path";
import { createServer as createVite } from "vite";

const vite = await createVite({ server: { middlewareMode: true }, optimizeDeps: { noDiscovery: true }, appType: "custom", logLevel: "error" });
const { getSeo, getH1 } = await vite.ssrLoadModule("/src/seo/meta.ts");
await vite.close();

const decode = (t) => t.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");
const textOf = (h) => decode(h.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

const dist = resolve("dist");
const SITE = "https://webkik.co.in";

// Same rule the SEO module uses: "/" stays "/", everything else gets a trailing slash.
const expectedCanonical = (urlPath) => (urlPath === "/" ? `${SITE}/` : `${SITE}${urlPath}`);

const pages = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== "assets" && !e.name.endsWith("_files")) walk(p);
    } else if (e.name === "index.html") {
      const rel = relative(dist, dir).split(sep).join("/");
      pages.push({ file: p, urlPath: rel ? `/${rel}/` : "/" });
    }
  }
})(dist);

const problems = [];
const seen = new Map(); // canonical -> page
const DUPLICATE_OF = { "/mobile-development/": "/mobile-app-development/" }; // intentional canonicalTo

for (const { file, urlPath } of pages) {
  const html = readFileSync(file, "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const canon = [...html.matchAll(/<link[^>]+rel="canonical"[^>]*>/g)].map((m) => m[0].match(/href="([^"]+)"/)?.[1]?.replace(/&amp;/g, "&"));
  const want = expectedCanonical(DUPLICATE_OF[urlPath] ?? urlPath);

  if (canon.length !== 1) problems.push(`${urlPath}: ${canon.length} canonical tags (need exactly 1)`);
  else if (canon[0] !== want) problems.push(`${urlPath}: canonical is ${canon[0]} but should be ${want}`);
  else if (!DUPLICATE_OF[urlPath]) {
    if (seen.has(canon[0])) problems.push(`${urlPath}: same canonical as ${seen.get(canon[0])}`);
    seen.set(canon[0], urlPath);
  }

  const count = (re) => (html.match(re) || []).length;
  if (count(/<title[\s>]/g) !== 1) problems.push(`${urlPath}: expected 1 <title>, found ${count(/<title[\s>]/g)}`);
  if (count(/<h1[\s>]/g) !== 1) problems.push(`${urlPath}: expected 1 <h1>, found ${count(/<h1[\s>]/g)}`);
  if (count(/<meta name="description"/g) !== 1) problems.push(`${urlPath}: expected 1 meta description`);
  if (count(/property="og:url"/g) !== 1) problems.push(`${urlPath}: expected 1 og:url`);
  // Title / description / H1 must be exactly what the SEO sheet (src/seo/page-copy.json) says
  const seo = getSeo(urlPath);
  // Exactly one JSON-LD block: catches double-schema regressions (e.g. an old graph left in
  // alongside the new schema-plan one) that the tag-count checks above wouldn't notice.
  const ldCount = count(/<script[^>]+type="application\/ld\+json"/g);
  if (seo.jsonLd && ldCount !== 1) problems.push(`${urlPath}: expected 1 JSON-LD script, found ${ldCount}`);
  if (!seo.jsonLd && ldCount !== 0) problems.push(`${urlPath}: expected 0 JSON-LD scripts (none defined), found ${ldCount}`);
  const gotTitle = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? "");
  if (gotTitle !== seo.title) problems.push(`${urlPath}: title is "${gotTitle}" but should be "${seo.title}"`);
  const gotDesc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  if (gotDesc !== seo.description) problems.push(`${urlPath}: meta description differs from src/seo/meta.ts`);
  const wantH1 = getH1(urlPath)?.text;
  const gotH1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  if (wantH1 && gotH1 !== undefined && textOf(gotH1) !== wantH1) problems.push(`${urlPath}: H1 is "${textOf(gotH1)}" but should be "${wantH1}"`);
  if (!html.includes('<div id="prerender">')) console.warn(`[check-seo] warning: ${urlPath} has no prerendered body (head-only)`);
  if (/aggregateRating|SearchAction|TollFree|hreflang|gtag\/js|name="keywords"|codexshiva|ICBM/.test(html))
    problems.push(`${urlPath}: contains a banned SEO leftover`);
}

// .htaccess controls per-page serving, caching and gzip on Hostinger/Apache. Vite's publicDir copy
// skips dotfiles by default, so this guards against it silently going missing from a build again.
if (!existsSync(join(dist, ".htaccess"))) problems.push(".htaccess missing from dist/ (check scripts/copy-dotfiles.mjs ran)");

// 404.html must be noindex and must NOT carry any canonical (would point Google at the wrong page)
const nf = join(dist, "404.html");
if (!existsSync(nf)) problems.push("404.html missing");
else {
  const h = readFileSync(nf, "utf8").replace(/<!--[\s\S]*?-->/g, "");
  if (/rel="canonical"/.test(h)) problems.push("404.html has a canonical tag");
  if (!/noindex/.test(h)) problems.push("404.html is not noindex");
}

if (problems.length) {
  console.error(`\n[check-seo] FAILED (${problems.length})\n - ` + problems.join("\n - "));
  process.exit(1);
}
console.log(`[check-seo] OK: ${pages.length} pages, each with its own unique canonical, 1 title, 1 H1, 1 description`);
