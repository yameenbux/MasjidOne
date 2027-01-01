/**
 * The masajid named on the public site.
 *
 * READ CONTENT RULES 5 AND 6 IN CLAUDE.md BEFORE ADDING A ROW. They are
 * the reason this file is a gated list rather than an array anyone can
 * push onto. The default for a customer is NOT to be named: the furthest
 * ordinary copy goes is "a mosque in Bolton".
 *
 * A row may set `live: true` only when ALL THREE of these hold. They are
 * not a style guide; each one is why the exception was granted at all.
 *
 *   1. WRITTEN PERMISSION IS HELD, covering the name, the mark and the
 *      captures. Permission to use a name is not an obligation to use
 *      it, but using one without permission is not ours to do.
 *   2. THERE IS SOMETHING VERIFIABLE UNDERNEATH. Rule 6 bars customer
 *      logos outright and bends for Taiyabah only because a committee
 *      can open their website, their app and their hall screen and
 *      check. "A logo with nothing verifiable beneath it is exactly
 *      what this rule still forbids."
 *   3. THE CAPTURES CONTAIN NO REAL CHILD'S RECORD AND NO FAMILY'S FEE
 *      HISTORY. See public/devices/README.md.
 *
 * Naming a masjid never moves a usage claim. A masjid whose madrasah has
 * submitted no register is still "built, and in a masjid" — see rule 1.
 */
export type MasjidClient = {
  slug: string;
  /** As the masjid writes it. */
  name: string;
  town: string;
  /** Rendered on the public site. See the three conditions above. */
  live: boolean;
  mark?: string;
  surfaces: { hall?: string; web?: string; app?: string };
  links?: { label: string; href: string }[];
  /** What a visitor is looking at, and when it was taken. */
  capturedOn?: string;
};

export const CLIENTS: MasjidClient[] = [
  {
    slug: "taiyabah",
    name: "Taiyabah Masjid",
    town: "Bolton",
    // Permission held since 24 December 2026; website, app and hall screen
    // are all live and checkable; captures carry no pupil data.
    live: true,
    mark: "/clients/taiyabah-mark.webp",
    surfaces: {
      hall: "/clients/taiyabah-hall-screen.webp",
      web: "/clients/taiyabah-website.webp",
      app: "/clients/taiyabah-app.webp",
    },
    links: [
      { label: "Their app on the App Store", href: "https://apps.apple.com/gb/app/taiyabah-masjid/id6822250468" },
      { label: "On Google Play", href: "https://play.google.com/store/apps/details?id=com.taiyabahmasjid.app" },
      { label: "Their website", href: "https://www.taiyabahmasjid.com" },
    ],
    capturedOn: "24 December 2026",
  },
  // A SECOND MASJID IS NOT LISTED HERE, AND THE OMISSION IS THE POINT.
  //
  // This repository is public, and content rule 5 covers code comments
  // and committed documentation, not only rendered copy — "anything a
  // prospect, a crawler or a passer-by can read". So a masjid that has
  // not agreed to be named does not get named in this file either, and
  // neither does anything about their agreement with us: a customer's
  // commercial terms are theirs, and publishing one bespoke arrangement
  // also publishes that arrangements are bespoke.
  //
  // To add one, satisfy the three conditions above, then add the row
  // with their surfaces and `live: true`. Nothing else changes.
];

/** What the site actually renders. */
export const LIVE_CLIENTS = CLIENTS.filter((c) => c.live);
