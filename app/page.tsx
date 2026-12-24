import {
  Walkthrough,
  Join,
  Stack,
  Modules,
  Setup,
  Previews,
  Trust,
  Contact,
  SiteFooter,
} from "@/components/site-sections";
import { SiteBehaviour } from "@/components/site-behaviour";
import { ClientTaiyabah } from "@/components/client-taiyabah";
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
        <Stack />
        <Modules />
        <Previews />
        <ClientTaiyabah />
        <Setup />
        <Trust />
        <Contact />
      </main>
      <SiteFooter />
      <SiteBehaviour />
    </>
  );
}
