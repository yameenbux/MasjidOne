/**
 * Re-encode the hero captures from assets/devices-src/ into public/devices/.
 *
 * Run after replacing or adding a capture:
 *     node scripts/optimise-devices.mjs
 *
 * The originals are phone screenshots (1179x2556) and display captures
 * (1920x1080). The cards never render wider than about 600 CSS pixels, so even
 * at 2x device pixel ratio the sources are several times larger than anything
 * the browser can use. Left as-is they were 9.7MB; this brings them to ~0.4MB.
 *
 * Sources deliberately live outside public/, because everything under public/
 * is published verbatim and 9.7MB of unused PNG would ship on every deploy.
 */
import sharp from "sharp";
import { readdir, stat, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "assets/devices-src");
const OUT = path.join(ROOT, "public/devices");

/** Widest the card can render, doubled for retina and rounded up. */
const TARGET_WIDTH = {
  // Interface previews (current). Landscape screens render up to ~700 CSS px
  // in the previews section, phones to ~350, so these are roughly 2x.
  "hall-screen.png": 1300,
  "foyer-appeal.png": 1300,
  "website.png": 1400,
  "admin-committee.png": 1400,
  "admin-register.png": 1400,
  "admin-fees.png": 1400,
  "app-prayer-times.png": 760,
  "app-notices.png": 760,
  "app-giving.png": 760,
  "app-duas.png": 760,
  "app-parent.png": 760,
  "app-qibla-zakat.png": 760,

  // The founding masjid's captures, and one retired preview. These are NOT
  // emitted — see NOT_PUBLISHED below. They keep their entries only so that
  // the widths are recorded if any of them is ever put back on a page.
  "taiyabah-website-laptop.png": 1400,
  "timetable_landscape_raw.png": 1400,
  "foyer_landscape_raw.png": 1300,
  "timetable_portrait_raw.png": 700,
  "foyer_portrait_raw.png": 700,
  "times.png": 640,
  "donate.png": 640,
  "curriculum.png": 640,
  "duas.png": 640,
  "home.png": 640,
};

/**
 * Sources that are re-encoded for nobody, and must NOT reach public/.
 *
 * This bit exists because the instruction that stood in its place — a comment
 * saying "delete what you do not reference" — was duly ignored, and a run of
 * this script quietly published eleven unused images, among them the founding
 * masjid's own website, hall screen and app. Everything under public/ is
 * served at a guessable URL whether or not a page links to it, and CLAUDE.md
 * is explicit that the site shows no customer's captures. A comment asking
 * the next person to tidy up is not a control; a list the script enforces is.
 *
 * `app-qibla-zakat` is ours, simply retired, and was still on the bottle green
 * the December 2026 retheme left behind.
 */
const NOT_PUBLISHED = new Set([
  "taiyabah-website-laptop.png", "timetable_landscape_raw.png", "foyer_landscape_raw.png",
  "timetable_portrait_raw.png", "foyer_portrait_raw.png",
  "times.png", "donate.png", "curriculum.png", "duas.png", "home.png",
  "app-qibla-zakat.png",
]);

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC))
  .filter((f) => f.endsWith(".png"))
  .filter((f) => !NOT_PUBLISHED.has(f));
if (files.length === 0) {
  console.error(`No PNG sources in ${SRC}`);
  process.exit(1);
}

let before = 0;
let after = 0;

for (const file of files.sort()) {
  const src = path.join(SRC, file);
  const out = path.join(OUT, file.replace(/\.png$/, ".webp"));
  const meta = await sharp(src).metadata();
  const width = Math.min(TARGET_WIDTH[file] ?? 900, meta.width);

  await sharp(src)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(out);

  const b = (await stat(src)).size;
  const a = (await stat(out)).size;
  before += b;
  after += a;
  console.log(
    `${file.padEnd(32)} ${String(meta.width).padStart(4)}px ${(b / 1024).toFixed(0).padStart(5)}KB  ->  ${String(width).padStart(4)}px ${(a / 1024).toFixed(0).padStart(5)}KB`,
  );
}

console.log(
  `\nTOTAL ${(before / 1048576).toFixed(1)}MB -> ${(after / 1048576).toFixed(2)}MB (${(100 - (after / before) * 100).toFixed(1)}% smaller)`,
);
