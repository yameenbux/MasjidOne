import { SectionNav } from "@/components/ui/m-variable-font-hover-1";
import { BrandMark } from "@/components/ui/brand-mark";
import { SpinningBorderLink } from "@/components/ui/spinning-border-button";
import * as React from "react";
import { Words } from "@/components/ui/words";
import { FAQ as Trust } from "@/components/ui/faq-section";
import {
  BASE_PATH,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  FOUNDER_NAME,
  FOUNDER_EMAIL,
  CONTACT_PHONE_HREF,
  CONTACT_READY,
  CONTACT_MAILTO,
  DEMO_HREF,
} from "@/lib/site";
import { DemoRequestForm } from "@/components/demo-request-form";
import { MasjidOneComparison } from "@/components/masjidone-comparison";
import { MasjidOneModulesDiagram } from "@/components/masjidone-modules-diagram";
import { FeaturesSection } from "@/components/ui/feature";
import { MasjidOneStack } from "@/components/masjidone-stack";
import { MasjidOneSetup } from "@/components/masjidone-setup";

// The header renders on every page, so its links cannot be bare hashes.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * The MasjidOne site sections, ported from the original single-file build.
 * Styling still comes from the design system in app/globals.css; behaviour is
 * attached by components/site-behaviour.tsx.
 */

export function SiteHeader() {
  return (
<header className="hdr" id="hdr">
  <div className="wrap hdr__in">
    <a className="brand" href={`${BASE}/#top`}><BrandMark className="brand__mark" />Masjid<i>One</i></a>
    <SectionNav />
    <div className="hdr__end">
      {/* THE THEME TOGGLE IS GONE, 21 December 2026. The site is one
          surface now -- near-black ground, ivory type, one gold accent -- and
          all three theme blocks in app/globals.css carry the same values, so
          the control had nothing left to switch between. A toggle that
          visibly does nothing is worse than no toggle. The machinery in
          components/site-behaviour.tsx is left in place and simply finds no
          #theme element, so a light variant can be brought back by writing it
          into all three blocks and restoring this button. */}
      <SpinningBorderLink href={`${BASE_PATH}${DEMO_HREF}`}>Request a demo</SpinningBorderLink>
    </div>
  </div>
</header>
  );
}

export function Hero() {
  return (
<section className="sect hero wrap">
  <div className="hero__grid">
    <div className="hero__copy">
      <p className="eyebrow rv">Greater Manchester</p>
      <h1 className="rv" style={{ "--i": "1" } as React.CSSProperties}>The madrasah and the congregation, <em>on one system</em>.</h1>
      <p className="hero__sub rv" style={{ "--i": "2" } as React.CSSProperties}>
        Prayer times, the congregation app, your website, the hall screens and
        donations are live today. The madrasah — registers, fees, Hifz and
        parent access — is built on the same record of the same family, and
        already holds a masjid&rsquo;s full roll.
      </p>
    </div>

    <div className="hero__board rv" style={{ "--i": "2" } as React.CSSProperties}>
      <div className="board" id="board">
        <div className="board__frame">
          <div className="board__top">
            <span className="board__name">Prayer hall screen</span>
            <span className="board__clock num" id="clock" aria-live="off">00:00</span>
          </div>
          <table>
            <caption>Interface preview. Example timetable, not live data for a specific masjid.</caption>
            <thead>
              <tr>
                <th scope="col">Prayer</th>
                <th scope="col">Begins</th>
                <th scope="col">Jamāʿah</th>
              </tr>
            </thead>
            <tbody id="rows">
              <tr><th scope="row">Fajr</th><td className="num"><span className="flap" data-t="05:12">05:12</span></td><td className="num"><span className="flap" data-t="05:45" data-j="05:45">05:45</span></td></tr>
              <tr><th scope="row">Sunrise</th><td className="num"><span className="flap" data-t="06:41">06:41</span></td><td className="num">—</td></tr>
              <tr><th scope="row">Ẓuhr</th><td className="num"><span className="flap" data-t="13:04">13:04</span></td><td className="num"><span className="flap" data-t="13:30" data-j="13:30">13:30</span></td></tr>
              <tr><th scope="row">ʿAṣr</th><td className="num"><span className="flap" data-t="16:38">16:38</span></td><td className="num"><span className="flap" data-t="17:15" data-j="17:15">17:15</span></td></tr>
              <tr><th scope="row">Maghrib</th><td className="num"><span className="flap" data-t="19:26">19:26</span></td><td className="num"><span className="flap" data-t="19:31" data-j="19:31">19:31</span></td></tr>
              <tr><th scope="row">ʿIshāʾ</th><td className="num"><span className="flap" data-t="20:44">20:44</span></td><td className="num"><span className="flap" data-t="21:00" data-j="21:00">21:00</span></td></tr>
            </tbody>
          </table>
          <div className="board__foot">
            <span>Jumuʿah <b className="num">13:15</b></span>
            <span id="next">Next jamāʿah</span>
          </div>
        </div>
      </div>
    </div>

    <div className="hero__act">
      <div className="btn-row rv" style={{ "--i": "1" } as React.CSSProperties}>
        <SpinningBorderLink href={`${BASE_PATH}${DEMO_HREF}`}>Request a demo</SpinningBorderLink>
        <a className="btn btn--ghost" href="#what"><span className="btn__t">See what it runs</span></a>
      </div>
      <p className="hero__note rv" style={{ "--i": "2" } as React.CSSProperties}>
        Both sides are in a masjid now — the congregation, the madrasah
        portal, and the half a parent sees.
      </p>
    </div>
  </div>
</section>
  );
}

/* The film sits directly under the hero because it is the only moving
   evidence on the page and the strongest thing the site has: a committee
   member who watches it has seen the product. It costs nothing to put it
   here — preload is "none", so a visitor downloads the poster and not the
   9.6 MB film until they press play. What must never happen is autoplay:
   that would fetch the whole thing before anyone has read a word, and
   browsers would mute the half doing the work anyway.

   REPLACED 5 October 2026, AND THE COPY CHANGED WITH IT. The previous file
   was a 58-second screen capture recorded at the founding masjid. This one is
   a 92-second film of MasjidOne's own interface — the browser chrome in it
   reads admin.masjidone.co.uk, not a masjid's domain. That is a different
   kind of evidence, so every claim that it was "recorded at a mosque in
   Bolton" has gone, along with the running time. Do not reinstate them
   against this file.

   The register in the film is headed PUPIL (EXAMPLE DATA), the families are
   Family A to E, and the film carries its own line saying no real child's
   record appears in it. Checked frame by frame before it was committed: 184
   frames at 2 fps, clustered to 36 distinct screens, every one inspected. */
export function Walkthrough() {
  return (
<section className="sect wrap film-sect" id="walkthrough">
  <p className="eyebrow eyebrow--brass rv">See it working</p>
  <h2 className="rv measure" style={{ "--i": "1" } as React.CSSProperties}>Your committee updates it once. The whole masjid sees it.</h2>
  <figure className="film rv" style={{ "--i": "2" } as React.CSSProperties}>
    <video
      className="film__video"
      controls
      preload="none"
      playsInline
      poster={`${BASE}/media/how-masjidone-works-poster.jpg`}
      width={1600}
      height={900}
      aria-label="A ninety-two second film of the MasjidOne interface: the committee publishing the timetable once, a teacher marking the register, fees by family, the hall screens, and a parent finding their own child in the app."
    >
      <source src={`${BASE}/media/how-masjidone-works.mp4`} type="video/mp4" />
      Your browser cannot play this video. It is a ninety-two second film of
      the MasjidOne interface — the timetable, the register, the fees, the
      hall screens, and the parent's view of their own child.
    </video>
    <figcaption>
      The committee publishes the timetable once, the teacher marks the
      register, and the parent sees their own child the same evening.
      Ninety-two seconds. This is a film of the interface, not a recording
      made in a masjid — every pupil and family in it is invented.
    </figcaption>
  </figure>
</section>
  );
}

export function Join() {
  return (
<section className="sect sect--mid join wrap" id="join">
  <p className="eyebrow eyebrow--brass rv">The join</p>
  <div className="drawrule rv" />
  <h2 className="rv rv--words measure" style={{ "--i": "1" } as React.CSSProperties}><Words text="Every mosque already runs two systems that have never *met.*" /></h2>
  <p className="rv measure" style={{ "--i": "2" } as React.CSSProperties}>
    One keeps the children: registers, fees, progress. The other keeps the
    congregation: times, notices, giving. Both work. Neither knows the other
    exists, so the same family is entered twice, chased twice and counted twice.
  </p>

  {/* The same claim the table makes, made first in motion: two systems
      lean apart, swing toward each other, and a single record rises
      between them. Decorative only in the sense that the table below is
      the evidence — this is the argument, which is why it leads. */}
  <div className="join3d rv" style={{ "--i": "2" } as React.CSSProperties} aria-hidden="true">
    <div className="col colA">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14M4 19h16M9 8h6M9 12h6" /></svg>
      <h3>The madrasah</h3>
      <p>Registers, fees, Hifz and sabaq progress. Keeps the children&rsquo;s record. Never sees the masjid.</p>
    </div>
    <div className="col colB">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 3 9v12h18V9zM9 21v-6h6v6" /></svg>
      <h3>The congregation</h3>
      <p>Prayer times, notices, giving, hall bookings. Keeps the masjid. Never sees the children.</p>
    </div>
    <span className="thread threadA" />
    <span className="thread threadB" />
    <div className="record">
      <p className="mt">One record</p>
      <div className="nm">The same family</div>
      <div className="rw"><span>Reachable from both sides</span><span>&#10003;</span></div>
    </div>
  </div>

  {/* The argument is the shape of the table, not an adjective in it. The
      congregation column genuinely ticks the congregation rows — claiming
      otherwise would be false — and every unbuilt cell says so. */}
  <div className="join__table rv" style={{ "--i": "3" } as React.CSSProperties}>
    <MasjidOneComparison />
  </div>
  <p className="join__foot rv" style={{ "--i": "3" } as React.CSSProperties}>
    The rows nobody else fills are the product, and they are built: one record
    of the same family, reachable from both sides, and a parent who can open
    the app they already have and find their own child in it.
  </p>

  <div className="bento rv" style={{ "--i": "4" } as React.CSSProperties}>
    <article className="bento__cell bento__cell--bridge">
      <span className="bento__seam" aria-hidden="true"></span>
      <p className="bento__tag">The bridge</p>
      <h3 className="bento__h">Parent access</h3>
      <p className="bento__p">A parent opens the app they already have for
      jamāʿah times and finds their own child: the register marked this
      evening, the sabaq heard this week, the fee due this month. One record of
      one family, reachable from both sides.</p>
    </article>

    <blockquote className="bento__cell bento__cell--quote join__quote">
      <p>The man at Fajr and the man paying madrasah fees are the same man. No platform in either camp knows it.</p>
      <cite>The product thesis, in one line</cite>
    </blockquote>
  </div>

  {/* Folded in on 1 January 2027. "Two systems that have never met" and
      "the masjid is the integration" are one argument told twice, and
      as separate sections they read as two. */}
  <Stack />
</section>
  );
}

export function Stack() {
  return (
<div className="sect-sub sect--mid" id="stack">
  <p className="eyebrow eyebrow--brass rv">What you run instead</p>
  <div className="drawrule rv" />
  <h2 className="rv rv--words measure" style={{ "--i": "1" } as React.CSSProperties}><Words text="Right now the masjid is the *integration.*" /></h2>
  <p className="rv measure" style={{ "--i": "2" } as React.CSSProperties}>
    Not one of these is the wrong tool. The problem is that a volunteer is
    holding them together by hand, and the joins are where families get lost.
  </p>
  <div className="rv" style={{ "--i": "3" } as React.CSSProperties}>
    <MasjidOneStack />
  </div>
</div>
  );
}

export function Setup() {
  return (
<section className="sect sect--mid wrap" id="setup">
  <p className="eyebrow eyebrow--brass rv">Setting up</p>
  <div className="drawrule rv" />
  <h2 className="rv rv--words measure" style={{ "--i": "1" } as React.CSSProperties}><Words text="What setting up actually *involves.*" /></h2>
  <p className="rv measure" style={{ "--i": "2" } as React.CSSProperties}>
    Done once, at the start, by us. It is the part a committee is right to ask
    about, so here it is in full rather than in a footnote.
  </p>

  {/* The arrival section's own device — icon, tracked label, serif value.
      It appeared once, at the top of the page, and then never again. */}
  <div className="statrow rv" style={{ "--i": "2" } as React.CSSProperties}>
    <div>
      <p className="lab">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 11h18" /></svg>
        Setting up
      </p>
      {/* IT SAID "One weekend", DIRECTLY BESIDE "Delivered: Five products",
          which reads as five finished products in a weekend. It is not, and
          a committee told that and then waiting three weeks would be right
          to wonder what else was optimistic. The build is about three weeks;
          the weekend is the madrasah switchover, which is a different thing
          and is still true where the Setting up section now says it. */}
      <p className="val">About three weeks</p>
    </div>
    <div>
      <p className="lab">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4zM4 9h16" /></svg>
        Delivered
      </p>
      <p className="val">Five products</p>
    </div>
    <div>
      <p className="lab">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
        On donations
      </p>
      <p className="val">0% commission</p>
    </div>
  </div>
  <div className="rv" style={{ "--i": "3" } as React.CSSProperties}>
    <MasjidOneSetup />
  </div>

  {/* Folded in on 1 January 2027: what setting up involves, and what is
      promised in writing before a masjid is invoiced, are the same
      question a committee is asking. */}
  <Trust />
</section>
  );
}

export function Modules() {
  return (
<section className="sect sect--mid wrap" id="what">
  <p className="eyebrow eyebrow--brass rv">What it runs</p>
  <div className="drawrule rv" />
  <h2 className="rv rv--words measure" style={{ "--i": "1" } as React.CSSProperties}><Words text="Six modules, one record of the *family.*" /></h2>

  <div className="rv" style={{ "--i": "2" } as React.CSSProperties}>
    <MasjidOneModulesDiagram />
  </div>

  <FeaturesSection />
</section>
  );
}

/* LANGUAGES, added 2 January 2027 at the founder's instruction.

   WHAT THIS SECTION MAY AND MAY NOT SAY, because the line is fine and content
   rule 1 is what it protects. Checked against the live platform the day this
   went in: there is NOT ONE locale or language column in the database, so the
   interface is not translated and nothing here may imply that it is. What was
   checked and IS true is that the database is UTF8 and round-trips all five
   scripts exactly - so every field a masjid types into carries its own
   language today, which is the smaller claim this section actually makes.

   If the interface is ever genuinely translated, this copy changes and so
   does the FAQ answer in `components/ui/faq-section.tsx`. Change both or
   neither: a page promising five languages beside an FAQ saying English only
   is worse than either alone.

   "Bengali" rather than "Bangladeshi": the first is the language, the second
   is the nationality, and a Sylheti-speaking committee in Bolton will notice.

   The scripts are drawn by the device's own fonts - see `.langs` in
   globals.css for why no family was added. */
const LANGUAGES = [
  { word: "Assalamu alaikum", name: "English", lang: "en" },
  { word: "\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u06cc\u06a9\u0645", name: "Urdu", lang: "ur", rtl: true, nastaliq: true },  // this exact string is what `text=` subsets in app/layout.tsx - change both or neither
  { word: "\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064a\u0643\u0645", name: "Arabic", lang: "ar", rtl: true },
  { word: "\u0a86\u0ab8\u0acd\u0ab8\u0ab2\u0abe\u0aae\u0ac1 \u0a85\u0ab2\u0aaf\u0a95\u0ac1\u0aae", name: "Gujarati", lang: "gu" },
  { word: "\u0986\u09b8\u09b8\u09be\u09b2\u09be\u09ae\u09c1 \u0986\u09b2\u09be\u0987\u0995\u09c1\u09ae", name: "Bengali", lang: "bn" },
] as const;

export function Languages() {
  return (
<section className="sect sect--mid wrap" id="languages">
  <p className="eyebrow eyebrow--brass rv">Who it has to reach</p>
  <div className="drawrule rv" />
  <h2 className="rv rv--words measure" style={{ "--i": "1" } as React.CSSProperties}><Words text="Not every parent reads *English.*" /></h2>

  <ul className="langs rv" style={{ "--i": "2" } as React.CSSProperties}>
    {LANGUAGES.map((l) => (
      <li className="langs__item" key={l.name}>
        <span className={"langs__word" + ("nastaliq" in l && l.nastaliq ? " langs__word--nastaliq" : "")} lang={l.lang} dir={"rtl" in l && l.rtl ? "rtl" : undefined}>
          {l.word}
        </span>
        <span className="langs__name">{l.name}</span>
      </li>
    ))}
  </ul>

  <p className="measure rv" style={{ "--i": "3" } as React.CSSProperties}>
    Everything your masjid writes carries its own language. A notice, a page of
    your website, the name of a fee, a message to a class &mdash; each is stored
    and shown back exactly as you typed it, in whichever script you typed it in.
    The part a parent checks most often is a number and a date anyway: what is
    owed, and whether the register was marked tonight.
  </p>
  <p className="measure rv" style={{ "--i": "4" } as React.CSSProperties}>
    The buttons and labels around those words are in English today, and we would
    rather tell you that here than let you find it in the demo.
  </p>
</section>
  );
}

export function Previews() {
  return (
<section className="sect wrap" id="previews">
  <p className="eyebrow eyebrow--brass rv">Previews</p>
  <h2 className="rv measure" style={{ "--i": "1" } as React.CSSProperties}>What the committee will actually be looking at.</h2>
  <p className="rv measure" style={{ "--i": "2" } as React.CSSProperties}>
    Interface previews, not photographs of a running masjid. Every figure is
    example data, and no child&rsquo;s record or family&rsquo;s fee history appears in
    any of them. The walkthrough at the top of the page is the real thing.
  </p>

  <div className="tabs rv" style={{ "--i": "2" } as React.CSSProperties} role="tablist" aria-label="Interface previews">
    <button className="tab" role="tab" id="t1" aria-controls="p1" aria-selected="true" type="button">Hall screen</button>
    <button className="tab" role="tab" id="t2" aria-controls="p2" aria-selected="false" tabIndex={-1} type="button">Congregation app</button>
    <button className="tab" role="tab" id="t3" aria-controls="p3" aria-selected="false" tabIndex={-1} type="button">Madrasah register</button>
    <button className="tab" role="tab" id="t4" aria-controls="p4" aria-selected="false" tabIndex={-1} type="button">Madrasah fees</button>
    <button className="tab" role="tab" id="t5" aria-controls="p5" aria-selected="false" tabIndex={-1} type="button">Parent access</button>
  </div>

  <div className="panel rv" style={{ "--i": "3" } as React.CSSProperties} id="p1" role="tabpanel" aria-labelledby="t1" tabIndex={0}>
    <figure className="shot-fig">
      <img className="shot-img" src={`${BASE}/devices/hall-screen.webp`} width={1300} height={766} loading="lazy" decoding="async"
        alt="Interface preview of a prayer hall screen: a live clock, a timetable with beginning and jamāʿah columns, the next jamāʿah marked, and a strip carrying Jumuʿah and janāzah notices." />
      <figcaption>Runs on ordinary televisions. Unlimited screens, live from the same timetable as the app.</figcaption>
    </figure>
  </div>

  <div className="panel rv" style={{ "--i": "3" } as React.CSSProperties} id="p2" role="tabpanel" aria-labelledby="t2" tabIndex={0} hidden>
    <figure className="shot-fig shot-fig--tall">
      <img className="shot-img" src={`${BASE}/devices/app-prayer-times.webp`} width={760} height={1585} loading="lazy" decoding="async"
        alt="Interface preview of the congregation app: the next jamāʿah, the masjid's own beginning and jamāʿah times, and a per-person reminder offset set to twenty minutes before." />
      <figcaption>The masjid&rsquo;s own timetable, not a calculated one. The reminder offset is set per person, not per masjid.</figcaption>
    </figure>
  </div>

  <div className="panel rv" style={{ "--i": "3" } as React.CSSProperties} id="p3" role="tabpanel" aria-labelledby="t3" tabIndex={0} hidden>
    <figure className="shot-fig">
      <img className="shot-img" src={`${BASE}/devices/admin-register.webp`} width={1320} height={840} loading="lazy" decoding="async"
        alt="Interface preview of a madrasah evening register: a week of attendance marks per pupil, who is absent, and whether the register has been submitted. Pupil names are placeholders and no real child's record appears." />
      <figcaption>
        Built, and holding a masjid&rsquo;s full roll. Interface preview — pupil
        names are placeholders and no real child&rsquo;s record appears here.
      </figcaption>
    </figure>
  </div>

  <div className="panel rv" style={{ "--i": "3" } as React.CSSProperties} id="p4" role="tabpanel" aria-labelledby="t4" tabIndex={0} hidden>
    <figure className="shot-fig">
      <img className="shot-img" src={`${BASE}/devices/admin-fees.webp`} width={1320} height={840} loading="lazy" decoding="async"
        alt="Interface preview of madrasah fees, charged per family rather than per child: what is invoiced, what is collected, what is outstanding, and which families are due. Example data only." />
      <figcaption>
        Built, with the masjid&rsquo;s own fee rates set. Fees are per family rather than
        per child. Interface preview — no real family&rsquo;s fee history appears here.
      </figcaption>
    </figure>
  </div>

  <div className="panel rv" style={{ "--i": "3" } as React.CSSProperties} id="p5" role="tabpanel" aria-labelledby="t5" tabIndex={0} hidden>
    <figure className="shot-fig shot-fig--tall">
      <img className="shot-img" src={`${BASE}/devices/app-parent.webp`} width={760} height={1585} loading="lazy" decoding="async"
        alt="Interface preview of parent access inside the congregation app: this evening's attendance mark, the sabaq heard this week, and the fee due this month, for one child. Example data only." />
      <figcaption>
        Interface preview. The same app a parent already has for jamāʿah times — no second app to install. This is the bridge.
      </figcaption>
    </figure>
  </div>
</section>
  );
}

/**
 * The contact section — deliberately the last thing on the page.
 *
 * It carries the same form as /request-a-demo/ rather than a link to it: a
 * reader who has got this far has read the pricing and the FAQ and is as warm
 * as they will ever be, and sending them to another page to start again loses
 * some of them. The CTAs higher up the page still point at the dedicated page,
 * because a reader who skips to the top button has not read any of it yet.
 */
export function Contact() {
  return (
<section className="sect wrap" id="contact">
  <p className="eyebrow eyebrow--brass rv">Talk to us</p>
  <h2 className="rv measure" style={{ "--i": "1" } as React.CSSProperties}>
    Thirty minutes, and you will know.
  </h2>
  <p className="rv measure" style={{ "--i": "2" } as React.CSSProperties}>
    We open the real system rather than a slide deck — a register marked, a
    family&rsquo;s fees, the hall screen, and a parent finding their own child in
    the app. Nothing to cancel if it is not for you.
  </p>

  <div className="cform__wrap rv" style={{ "--i": "3" } as React.CSSProperties}>
    <DemoRequestForm idPrefix="home" />

    <aside className="cform__aside">
      <h3 className="cform__asidehead">
                {CONTACT_READY || CONTACT_PHONE ? "Or reach us directly" : "Where to find us"}
              </h3>
      <dl className="cform__dl">
        {CONTACT_READY ? (
          <>
            <dt>Email</dt>
            <dd><a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a></dd>
          </>
        ) : null}
        {CONTACT_PHONE ? (
          <>
            <dt>Phone</dt>
            <dd><a href={`tel:${CONTACT_PHONE_HREF}`}>{CONTACT_PHONE}</a></dd>
          </>
        ) : null}
        <dt>Based in</dt>
        <dd>Greater Manchester, and we will come to you.</dd>
      </dl>

      {/* THE FOUNDER, NAMED ON THE PUBLIC SITE FROM 1 JANUARY 2027.
          A committee is being asked to hand five hundred children's records
          to a company it cannot place, and every word on the page before
          this was an institutional "we". This is the one place that says a
          person. It sits here rather than in the data section because the
          trust question and the decision to make contact happen in the same
          breath, and because this panel is where somebody has already
          decided to get in touch.

          First person throughout, and signed. A third-person "MasjidOne was
          built by..." beside a first-person "my own masjid" reads as a
          company pretending to be a person, which is worse than either.

          "rather than to an account manager" is doing careful work: it is
          true, it is an advantage over a larger vendor, and it says so
          without volunteering "there is only one of me" to a committee
          already wondering who answers the phone in three years.

          TAIYABAH IS NAMED HERE, which makes three places rather than the
          two content rule 5 allowed — the FAQ and the clients list. This
          one is the founder naming his own masjid in his own words, on his
          instruction. Rule 5 is updated to match; do not treat this as
          licence to name a customer anywhere else. */}
      <h3 className="cform__asidehead">Who you will be speaking to</h3>
      <p className="cform__founder">
        MasjidOne started as a personal project for my own masjid, Taiyabah.
        It turned into an ecosystem that brings everything in house — the
        website, the app, the hall screens and the madrasah, all on one
        record. You will be speaking to me rather than to an account manager.
      </p>
      <p className="cform__sign">
        <span className="cform__signer">{FOUNDER_NAME}</span>
        <span className="cform__role">
          Builds and runs MasjidOne · Greater Manchester
        </span>
        <a className="cform__signmail" href={`mailto:${FOUNDER_EMAIL}`}>
          {FOUNDER_EMAIL}
        </a>
      </p>

      <h3 className="cform__asidehead">What happens next</h3>
      <ol className="cform__steps">
        <li>We reply within one working day, from a person.</li>
        <li>A thirty-minute walkthrough at a time that suits the committee.</li>
        <li>If it is a fit, your class lists go in before anyone is invoiced.</li>
      </ol>
    </aside>
  </div>
</section>
  );
}

export { Trust };

export { Footer as SiteFooter } from "@/components/ui/large-name-footer";

/**
 * The statement break, and from 1 January 2027 the page's thesis.
 *
 * It exists to break a rhythm: ten sections opened identically, so the
 * page read as a list. This is punctuation between the dense ones.
 *
 * IT NOW CARRIES THE MISSION TOO, because the page did not have one
 * anywhere. Every section said what the software does and none said what
 * it is for — a committee could read all 25,000 pixels and not learn what
 * this is trying to achieve or where it goes. That is a strange hole in a
 * page whose whole job is to make somebody trust a small company with
 * their children's records.
 *
 * It sits here rather than in a section of its own for two reasons. The
 * page is already long, and this is the point in the argument where it
 * belongs: the proof has just been shown, the differentiator is stated in
 * the line above, and the reader is deciding. One coherent moment beats
 * two thin ones.
 *
 * WHAT IT DELIBERATELY IS NOT is a mission statement in the usual sense.
 * "Empowering every mosque to thrive in the digital age" is the register
 * this page would be weakest in, and a mosque committee reads that as a
 * company with nothing concrete to say. The three clauses are each a real
 * position this product holds and a competitor would struggle to copy:
 * owned rather than rented, durable rather than volunteer-dependent, and
 * designed rather than templated. The last is the model the founder
 * confirmed on 6 October 2026 and declined to reopen.
 *
 * The line above it stays dominant and stays exactly as it is — content
 * rule 2 allows that one claim and no wider one.
 *
 * THE LINE IS THE ONE CLAIM CONTENT RULE 2 ALLOWS. "Nobody does the
 * whole mosque" is false and named as false in CLAUDE.md; several
 * platforms do the congregation side. What nobody else does is join the
 * madrasah to it, and that is what this says. Do not widen it.
 */
export function Statement() {
  return (
    <section className="statement wrap">
      <p className="rv rv--words">
        <Words text="Nobody else joins the madrasah to the *congregation.*" />
      </p>
      <p className="statement__mission rv" style={{ "--i": "1" } as React.CSSProperties}>
        <span className="statement__mission-k">What we are building toward</span>
        Every masjid running on one system it owns — not rented from five
        companies, not rebuilt each time a volunteer moves away, and not the
        same template as the mosque down the road. One record of the family,
        and a masjid that still looks like itself.
      </p>
      {/* The page had a call to action at 14% and 20% and then nothing until
          99%. Everything that does the persuading — the comparison table, the
          two masajid, the data promises — sat in that gap, so a reader was
          most convinced at the exact point the page gave them nowhere to go.
          This is that point. */}
      <p className="statement__cta rv" style={{ "--i": "2" } as React.CSSProperties}>
        <a className="btn" href="#contact">
          Request a demo
        </a>
        <span className="statement__note">
          Thirty minutes, on a screen or at the masjid. Nothing to cancel if it
          is not for you.
        </span>
      </p>
    </section>
  );
}
