// Vite's default public-dir copy silently skips dotfiles (anything starting with "."), so
// public/.htaccess never made it into dist/ even though "npm run build" reported success and
// every other static asset was there. Apache then fell back to its own default behaviour instead
// of the rules in public/.htaccess (no SPA rewrite, caching headers, gzip), which is exactly the
// kind of thing that's invisible locally and only shows up as live-site weirdness after deploy.
import { copyFileSync, readdirSync, existsSync } from "fs";
import { join } from "path";

const pub = "public";
const dist = "dist";
let copied = 0;
for (const name of readdirSync(pub)) {
  if (!name.startsWith(".")) continue;
  const src = join(pub, name);
  const dest = join(dist, name);
  if (existsSync(dest)) continue; // don't clobber something the copy step already placed there
  copyFileSync(src, dest);
  copied++;
  console.log(`[copy-dotfiles] ${src} -> ${dest}`);
}
if (copied === 0) console.log("[copy-dotfiles] nothing to copy");
