/**
 * One place for the site's absolute identity. Canonical URL, Open Graph tags,
 * the sitemap and robots.txt all derive from here.
 *
 * Set NEXT_PUBLIC_SITE_URL as a repository variable when a custom domain is in
 * place. Until then the GitHub Pages project URL is correct.
 *
 * This lives in lib/ rather than app/layout.tsx because a Next layout may only
 * export a default component and a fixed set of known names — any other named
 * export fails the build with a type error.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://yameenbux.github.io"
).replace(/\/+$/, "");

/** Origin plus any project-page base path, with no trailing slash. */
export const SITE_ORIGIN = `${SITE_URL}${BASE_PATH}`;

export { BASE_PATH };

/**
 * The inbox a demo request lands in, and the address printed wherever the site
 * offers one. Live since 4 October 2026.
 *
 * `info@` rather than `hello@` or `enquiries@` because it is the convention a
 * UK mosque committee already expects, and this is not a product that benefits
 * from sounding like a startup.
 *
 * Setting this is what switches on the contact line, the privacy policy's
 * subject-access route and the terms' contact section — all three read
 * CONTACT_READY, which derives from it.
 */
export const CONTACT_EMAIL = "info@masjidone.co.uk";

/**
 * Where a masjid that is already a customer goes when something is wrong.
 *
 * Separate from CONTACT_EMAIL from the first day, which costs nothing now and
 * saves changing every document later: when support becomes somebody else's
 * job it becomes their mailbox, and no contract, leaflet or screen has to
 * change to follow it.
 */
export const SUPPORT_EMAIL = "support@masjidone.co.uk";

/**
 * Where a subject access request goes. Split from CONTACT_EMAIL on 4 October
 * 2026, the day the alias was created.
 *
 * It forwards to the general inbox today, so nothing is read in two places —
 * but the legal pages name their own address, which means the day a request
 * needs routing, filtering or handing to somebody else, that happens at the
 * mail host and no page changes. A request under UK GDPR carries a one-month
 * statutory deadline; it should be separable from demo enquiries by then,
 * not after.
 */
export const PRIVACY_EMAIL = "privacy@masjidone.co.uk";

/**
 * The phone number on the contact page. Mosque committees ring rather than
 * write, so this is not decoration — for a good half of them it is the only
 * channel they will use. Empty string hides the line entirely rather than
 * printing a placeholder a committee might actually dial.
 *
 * EMPTIED ON 1 JANUARY 2027, at the founder's instruction, and the reasoning
 * above is the argument against doing it — kept rather than deleted so that
 * anyone restoring the number knows what it buys and what it costs. The
 * number was a personal mobile on a public page, which is a different thing
 * from a business line: it cannot be handed over, it cannot be switched off
 * out of hours, and it is scraped within days of going up. The founder line
 * in the contact panel now carries a direct address instead, so the personal
 * route still exists — it is written rather than dialled.
 *
 * If it ever goes back, put a business number here, not this one.
 */
export const CONTACT_PHONE = "";

/** `+441234 567890` -> `+441234567890`, which is what a tel: href needs. */
export const CONTACT_PHONE_HREF = CONTACT_PHONE.replace(/[^+\d]/g, "");

/**
 * The founder, named on the public site from 1 January 2027.
 *
 * SPELLING: two a's. "Yameen Bux" was inferred from a GitHub handle and
 * carried in `assets/email-signature/` unconfirmed for ten days; it was
 * wrong. Confirmed by him on 1 January 2027. Anything generated from that
 * folder before today has the wrong name in it.
 *
 * FOUNDER_EMAIL is his direct address, and it is deliberately not the same
 * as CONTACT_EMAIL: one reaches the business, this reaches the person, and
 * the distinction is the whole point of naming him at all.
 */
export const FOUNDER_NAME = "Yaameen Bux";
export const FOUNDER_EMAIL = "yameen@masjidone.co.uk";

/** True once CONTACT_EMAIL is a real address rather than the placeholder. */
export const CONTACT_READY = !CONTACT_EMAIL.endsWith("@masjidone.example");

/**
 * Where the demo request form POSTs.
 *
 * Deliberately an environment variable rather than a constant, because the
 * decision behind it is a hosting decision and has not been taken yet:
 *
 *   unset  — the form falls back to the visitor's own email client, carrying
 *            every answer prefilled in the body. No third party, no account,
 *            works today. The cost is that the visitor has to press send in
 *            their own mail app, and some will not.
 *   set    — the form POSTs there and the visitor never leaves the page. Any
 *            endpoint that accepts a form POST will do (Formspree and the like,
 *            or a Cloudflare Worker on a subdomain once one exists).
 *
 * Switching is a repository variable, not a code change, so the form does not
 * have to be rewritten the day the endpoint is chosen. Whatever is chosen has
 * to be named in the privacy policy as a processor before it goes live.
 */
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

/**
 * Where the Martyn's Law interest form posts. Derived from FORM_ENDPOINT so
 * there is one repository variable to set rather than two that can disagree —
 * the same Worker answers both paths.
 *
 * Falsy until the Worker is deployed, exactly like FORM_ENDPOINT, and the form
 * reads it the same way: empty means hand the answers to the visitor's own
 * mail client instead.
 */
export const INTEREST_ENDPOINT = FORM_ENDPOINT
  ? FORM_ENDPOINT.replace(/\/demo-request\/?$/, "") + "/martyns-law-interest"
  : "";

/**
 * Martyn's Law — the Terrorism (Protection of Premises) Act 2025.
 *
 * THE FIGURES AND DATES LIVE HERE AND NOWHERE ELSE, for the same reason the
 * pricing bands do: a number typed into prose is one the compiler cannot
 * check, and this page carries both a price and a commencement date that will
 * move. Grep for the £ sign after changing anything here.
 *
 * NOTHING IN THIS MODULE IS BUILT YET. The page says so in those words and
 * the launch is dated rather than present tense. It must not reach the
 * structured data as though a masjid could buy it today.
 */
export const MARTYNS_LAW = {
  /* NO `price` HERE ANY MORE. The standalone MasjidOne Safe plan was priced
     at £25 a month, decided 4 October 2026, and that figure was removed with
     the rest of the public pricing in November 2026. The decision stands; it
     is simply not published. It lives in founder/ and in a quote, and if it
     ever goes back on the page it belongs in PRICING_BANDS with the others,
     not as a loose number here. */
  /** When the tools are expected to be usable. Not when the law lands. */
  launch: "February 2027",
  /**
   * The Act had Royal Assent on 3 April 2025 with an implementation period the
   * Home Office has said will be AT LEAST 24 months. So this is an
   * expectation, not a date in the Act, and the copy must keep the hedge —
   * "expected in 2027", never "from April 2027".
   */
  expectedInForce: "2027",
  /** Standard tier applies where at least this many people may be present. */
  standardTierFrom: 200,
} as const;

/** The single destination for every "Request a demo" on the site. */
export const DEMO_HREF = "/request-a-demo/";

/** A plain mailto, for the places that offer the email itself as a courtesy. */
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("MasjidOne demo request")}`;

/* THE PRICES ARE NO LONGER RE-EXPORTED HERE, and that is deliberate.
   This module is the SITE's configuration, and from November 2026 the site
   publishes no price at all — so a page that imports from here cannot reach
   a figure even by accident, which is the point. The figures still exist, in
   lib/pricing-bands.ts, which re-exports the edge function's own list so
   Stripe and the support console charge the same numbers. Exactly one file on
   this side reads them: lib/billing.ts, for the /admin/ billing panel.
   If a price ever goes back on a public page, import it from
   @/lib/pricing-bands and put the offer back in structured-data.tsx in the
   same commit — never one without the other. */

/**
 * The Open Graph block for one page.
 *
 * Next REPLACES `openGraph` rather than merging it, so a page that sets only
 * `url` silently drops the site name, the locale and the card image — the share
 * card loses its picture, which is most of the point of a share card. Every
 * page therefore builds its whole block from here.
 *
 * `title` and `description` are left out on purpose: with them absent Next
 * falls back to the page's own title and description, which is what a shared
 * module page should say. The home page passes its own, because its social copy
 * is deliberately not its search copy.
 */
export function openGraphFor(
  path: string,
  overrides?: { title?: string; description?: string },
) {
  return {
    type: "website" as const,
    siteName: "MasjidOne",
    locale: "en_GB",
    url: path,
    images: [
      {
        url: "/social-card.png",
        width: 1200,
        height: 630,
        alt: "MasjidOne — the madrasah and the congregation, on one system",
      },
    ],
    ...overrides,
  };
}

/**
 * STATUTORY TRADING DISCLOSURES. Not marketing copy — a legal requirement.
 *
 * The Companies (Trading Disclosures) Regulations 2008 require a limited
 * company's website to carry its registered name, its registered number, its
 * place of registration and its registered office address. Three of the four
 * were here; the number and the address were `[PLACEHOLDER]` from 22 December
 * 2026 until 1 January 2027.
 *
 * THE ADDRESS SAYS BOLTON, AND THAT IS NOT A BREACH OF THE RULE THAT TOOK
 * BOLTON OFF THIS SITE. That rule is about how MasjidOne describes *itself* in
 * copy — the arrival section, the contact panel, the structured data — and it
 * stands. A registered office is a fact on the public register at Companies
 * House, it cannot be restated as a region, and omitting it is an offence.
 * Do not "fix" this line to match the marketing voice.
 */
export const COMPANY_NUMBER = "16022339";
export const COMPANY_PLACE_OF_REGISTRATION = "England and Wales";
export const REGISTERED_OFFICE = "711 Crompton Way, Bolton, BL1 8TL";

/**
 * ICO registration. MOVED FROM A PROMISE TO A FACT ON 1 JANUARY 2027, when
 * the founder confirmed the registration exists.
 *
 * Content rule 7 said compliance is stated as a commitment, not a fact, and
 * that rule was right while it was a commitment. It is now done, so the copy
 * says so in the present tense. **The DPA has NOT moved with it** and must
 * not: a data processing agreement is signed per masjid, before that masjid
 * is invoiced, so for any given committee it is still a promise. Those two
 * used to sit in one sentence and are now deliberately separated.
 *
 * ICO_REGISTRATION is the public register number (ZA/ZB...). Empty until
 * supplied: the copy then states the registration without a number rather
 * than printing a placeholder a committee might try to look up. A number is
 * worth having because the ICO register is public and searchable, which
 * turns a claim into something checkable in one click.
 */
export const ICO_REGISTERED = true;
export const ICO_REGISTRATION = "";

/**
 * Whether the person who holds the data has a current DBS check.
 *
 * Confirmed 1 January 2027. This is on the site because it is the first
 * question a safeguarding lead asks, and because the site already sells DBS
 * *tracking* as a feature — 23 references to it, every one about the masjid's
 * staff, none about us. A one-person company holding attendance records for
 * several hundred children and saying nothing about its own check is the gap
 * a committee notices.
 *
 * DBS_LEVEL is left empty until the certificate is checked, because the level
 * is the part that matters and is the part most often misremembered. Basic,
 * Standard and Enhanced are different things, and only Enhanced (with the
 * children's barred list) is what a madrasah means when it asks. The copy
 * omits the level rather than guessing it.
 */
export const DBS_HELD = true;
export const DBS_LEVEL = "";
