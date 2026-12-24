import * as React from "react";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * The one named customer on this site.
 *
 * CONTENT RULES 5 AND 6 BOTH BEND HERE, AND ONLY HERE. Rule 5 says we do not
 * name the masajid we work with; rule 6 bars customer logos outright. Both
 * were relaxed by the founder on 24 December 2026, with Taiyabah Masjid's
 * written permission held, and the amendment in CLAUDE.md sets the bounds.
 * This section and the one sentence in the FAQ are the whole of it. Do not
 * take a second masjid's name or mark onto a page on the strength of this.
 *
 * WHY IT EARNS ITS PLACE, since a logo on a marketing site is usually the
 * cheapest kind of proof. Everything here is a live capture taken on
 * 24 December 2026 of three surfaces a visitor can go and check for
 * themselves: the hall screen at 1920x1080, their website, and their app at
 * iPhone 18 Pro resolution. A committee can open the App Store on their own
 * phone and find it. That is worth more than a logo wall.
 *
 * THE DEVICES ARE THEIRS AND THE FRAME IS OURS, which is the argument the
 * section makes in pictures as well as words. Their plum and gold against
 * this page's near-black is not a clash to be designed away; it is the whole
 * point, and it is why "make the client's surfaces match our site" is the one
 * thing never to do here. See the design system note in CLAUDE.md.
 *
 * THE MARK IS IN THEIR GOLD, NOT OUR BRASS. `#DCBE64` is the gold their own
 * app header uses; our `--brass` is `#C9A468`, and the two are 16.5 deltaE
 * apart, so this is not our palette borrowed. Their plum reads 1.01:1 on our
 * ground — invisible — which is why the mark cannot simply be dropped in
 * untouched. Measured, not guessed.
 */
export function ClientTaiyabah() {
  return (
    <section className="sect wrap" id="taiyabah">
      <p className="rv tb-mark">
        <img
          src={`${BASE}/clients/taiyabah-mark.webp`}
          width={240}
          height={170}
          loading="lazy"
          decoding="async"
          alt="Taiyabah Masjid"
        />
      </p>

      <p className="eyebrow eyebrow--brass rv" style={{ "--i": "1" } as React.CSSProperties}>
        A masjid on MasjidOne
      </p>
      <h2 className="rv measure" style={{ "--i": "2" } as React.CSSProperties}>
        <em>Designed for them.</em> Not skinned from a template.
      </h2>
      <p className="rv measure" style={{ "--i": "3" } as React.CSSProperties}>
        Taiyabah Masjid in Bolton runs on MasjidOne. The screens on the wall, the
        website and the app in a pocket all read one timetable — and none of them
        look like this page, because we drew all three for them, front end and
        back end.
      </p>

      <div className="tb-row rv" style={{ "--i": "4" } as React.CSSProperties}>
        <figure className="tb-unit tb-unit--tv">
          <span className="tb-shell">
            <img
              src={`${BASE}/clients/taiyabah-hall-screen.webp`}
              width={1000}
              height={562}
              loading="lazy"
              decoding="async"
              alt="The prayer hall screen at Taiyabah Masjid: a live clock, the five prayers with their beginning and jamāʿah times, the next jamāʿah marked, and a strip carrying Jumuʿah, sunrise and sunset."
            />
          </span>
          <span className="tb-neck" aria-hidden="true" />
          <span className="tb-foot" aria-hidden="true" />
          <figcaption>In the prayer hall</figcaption>
        </figure>

        <figure className="tb-unit tb-unit--lap">
          <span className="tb-shell">
            <img
              src={`${BASE}/clients/taiyabah-website.webp`}
              width={820}
              height={512}
              loading="lazy"
              decoding="async"
              alt="The Taiyabah Masjid website: a prayer-time bar across the header, the masjid's own photograph, and the congregation's charity number."
            />
          </span>
          <span className="tb-base" aria-hidden="true" />
          <figcaption>Their website</figcaption>
        </figure>

        <figure className="tb-unit tb-unit--ph">
          <span className="tb-shell">
            <img
              src={`${BASE}/clients/taiyabah-app.webp`}
              width={340}
              height={739}
              loading="lazy"
              decoding="async"
              alt="The Taiyabah Masjid app on a phone: the next jamāʿah and how long until it, today's five prayers with beginning and jamāʿah times, and sunrise."
            />
          </span>
          <figcaption>On a phone</figcaption>
        </figure>
      </div>

      <dl className="tb-what rv" style={{ "--i": "5" } as React.CSSProperties}>
        <div>
          <dt>What they have</dt>
          <dd>
            The website, the congregation app, the hall screens and the madrasah
            portal, which holds their roll — one record of one family behind all
            of it.
          </dd>
        </div>
        <div>
          <dt>What we built</dt>
          <dd>
            The design, the front end and the back end. Every screen was drawn
            for this masjid — we do not theme a masjid; we design one.
          </dd>
        </div>
        <div>
          <dt>What never changes</dt>
          <dd>
            The functions, the database and the rules about who may open a
            child&rsquo;s record. Identical for every masjid we take on.
          </dd>
        </div>
      </dl>

      <p className="btn-row rv" style={{ "--i": "6" } as React.CSSProperties}>
        <a className="btn btn--ghost" href="https://apps.apple.com/gb/app/taiyabah-masjid/id6822250468">
          <span className="btn__t">Their app on the App Store</span>
        </a>
        <a className="btn btn--ghost" href="https://play.google.com/store/apps/details?id=com.taiyabahmasjid.app">
          <span className="btn__t">On Google Play</span>
        </a>
        <a className="btn btn--ghost" href="https://www.taiyabahmasjid.com">
          <span className="btn__t">Their website</span>
        </a>
      </p>

      <p className="tb-note rv" style={{ "--i": "6" } as React.CSSProperties}>
        Live screen captures taken on 24 December 2026 — the hall screen at
        1920&times;1080, the app at iPhone 18 Pro resolution. The times are their
        real timetable for that day. The masjid&rsquo;s name and mark are theirs and
        are used with their permission.
      </p>
    </section>
  );
}

export default ClientTaiyabah;
