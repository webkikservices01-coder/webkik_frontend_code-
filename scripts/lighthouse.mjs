// Runs Lighthouse (mobile + desktop) against the production build in dist/ and writes full HTML + JSON
// reports to lighthouse-reports/<timestamp>/. Open the .report.html files in any browser.
//
//   npm run build          (once, creates dist/)
//   npm run lighthouse     (all key pages, mobile + desktop)
//   npm run lighthouse -- /seo/ /contact/     (only these pages)
//   npm run lighthouse -- --no-tags           (block GTM / Meta Pixel to see the site's own score)
//
// The build is served by a tiny local server that behaves like the live host (gzip, long cache for
// hashed assets, folder index.html, real 404.html), so scores are representative.

import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import { createServer } from "http";
import { readFileSync, existsSync, statSync, writeFileSync, mkdirSync } from "fs";
import { join, extname, resolve } from "path";
import { gzipSync } from "zlib";

const args = process.argv.slice(2);
const noTags = args.includes("--no-tags");
const pages = args.filter((a) => a.startsWith("/"));
const PAGES = pages.length ? pages : ["/", "/web-development/", "/about-us/", "/contact/", "/projects/", "/blogs/1/"];

const dist = resolve("dist");
if (!existsSync(join(dist, "index.html"))) {
  console.error("dist/ not found. Run `npm run build` first.");
  process.exit(1);
}

// ---- local static server (mirrors production behaviour) -------------------------------------
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".woff2": "font/woff2", ".txt": "text/plain", ".xml": "application/xml", ".mp4": "video/mp4", ".pdf": "application/pdf" };
const COMPRESS = new Set([".html", ".js", ".css", ".json", ".svg", ".txt", ".xml"]);
const gz = new Map();
const server = createServer((req, res) => {
  const url = decodeURIComponent(req.url.split("?")[0]);
  let file = join(dist, url);
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!url.endsWith("/")) { res.writeHead(301, { Location: url + "/" }); return res.end(); }
    file = join(file, "index.html");
  }
  let status = 200;
  if (!file.startsWith(dist) || !existsSync(file)) { file = join(dist, "404.html"); status = 404; }
  const ext = extname(file);
  const headers = { "Content-Type": MIME[ext] || "application/octet-stream" };
  headers["Cache-Control"] = ext === ".html" ? "no-cache" : /\/assets\//.test(url) ? "public, max-age=31536000, immutable" : "public, max-age=15552000";
  let body = readFileSync(file);
  if (COMPRESS.has(ext) && /gzip/.test(req.headers["accept-encoding"] || "")) {
    if (!gz.has(file)) gz.set(file, gzipSync(body, { level: 9 }));
    body = gz.get(file); headers["Content-Encoding"] = "gzip"; headers["Vary"] = "Accept-Encoding";
  }
  headers["Content-Length"] = body.length;
  res.writeHead(status, headers);
  res.end(body);
});
await new Promise((r) => server.listen(0, r));
const base = `http://localhost:${server.address().port}`;

// ---- run ----------------------------------------------------------------------------------------
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const outDir = resolve("lighthouse-reports", stamp + (noTags ? "-no-tags" : ""));
mkdirSync(outDir, { recursive: true });

const chrome = await launch({ chromeFlags: ["--headless=new", "--no-sandbox"] });
const desktop = { extends: "lighthouse:default", settings: { formFactor: "desktop", screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }, throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1, requestLatencyMs: 0, downloadThroughputKbps: 0, uploadThroughputKbps: 0 } } };

const rows = [];
for (const path of PAGES) {
  for (const form of ["mobile", "desktop"]) {
    process.stdout.write(`${form.padEnd(8)} ${path} ... `);
    try {
      const r = await lighthouse(base + path, { port: chrome.port, output: ["html", "json"], logLevel: "error", ...(noTags ? { blockedUrlPatterns: ["*googletagmanager*", "*facebook.net*", "*google-analytics*"] } : {}) }, form === "desktop" ? desktop : undefined);
      if (r.lhr.runtimeError) throw new Error(r.lhr.runtimeError.message);
      const name = (path === "/" ? "home" : path.replace(/\//g, "")) + "-" + form;
      writeFileSync(join(outDir, name + ".report.html"), r.report[0]);
      writeFileSync(join(outDir, name + ".report.json"), r.report[1]);
      const c = r.lhr.categories, a = r.lhr.audits;
      const row = { page: path, device: form, perf: Math.round(c.performance.score * 100), a11y: Math.round(c.accessibility.score * 100), bp: Math.round(c["best-practices"].score * 100), seo: Math.round(c.seo.score * 100), lcp: a["largest-contentful-paint"].displayValue, tbt: a["total-blocking-time"].displayValue, cls: a["cumulative-layout-shift"].displayValue };
      rows.push(row);
      console.log(`perf ${row.perf} | a11y ${row.a11y} | best-practices ${row.bp} | seo ${row.seo} | LCP ${row.lcp} | TBT ${row.tbt} | CLS ${row.cls}`);
    } catch (e) {
      console.log("FAILED: " + e.message);
    }
  }
}
try { await chrome.kill(); } catch { /* Windows temp-dir cleanup can throw EPERM; harmless */ }
server.close();
writeFileSync(join(outDir, "summary.json"), JSON.stringify(rows, null, 2));
console.log(`\nReports saved in: ${outDir}`);
process.exit(0);
