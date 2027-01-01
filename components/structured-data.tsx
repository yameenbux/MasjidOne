import { SITE_ORIGIN } from "@/lib/site";
import { jsonLd } from "@/lib/utils";

/**
 * The machine-readable version of the page, for Google.
 *
 * WHY THIS EXISTS. A crawler reads prose as prose. schema.org markup is the
 * one place you can state plainly "this is a company, in Bolton, selling this
 * product, at this price, to this country" — which is what decides whether the
 * brand gets an entity in Google's index rather than just a blue link.
 *
 * WHAT IS DELIBERATELY ABSENT, and why each one is a rule rather than an
 * oversight:
 *
 *   aggregateRating / review — CLAUDE.md forbids social proof, and there are
 *   no customers to rate anything. Invented ratings are also a manual action
 *   from Google, so this is not a corner anyone should cut later.
 *
 *   FAQPage — the page has an FAQ, but Google stopped showing FAQ rich results
 *   for ordinary commercial sites in 2023; it is markup that earns nothing.
 *   One of the answers also contradicts the Live badges above it, and marking
 *   up a claim that disagrees with its own page is worse than not marking it
 *   up at all. Revisit when that copy is settled.
 *
 *   Any compliance claim — ICO registration and the DPA are promised before a
 *   masjid is invoiced, not done. CLAUDE.md keeps them in the future tense and
 *   so does this.
 *
 * The prices come from lib/site.ts, the same constants the pricing cards use,
 * so the figure Google reads cannot drift from the figure on the page.
 */
export function StructuredData() {
  const graph = [
    {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organisation`,
      /* The entity Google indexes is the brand, not the company behind it.
         schema.org has legalName for that, which keeps the registered name
         machine-readable without putting it in anything a visitor reads. */
      name: "MasjidOne",
      legalName: "YSB Ventures Ltd",
      url: `${SITE_ORIGIN}/`,
      logo: `${SITE_ORIGIN}/icon-512.png`,
      description:
        "MasjidOne runs a UK mosque's madrasah and its congregation on one system. Made in Greater Manchester.",
      address: {
        "@type": "PostalAddress",
        /* The region rather than the town, from 1 January 2027, to match the
           rendered copy — the site no longer names the town it is run from.
           This is the field Google uses to place a local business, so the
           trade-off is real: "mosque software Bolton" loses its strongest
           structured signal. Reversible in one line if that matters more
           than the privacy. */
        addressRegion: "Greater Manchester",
        addressCountry: "GB",
      },
      areaServed: { "@type": "Country", name: "United Kingdom" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_ORIGIN}/#website`,
      url: `${SITE_ORIGIN}/`,
      name: "MasjidOne",
      inLanguage: "en-GB",
      publisher: { "@id": `${SITE_ORIGIN}/#organisation` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_ORIGIN}/#product`,
      name: "MasjidOne",
      applicationCategory: "BusinessApplication",
      // Web only, stated honestly: a congregation app exists, but naming an
      // app store here would be a claim about a listing, not about software.
      operatingSystem: "Web browser",
      inLanguage: "en-GB",
      url: `${SITE_ORIGIN}/`,
      publisher: { "@id": `${SITE_ORIGIN}/#organisation` },
      description:
        "Mosque management software for UK masajid: madrasah registers and fees, prayer times, a congregation app, a managed website, prayer hall screens, and donations with Gift Aid at 0% commission — joined to one record of the same family.",
      featureList: [
        "Madrasah registers, drafted, submitted and locked",
        "Madrasah fees charged per family, with balances and reminders",
        "Prayer times and per-person jamāʿah reminders",
        "Managed mosque website",
        "Unlimited prayer hall screens",
        "Donations and Gift Aid at 0% commission",
        "Role-based committee access",
      ],
      /* NO `offers` BLOCK, AND ITS ABSENCE IS THE POINT.
         Prices were taken off the public site in November 2026. Two
         AggregateOffers and a setup-fee Offer used to live here, derived from
         PRICING_BANDS so they could not drift from the cards.
         They must not come back while the pages carry no figure: structured
         data is read by a crawler that cannot see the page's intent, so an
         offer here would publish a price the site has deliberately stopped
         publishing — and would hand Google a figure nobody could check
         against the page, which is the mismatch the old comment warned about,
         only worse.
         The SoftwareApplication entity and its featureList stay: what the
         product DOES is still worth stating plainly. What it costs is now a
         conversation. If prices ever go back on the page, restore the offers
         in the same commit, never separately. */
    },
  ];

  return (
    <script
      type="application/ld+json"
      // Built from our own constants above, so nothing injectable reaches it
      // today. jsonLd() rather than JSON.stringify all the same: stringify does
      // NOT escape `</script>`, and this block is an obvious candidate for
      // being fed real content later. See lib/utils.ts.
      dangerouslySetInnerHTML={{
        __html: jsonLd({ "@context": "https://schema.org", "@graph": graph }),
      }}
    />
  );
}
