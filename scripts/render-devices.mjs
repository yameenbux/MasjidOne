/**
 * Render the interface previews from their HTML sources.
 *
 *     node scripts/render-devices.mjs        # all of them
 *     node scripts/render-devices.mjs hall-screen app-giving
 *
 * Then re-encode into public/devices/:
 *
 *     node scripts/optimise-devices.mjs
 *
 * WHY THIS EXISTS. The eleven previews used to be PNGs with no source a
 * stylesheet could reach, so the December 2026 retheme changed `:root`, carried
 * some 800 `var()` references with it, and left every one of them on the
 * retired bottle green for ten days. Nothing in the repository could re-colour
 * them and nothing could notice. They are now HTML that imports the same
 * tokens as the site, so the next palette change is a stylesheet edit and a
 * re-run of these two scripts.
 *
 * THE THREE SHAPES ARE FIXED and every call site sizes against them, so
 * changing one means changing the width and height attributes where the
 * preview is used. They are deliberately not square numbers: they are the
 * aspect ratios of the things they depict.
 */
import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

/* Playwright is deliberately NOT a devDependency. It pulls a browser download
   of a few hundred megabytes, and deploy.yml runs `npm ci` on every deploy, so
   adding it would tax each one for a script that runs by hand a few times a
   year. It is resolved from wherever it happens to be installed instead. */
const require_ = createRequire(import.meta.url);
let chromium;
for (const where of ["playwright", "playwright-core", "/opt/node-tools/node_modules/playwright"]) {
  try { ({ chromium } = require_(where)); break; } catch { /* try the next */ }
}
if (!chromium) {
  console.error(
    "Playwright is not installed. It is not a dependency of this repository\n" +
    "on purpose — see the note above. Install it just to run this script:\n\n" +
    "    npm i -g playwright && npx playwright install chromium\n"
  );
  process.exit(1);
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "assets/devices-src/src");
const OUT = path.join(ROOT, "assets/devices-src");

/** name -> [css width, css height]. Rendered at 2x into the PNG. */
const SHAPES = {
  "admin-register":   [1320, 840],
  "admin-fees":       [1320, 840],
  "admin-committee":  [1320, 840],
  "website":          [1320, 840],
  "hall-screen":      [1300, 766],
  "foyer-appeal":     [1300, 766],
  "app-prayer-times": [760, 1585],
  "app-notices":      [760, 1585],
  "app-giving":       [760, 1585],
  "app-parent":       [760, 1585],
  "app-duas":         [760, 1585],
};

const wanted = process.argv.slice(2);
const names = wanted.length ? wanted : Object.keys(SHAPES);
for (const n of names) {
  if (!SHAPES[n]) throw new Error(`unknown preview "${n}" — add it to SHAPES`);
}

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ args: ["--no-sandbox"] });

for (const name of names) {
  const [width, height] = SHAPES[name];
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await page.goto("file://" + path.join(SRC, `${name}.src.html`), { waitUntil: "networkidle" });
  // networkidle fires before the webfonts have painted, and a preview rendered
  // in the fallback face is the one failure that looks plausible enough to ship
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);

  // Nothing may sit outside the frame: a clipped list is deliberate, an
  // element hanging off the right edge is a bug that only a render shows.
  const spill = await page.evaluate(() => {
    const W = innerWidth;
    return [...document.querySelectorAll(".win *")]
      .filter((e) => {
        const r = e.getBoundingClientRect();
        // Three things are meant to cross the edge, and a check that warns
        // about them every run is a check nobody reads: the gold wash bleeds,
        // `.behind` is the second plane clipped by the frame on purpose, and
        // a chip rail runs off to the right the way iOS rails do.
        if (!r.width) return false;
        if (e.classList.contains("wash") || e.classList.contains("behind")
            || e.classList.contains("chip")) return false;
        return r.right > W + 1 || r.left < -1;
      })
      .map((e) => e.className.toString().slice(0, 30) || e.tagName);
  });
  if (spill.length) console.warn(`  ! ${name}: ${spill.length} element(s) outside the frame: ${spill.join(", ")}`);

  await page.screenshot({ path: path.join(OUT, `${name}.png`) });
  await page.close();
  console.log(`${name.padEnd(18)} ${width}x${height} @2x`);
}

await browser.close();
