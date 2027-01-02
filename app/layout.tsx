import type { Metadata } from "next";
import "./globals.css";

import { BASE_PATH, SITE_ORIGIN, openGraphFor } from "@/lib/site";
import { StructuredData } from "@/components/structured-data";
import { CONTENT_SECURITY_POLICY } from "@/lib/security-policy";

/**
 * TITLE AND DESCRIPTION ARE WRITTEN FOR A SEARCH RESULT, not for the page.
 *
 * The page's own headline stays "The madrasah and the congregation, on one
 * system" — that is the line that does the work once somebody is reading. But
 * nobody searches for it, and nobody searches for "MasjidOne" either, because
 * there is no brand awareness to search with yet. A title has to carry the
 * words a committee actually types, and the two head terms are "mosque
 * management software" and "madrasah management software". This title holds
 * both without reading like a keyword list, and keeps the brand on the end.
 *
 * The description is kept under about 155 characters because Google truncates
 * roughly there; the old one ran to 251 and lost its point mid-sentence.
 *
 * THE SAME LIMIT APPLIES TO EVERY PAGE, and on 21 December 2026 seven of them
 * were over it — `/madrasah-software/` worst at 219, losing a third of itself
 * mid-clause. They were cut from the tail rather than reworded, because the
 * front of a description is the part that survives truncation: the head term
 * stays first and the detail goes. If you add a page, measure it.
 *
 * A NOTE THAT USED TO STAND HERE WAS WRONG AND IS WORTH CORRECTING RATHER THAN
 * DELETING. It said "parent access" had been removed from this description
 * because parent access is in development. It is not, and was not: it is built
 * and enforcing — see content rule 1 in CLAUDE.md, which records tagging it
 * "In development" across eleven places as a months-long error, corrected on
 * 1 October 2026. Keeping it out of this sentence is now purely a question of
 * the 155 characters, not of whether the claim is true.
 */
const TITLE = "Mosque and madrasah management software, UK — MasjidOne";
const DESCRIPTION =
  "Mosque and madrasah management software for UK masajid. Registers and fees joined to prayer times, the app, your website and donations at 0% commission.";

/**
 * Open Graph gets its own words. A search result is read by somebody hunting;
 * a shared link is read by a committee member being sent it by a friend, and
 * the keyword-led line is the wrong register for that. Neither claims parent
 * access.
 */
const SOCIAL_DESCRIPTION =
  "A UK mosque's madrasah and its congregation on one system — one record of the same family, reachable from both sides. Built and run for you, with 0% commission on donations.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: TITLE,
    template: "%s — MasjidOne",
  },
  description: DESCRIPTION,
  applicationName: "MasjidOne",
  authors: [{ name: "MasjidOne" }],
  creator: "MasjidOne",
  publisher: "MasjidOne",
  // NO DEFAULT CANONICAL HERE, deliberately. A canonical in the root layout is
  // inherited by every page that does not override it, so /privacy/ was telling
  // Google it was a duplicate of the home page and should not be indexed on its
  // own. Each page declares its own; the home page's lives in app/page.tsx.
  // Search Console. A Domain property verified by DNS TXT at the registrar is
  // the better route — it covers http, https, www and every subdomain at once,
  // and survives a host move. This meta tag is here for the URL-prefix
  // property, which is verified per-origin: set GOOGLE_SITE_VERIFICATION as a
  // repository variable and the tag appears; leave it unset and it does not.
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // Icons are emitted verbatim rather than resolved against metadataBase, so
  // each of these carries the base path itself. Two SVG favicons, picked by
  // prefers-color-scheme: the brass mark on the board for dark, the same mark
  // on paper for light. apple-touch-icon stays a PNG because iOS does not take
  // an SVG there.
  icons: {
    icon: [
      {
        url: `${BASE_PATH}/favicon-light-32.svg`,
        type: "image/svg+xml",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: `${BASE_PATH}/favicon-32.svg`,
        type: "image/svg+xml",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    shortcut: [{ url: `${BASE_PATH}/favicon-32.svg`, type: "image/svg+xml" }],
    apple: [{ url: `${BASE_PATH}/apple-touch-icon.png`, sizes: "180x180" }],
  },
  // Next replaces openGraph wholesale rather than merging it, so every page
  // builds its own block from one helper — see lib/site.ts. A fixed url here
  // used to make every shared sub-page link resolve to the home page.
  openGraph: openGraphFor("/", {
    title: "The madrasah and the congregation, on one system",
    description: SOCIAL_DESCRIPTION,
  }),
  twitter: {
    card: "summary_large_image",
    title: "The madrasah and the congregation, on one system",
    description: SOCIAL_DESCRIPTION,
    images: ["/social-card.png"],
  },
  other: {
    // Matches --paper. A meta tag cannot read a custom property, which is why
    // the design rules name this as one of the two hex exceptions.
    "theme-color": "#141312",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <head>
        {/*
          FIRST IN THE HEAD, deliberately: a meta CSP governs only what the
          parser meets after it, so anything above this line is unprotected.

          See lib/security-policy.ts for what this policy does and — more
          importantly — what it cannot do. Two things it does NOT do, so neither
          is mistaken for done: it does not stop injected inline script
          ('unsafe-inline' is unavoidable without a server to mint a nonce), and
          it carries no frame-ancestors, because browsers ignore that directive
          in meta form. Clickjacking stays open until /admin/ is served from
          somewhere that can set real headers.

          Strict-Transport-Security, X-Frame-Options and Permissions-Policy have
          no meta equivalent at all and are therefore absent rather than
          forgotten.
        */}
        <meta
          httpEquiv="Content-Security-Policy"
          content={CONTENT_SECURITY_POLICY}
        />
        {/*
          THE `js` CLASS IS SET HERE, SYNCHRONOUSLY, AND THAT PLACEMENT IS THE
          WHOLE POINT — it must run during parse, before the first paint.

          Every `html:not(.js)` rule in globals.css is a no-JS fallback: the
          hero's sticky 100vh stage becomes a plain stacked column, the reveal
          transforms are neutralised, and so on. Those rules are correct and
          must stay (the page has to read with JavaScript off).

          But site-behaviour.tsx used to add this class in a useEffect, i.e.
          after hydration. So every visitor WITH JavaScript — which is very
          nearly all of them — got the no-JS layout painted first, then watched
          it re-flow into the real one. On the home page that moved the <h1>
          210px down the screen about 400ms in. Measured at 1280x900:

              class added in useEffect (before)   CLS 0.164
              class added here, in the parser     CLS 0.0075

          Google's "good" threshold is 0.1, so this page was failing a Core Web
          Vital purely on the ordering of one line. The residual 0.0075 is the
          webfont swap and is not worth chasing.

          Do NOT move this into a component, a useEffect, next/script, or below
          the fold: anything that defers it past first paint restores the jump,
          and the jump is invisible to anyone who only tests on a warm cache.
          It sits after the CSP meta because that meta governs only what the
          parser meets after it, and `script-src` carries 'unsafe-inline'.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: 'document.documentElement.classList.add("js")',
          }}
        />
        {/* Send the full URL within our own origin, origin-only to anybody
            else, and nothing at all over a downgrade. */}
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@300;400;500;600&family=Archivo:wdth,wght@75..110,400..700&family=Instrument+Serif:ital@0;1&family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..500&display=swap"
        />
        {/* NASTALIQ FOR THE URDU GREETING ONLY, added 2 January 2027.

            Urdu is written in Nastaliq, not the Naskh the system fallback
            draws. Without this the Urdu and Arabic rows of the Languages
            section render near-identically, which to an Urdu reader looks
            like the same entry printed twice.

            IT IS SUBSET TO EXACTLY ONE STRING via `text=`, which is what
            makes it affordable: measured the day it went in, the full family
            fetches 159 kB for the Arabic block, this fetches 23 kB.

            THE TRAP THAT BUYS: the file holds the glyphs for that greeting
            and NOTHING else. Change the Urdu word in
            `components/site-sections.tsx` without changing `text=` here and
            it silently falls back to Naskh - no error, no build failure,
            just the duplicate look this was added to fix. The two strings
            must stay in step. Needs no CSP change: Google Fonts is already
            an allowed origin. */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu&text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%DB%8C%DA%A9%D9%85&display=swap" />
      </head>
      <body>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
