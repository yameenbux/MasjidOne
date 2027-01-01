import * as React from "react";
import { BrandMark } from "@/components/ui/brand-mark";
import { BrandLockup } from "@/components/ui/brand-lockup";
import { COMPANY_NUMBER, COMPANY_PLACE_OF_REGISTRATION, DEMO_HREF, REGISTERED_OFFICE } from "@/lib/site";

/**
 * The supplied large-name footer, rebuilt for MasjidOne.
 *
 * What changed and why:
 *  - Colour comes from tokens. The original's gray-600 / neutral-700 /
 *    #039ee4 are not in this palette, and hex belongs in globals.css.
 *  - The socials column is gone. MasjidOne has no public accounts, and a
 *    footer linking to accounts that do not exist is worse than no footer.
 *  - The legal column is gone for the same reason: this is a single-page
 *    static export with no /privacy-policy or /tos route, so those links
 *    would 404. They go back in when the pages exist.
 *  - The link columns point at the real sections of this page.
 *  - The wordmark is aria-hidden. It is decoration, and the company name is
 *    already in the text beneath it, so a screen reader should not announce
 *    "MasjidOne" twice at a size nobody asked for.
 *  - `id="yr"` is preserved — site-behaviour.tsx writes the current year into
 *    it at runtime, so the copyright is correct with JS on and still shows a
 *    sensible year with JS off.
 */

// Absolute, basePath-aware: these links also render on 404.html, where a bare
// "#join" would simply do nothing. On the home page the path is unchanged, so
// the browser still treats it as a hash jump rather than a reload.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type FooterLink = { href: string; label: string };

const SECTIONS: FooterLink[] = [
  { href: BASE + "/#join", label: "The join" },
  { href: BASE + "/#what", label: "What it runs" },
  { href: BASE + "/#previews", label: "Previews" },
  { href: BASE + "/#trust", label: "Your data" },
];

/** The module pages. Listed here so every one of them is reachable from every
 *  page on the site — an orphan page is a page Google treats as an accident. */
const MODULES: FooterLink[] = [
  { href: BASE + "/madrasah-software/", label: "Madrasah software" },
  { href: BASE + "/mosque-prayer-times-screens/", label: "Prayer times and screens" },
  { href: BASE + "/mosque-app/", label: "Congregation app" },
  { href: BASE + "/mosque-website/", label: "Mosque website" },
  { href: BASE + "/mosque-donations/", label: "Donations and Gift Aid" },
];

const LEGAL: FooterLink[] = [
  { href: BASE + "/privacy/", label: "Privacy policy" },
  { href: BASE + "/terms/", label: "Terms and conditions" },
];

const TALK: FooterLink[] = [
  { href: `${BASE}${DEMO_HREF}`, label: "Request a demo" },
  { href: BASE + "/#setup", label: "What setting up involves" },
  { href: BASE + "/#trust", label: "Leaving with your data" },
];

function LinkColumn({ heading, links }: { heading: string; links: FooterLink[] }) {
  return (
    <div>
      <h3 className="ftr__head">{heading}</h3>
      <ul className="ftr__list">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr__in">
        <div className="ftr__cols">
          <div className="ftr__brandcol">
            <a className="brand" href={`${BASE}/#top`}>
              <BrandMark className="brand__mark" />
              Masjid<i>One</i>
            </a>
            <p className="ftr__blurb">
              The madrasah and the congregation, on one system. Built for UK
              masajid.
            </p>
            <p className="ftr__legal">
              {/* THE REGISTERED NAME STAYS HERE, and only here, on the
                  marketing surfaces. The Companies (Trading Disclosures)
                  Regulations require a company to disclose its registered
                  name on its website, and the copyright line is where that
                  conventionally lives. The sentence that used to repeat it
                  underneath went on 21 December 2026 along with every other
                  mention in copy — see the note in CLAUDE.md. Do not remove
                  this line to finish that job: it is a legal disclosure, not
                  branding, and the privacy and terms pages name the company
                  for the same reason. */}
              &copy; <span className="num" id="yr">2026</span> YSB Ventures Ltd.
              All rights reserved.
            </p>
            {/* THE REST OF THE STATUTORY DISCLOSURE, added 1 January 2027.
                The registered name alone is not what the Companies (Trading
                Disclosures) Regulations 2008 ask for: the number, the place
                of registration and the registered office are required too,
                and were `[PLACEHOLDER]` for ten days. The address says Bolton
                because that is what is on the register at Companies House —
                see the note in lib/site.ts before "fixing" it to match the
                marketing voice. */}
            <p className="ftr__legal">
              Registered in {COMPANY_PLACE_OF_REGISTRATION}, company no.{" "}
              <span className="num">{COMPANY_NUMBER}</span>. Registered office:{" "}
              {REGISTERED_OFFICE}.
            </p>
          </div>

          <div className="ftr__links">
            <LinkColumn heading="The site" links={SECTIONS} />
            <LinkColumn heading="What it runs" links={MODULES} />
            <LinkColumn heading="Talk to us" links={TALK} />
            <LinkColumn heading="Legal" links={LEGAL} />
          </div>
        </div>

        <div className="ftr__lockup">
          <BrandLockup />
        </div>

        <a className="to-top" href={`${BASE}/#top`}>
          Back to top <span aria-hidden="true">&uarr;</span>
        </a>
      </div>
    </footer>
  );
}

export default Footer;
