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
  /** What a visitor is looking at. Per masjid, because "a live capture of
   *  a site you can go and open" and "a capture of a finished build that
   *  has not launched yet" are different claims and only one is true of
   *  each. Never share this line between two rows. */
  note: string;
  /** The three-column summary. Per masjid, for the same reason. */
  what?: { dt: string; dd: string }[];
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
    note:
      "Live screen captures taken on 24 December 2026 — the hall screen at 1920\u00d71080, the app at iPhone 18 Pro resolution. The times are their real timetable for that day. Open any of the three for yourself with the links above.",
    what: [
      { dt: "What they have", dd: "The website, the congregation app, the hall screens and the madrasah portal, which holds their roll \u2014 one record of one family behind all of it." },
      { dt: "What we built", dd: "The design, the front end and the back end. Every screen was drawn for this masjid \u2014 we do not theme a masjid; we design one." },
    ],
  },
  {
    slug: "salaam",
    name: "Masjid-e-Salaam",
    town: "Bolton",
    // Added 1 January 2027 on the founder's instruction, after the
    // position below was put to him twice with the evidence.
    //
    // WHAT IS TRUE, SO THE COPY STAYS ON IT. The website, the hall
    // screen and the app are built and were captured from the real
    // build. What is NOT yet true is that a committee can go and look:
    // masjidesalaam.com still serves the masjid's previous Joomla site,
    // the new build carries `X-Robots-Tag: noindex, nofollow` on every
    // path until launch, and both app store addresses are still empty
    // strings in their own config, so their site says "coming soon".
    //
    // So this row carries NO links and its note does not say "live".
    // The moment the domain cuts over and the store addresses are set,
    // add the links and change one sentence. Until then, claiming a
    // committee can check this would be the thing content rule 6 exists
    // to stop, and it would be checkable as false in one click.
    //
    // The app capture is the REAL app, not a mockup: their Expo project
    // has a `web` target, so `expo export --platform web` builds the
    // actual React Native source and a browser renders it. The screen
    // here is that build at 402x874, deviceScaleFactor 3. It shows the
    // same times as their hall screen above, off the same timetable,
    // which is the section's own claim holding for this masjid.
    live: true,
    mark: "/clients/salaam-mark.webp",
    surfaces: {
      hall: "/clients/salaam-hall-screen.webp",
      web: "/clients/salaam-website.webp",
      app: "/clients/salaam-app.webp",
    },
    note:
      "Captured from the finished build on 1 January 2027, before launch \u2014 the hall screen at 1920\u00d71080, the app built from its own source and rendered at iPhone resolution. All three show the same times, off one timetable. Their website moves to their own domain, and the app reaches both stores, shortly.",
    what: [
      { dt: "What they have", dd: "A website, a congregation app and hall screens, all reading one timetable, with the madrasah portal behind them." },
      { dt: "What we built", dd: "The design, the front end and the back end \u2014 navy and gold, nothing like the masjid above, because it was drawn for this masjid and not skinned from it." },
    ],
  },
];

/** What the site actually renders. */
export const LIVE_CLIENTS = CLIENTS.filter((c) => c.live);
