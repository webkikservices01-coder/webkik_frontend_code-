// One-off / re-runnable image optimizer for /public.
//
// Two passes:
//   1. CONTENT pass — any image (site-wide) wider than CONTENT_MAX_WIDTH or over MIN_BYTES gets scaled
//      down and recompressed. 960px matches how big these images actually render: project/case-study
//      cards are at most ~33vw of a ~1400px container (~460px, 2x retina = ~920px); nothing in this
//      site is shown edge-to-edge at desktop width. (Never enlarges a smaller image.)
//   2. LOGO pass — the client-logo marquee (src/components/LogoComponent.tsx) renders every logo at
//      32–128px tall, but several source files were 700–2000px wide (a 688x363 logo shown at 64px
//      tall was still shipping 156 KB). These are read straight out of that file (LOGO_MAX_SIZE cap)
//      and always reprocessed, regardless of their current byte size, since the problem is resolution,
//      not compression. Their final pixel size is written to src/constants/logo-dims.json so
//      LogoComponent can reserve the right aspect ratio and stop the layout shift while they load.
//
// PNG -> palette-quantised, max compression   JPG -> mozjpeg   WebP -> quality 80
// A file is only overwritten if the result is at least 15% smaller (logo pass ignores this: shrinking
// resolution 5-10x always wins, and we still need its new dimensions for logo-dims.json even when a
// particular file happens not to shrink by 15%).
//
// Usage:  node scripts/optimize-images.mjs          (content pass + logo pass)
//         node scripts/optimize-images.mjs --dry    (report only, no writes)
// Originals are in git: `git checkout -- public` restores them.

import sharp from "sharp";
import { readdirSync, statSync, writeFileSync, readFileSync, existsSync } from "fs";
import { join, extname, resolve } from "path";

const CONTENT_MAX_WIDTH = 960;
const MIN_BYTES = 150 * 1024;
const LOGO_MAX_SIZE = 320; // longest side, in CSS px (2.5-5x the tallest logo slot: h-32 = 128px)
const DRY = process.argv.includes("--dry");

// Fixed-spec assets: their exact pixel size is declared elsewhere (OG/Twitter meta, favicon links,
// the logo's width/height in JSON-LD in src/seo/site.ts) and must never be silently resized. This list
// once cost og-image.png its required 1200x630 (shrunk to 960x504 by the general pass) — keep it in sync
// with src/seo/site.ts (OG_IMAGE, LOGO) and index.html's <link rel="icon"/"apple-touch-icon"> hrefs.
const EXCLUDE = new Set(["og-image.png", "apple-touch-icon.png", "favicon-32x32.png", "logo.png", "logo-mark.png"]);

async function recompress(buf, ext, { width, quality = 80 } = {}) {
  let img = sharp(buf, { animated: false }).rotate();
  if (width) img = img.resize({ width, withoutEnlargement: true });
  if (ext === ".png") img = img.png({ palette: true, quality: 82, compressionLevel: 9, effort: 8 });
  else if (ext === ".webp") img = img.webp({ quality, effort: 5 });
  else if (ext === ".avif") img = img.avif({ quality });
  else img = img.jpeg({ quality, mozjpeg: true });
  return img.toBuffer();
}

let before = 0;
let after = 0;
let changed = 0;

// ---- pass 1: general content images --------------------------------------------------------------
const files = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name.endsWith("_files")) continue; // saved third-party page assets
      walk(p);
    } else if (/\.(png|jpe?g|webp)$/i.test(e.name) && !EXCLUDE.has(e.name)) {
      const size = statSync(p).size;
      files.push({ p, size });
    }
  }
})("public");

for (const { p: f, size } of files) {
  const buf = readFileSync(f);
  const ext = extname(f).toLowerCase();
  const meta = await sharp(buf).metadata().catch(() => null);
  const oversized = meta?.width && meta.width > CONTENT_MAX_WIDTH;
  if (size < MIN_BYTES && !oversized) continue;
  before += buf.length;
  try {
    const out = await recompress(buf, ext, { width: CONTENT_MAX_WIDTH });
    if (out.length <= buf.length * 0.85) {
      if (!DRY) writeFileSync(f, out);
      after += out.length;
      changed++;
      console.log(`${(buf.length / 1048576).toFixed(1)} MB -> ${(out.length / 1048576).toFixed(2)} MB  ${f.replace(/\\/g, "/")}`);
    } else {
      after += buf.length;
    }
  } catch (err) {
    after += buf.length;
    console.warn(`skip ${f}: ${err.message}`);
  }
}

// ---- pass 2: trust-logo marquee (read straight from the component) -------------------------------
const logoComponentPath = resolve("src/components/LogoComponent.tsx");
const logoSrc = existsSync(logoComponentPath) ? readFileSync(logoComponentPath, "utf8") : "";
const localLogoPaths = [...logoSrc.matchAll(/src:\s*"(\/[^"]+\.(?:png|jpe?g|webp|avif))"/gi)].map((m) => m[1]);

const dims = {};
for (const rel of localLogoPaths) {
  const f = join("public", rel);
  if (!existsSync(f)) {
    console.warn(`logo pass: ${rel} referenced in LogoComponent.tsx but missing in public/`);
    continue;
  }
  const buf = readFileSync(f);
  const ext = extname(f).toLowerCase();
  before += buf.length;
  try {
    const out = await recompress(buf, ext, { width: LOGO_MAX_SIZE, quality: 85 });
    const meta = await sharp(out).metadata();
    dims[rel] = [meta.width, meta.height];
    if (out.length < buf.length) {
      if (!DRY) writeFileSync(f, out);
      after += out.length;
      changed++;
      console.log(`${(buf.length / 1024).toFixed(0)} KB -> ${(out.length / 1024).toFixed(0)} KB  ${f.replace(/\\/g, "/")} (logo, now ${meta.width}x${meta.height})`);
    } else {
      after += buf.length;
      const orig = await sharp(buf).metadata();
      dims[rel] = [orig.width, orig.height];
    }
  } catch (err) {
    after += buf.length;
    console.warn(`skip logo ${f}: ${err.message}`);
  }
}
if (!DRY && Object.keys(dims).length) {
  writeFileSync(resolve("src/constants/logo-dims.json"), JSON.stringify(dims, null, 2) + "\n");
  console.log(`\nsrc/constants/logo-dims.json written (${Object.keys(dims).length} logos)`);
}

console.log(`\n${DRY ? "[dry run] " : ""}${changed} file(s) changed: ${(before / 1048576).toFixed(0)} MB -> ${(after / 1048576).toFixed(0)} MB (of the files inspected)`);
