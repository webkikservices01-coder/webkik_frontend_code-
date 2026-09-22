// Post-build step: turns the Vite SPA into real per-page HTML.
//
//   1. <head>: every page gets its own <title>, description, canonical, Open Graph, Twitter
//      tags and JSON-LD (from src/seo/meta.ts). No browser needed, so this ALWAYS works.
//   2. <body>: if Chrome/Edge is available, each route is rendered headlessly and its HTML is
//      saved inside <div id="prerender"> so crawlers that don't run JS (ChatGPT, Perplexity,
//      Claude, Bing, social scrapers...) see the real H1 and content. It is what browsers
//      paint first (fast first paint); the React app then swaps it for the live page
//      (src/components/PrerenderSwap.tsx).
//
// If no browser is found (e.g. a minimal CI image) the build still succeeds with step 1 only.
// Set CHROME_PATH to point at a Chrome/Chromium binary, or SKIP_PRERENDER=1 to skip step 2.

import { createServer as createVite } from "vite";
import { createServer as createHttp } from "http";
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync, readdirSync } from "fs";
import { resolve, extname, join } from "path";

const dist = resolve("dist");
const template = readFileSync(join(dist, "index.html"), "utf8");
if (!template.includes("<!--seo-head-->") || !template.includes("<!--prerender-->")) {
  throw new Error("dist/index.html is missing the <!--seo-head--> / <!--prerender--> markers");
}

// --- shared SEO module (same code the browser runs) ---------------------------------
const vite = await createVite({ server: { middlewareMode: true }, optimizeDeps: { noDiscovery: true }, appType: "custom", logLevel: "error" });
const { getSeo, seoToTags, tagsToHtml, allPaths } = await vite.ssrLoadModule("/src/seo/meta.ts");
await vite.close();

const headFor = (path) => tagsToHtml(seoToTags(getSeo(path)));
const paths = allPaths();

// --- optional: headless render of each route -----------------------------------------
const MIME = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif",
  ".svg": "image/svg+xml", ".ico": "image/x-icon", ".woff2": "font/woff2", ".woff": "font/woff", ".txt": "text/plain",
  ".xml": "application/xml", ".mp4": "video/mp4", ".pdf": "application/pdf",
};

const bodies = new Map();
async function renderBodies() {
  if (process.env.SKIP_PRERENDER) return console.log("[prerender] SKIP_PRERENDER set: head-only pages");
  let puppeteer, browser, server;
  try {
    puppeteer = (await import("puppeteer-core")).default;
    const { Launcher } = await import("chrome-launcher");
    const exe = process.env.CHROME_PATH || Launcher.getFirstInstallation();
    if (!exe) throw new Error("no Chrome/Chromium/Edge found");
    browser = await puppeteer.launch({ executablePath: exe, headless: true, args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu", "--disable-dev-shm-usage"], protocolTimeout: 120000 });
  } catch (err) {
    return console.warn(`[prerender] WARNING: browser unavailable (${err.message}). Wrote per-page <head> only; page bodies are NOT prerendered.`);
  }

  server = createHttp((req, res) => {
    const url = decodeURIComponent(req.url.split("?")[0]);
    const file = join(dist, url);
    if (file.startsWith(dist) && existsSync(file) && statSync(file).isFile() && extname(file) !== ".html") {
      res.writeHead(200, { "Content-Type": MIME[extname(file)] || "application/octet-stream" });
      return res.end(readFileSync(file));
    }
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(template); // SPA fallback: always the pristine template
  });
  await new Promise((r) => server.listen(0, r));
  const origin = `http://localhost:${server.address().port}`;

  const queue = [...paths];

  async function renderOne(path) {
    const page = await browser.newPage();
    try {
      // Background tabs pause requestAnimationFrame, which left entry animations frozen at their
      // initial state (opacity 0) in the snapshot. One page at a time, in the foreground.
      await page.bringToFront();
      await page.evaluateOnNewDocument(() => { window.__PRERENDER__ = true; });
      await page.setRequestInterception(true);
      page.on("request", (r) => {
        const u = r.url();
        const blocked = /googletagmanager|google-analytics|facebook\.net|facebook\.com|doubleclick/.test(u);
        if (blocked || ["image", "media", "font"].includes(r.resourceType())) r.abort().catch(() => {});
        else r.continue().catch(() => {});
      });
      await page.goto(origin + path, { waitUntil: "networkidle0", timeout: 60000 });
      await page.waitForSelector("#root h1", { timeout: 20000 });
      // Scroll through the page so in-view animations (whileInView) reach their final state, then snapshot.
      // (src/main.tsx turns entry animations into instant jumps while __PRERENDER__ is set.)
      await page.evaluate(async () => {
        const h = document.body.scrollHeight;
        for (let y = 0; y < h; y += 500) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 50));
        }
        window.scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 400));
      });
      // The snapshot is what browsers paint first, so it must be in its final visual state.
      const stuck = await page.evaluate(() => {
        const h = document.querySelector("#root h1");
        return !h || getComputedStyle(h).opacity !== "1";
      });
      if (stuck) throw new Error("H1 still animating/hidden in snapshot");
      return await page.evaluate(() => {
        const root = document.getElementById("root").cloneNode(true);
        root.querySelectorAll("script, canvas, iframe, noscript, [data-prerender-skip], [role=dialog]").forEach((n) => n.remove());
        return root.innerHTML;
      });
    } finally {
      await page.close().catch(() => {});
    }
  }

  const worker = async () => {
    for (let path; (path = queue.shift()); ) {
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          bodies.set(path, await renderOne(path));
          console.log(`[prerender] ok   ${path}`);
          break;
        } catch (err) {
          if (attempt === 3) console.warn(`[prerender] FAIL ${path}: ${firstLine(err.message)} (head-only)`);
        }
      }
    }
  };
  await Promise.all(Array.from({ length: 1 }, worker)); // sequential: see bringToFront() above
  await browser.close().catch(() => {});
  server.close();
}

// A failure here must never stop the head-only pages from being written.
const firstLine = (m) => String(m).split("\n")[0];
await renderBodies().catch((err) => console.warn(`[prerender] WARNING: body render aborted (${firstLine(err.message)}); using head-only for the rest.`));

// --- write files ---------------------------------------------------------------------
// Preload the Latin subset of the self-hosted font so it is on hand at first paint. Otherwise the
// static page paints in a fallback font and the live page (font loaded) is slightly larger, which
// makes the browser report a second, later Largest Contentful Paint.
const fontFile = existsSync(join(dist, "assets")) ? readdirSync(join(dist, "assets")).find((f) => /^geist-latin-wght-normal.*\.woff2$/.test(f)) : null;
const fontPreload = fontFile ? `<link rel="preload" href="/assets/${fontFile}" as="font" type="font/woff2" crossorigin />
    ` : "";

const build = (path, body) =>
  template
    .replace("<!--seo-head-->", () => fontPreload + headFor(path))
    .replace("<!--prerender-->", () => (body ? `<div id="prerender">${body}</div>` : ""));

for (const path of paths) {
  const out = path === "/" ? join(dist, "index.html") : join(dist, path, "index.html");
  mkdirSync(resolve(out, ".."), { recursive: true });
  writeFileSync(out, build(path, bodies.get(path)));
}
// Generic 404 (noindex) for hosts that support a custom 404.html
writeFileSync(join(dist, "404.html"), build("/__not-found__", ""));

console.log(`[prerender] ${paths.length} pages written (${bodies.size} with prerendered body)`);
