import {
  Contact,
  Join,
  Languages,
  Modules,
  Setup,
  SiteFooter,
  Statement,
  Walkthrough,
} from "@/components/site-sections";
import { SiteBehaviour } from "@/components/site-behaviour";
import { Ecosystem } from "@/components/ecosystem";
import { Clients } from "@/components/clients";
/* The opening. Replaced the card-spread hero on 21 December 2026 with the
   scroll-scrubbed arrival section, kept to its supplied design and layout and
   carrying MasjidOne's information. It brings its own bar, so SiteHeader is
   left off this page; components/masjidone-hero.tsx is kept, unused, so the
   previous opening is one import away. */
import { ArrivalPalaceScroll } from "@/components/ui/arrival-palace-scroll";

import type { Metadata } from "next";
import { openGraphFor } from "@/lib/site";

/** The canonical used to come from the root layout, where every other page
 *  inherited it by mistake. It belongs to this page. */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: openGraphFor("/"),
};


export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <main id="main">
        <span id="top" />
        <ArrivalPalaceScroll />
        <Walkthrough />
        <Join />
        <Ecosystem />
        <Modules />
        {/* Previews was dropped on 1 January 2027, not lost: it carried three
            inline SVG interface previews captioned "not photographs of a
            running masjid", and the section below it now shows live captures
            of the same three surfaces at a real masjid. Keeping both asked a
            visitor to look at a drawing of a thing and then the thing. This
            is a step toward the open item in CLAUDE.md that wants real
            screenshots in place of the previews — `Previews` itself is still
            exported and one import away. */}
        <Languages />
      <Clients />
        <Statement />
        <Setup />
        <Contact />
      </main>
      <SiteFooter />
      <SiteBehaviour />
    </>
  );
}
