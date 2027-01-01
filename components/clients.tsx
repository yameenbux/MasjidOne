import * as React from "react";
import { LIVE_CLIENTS, type MasjidClient } from "@/lib/clients";
import { Words } from "@/components/ui/words";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * The masajid named on this site. Was `client-taiyabah.tsx`; generalised
 * on 1 January 2027 so a second masjid is a row in lib/clients.ts rather
 * than a second component. THE GATE MOVED WITH IT, it did not loosen:
 * lib/clients.ts carries the three conditions a masjid must meet before
 * `live` may be set, and content rules 5 and 6 in CLAUDE.md still govern.
 *
 * WHY THIS SECTION EARNS A CUSTOMER'S NAME AT ALL. Everything here is a
 * live capture of a surface a visitor can go and check for themselves —
 * the hall screen, the website, the app in both stores. A committee can
 * open it on their own phone. That is worth more than a logo wall, and
 * it is the whole of the argument: the proof is the working software,
 * never the mark.
 *
 * THE DEVICES ARE THEIRS AND THE FRAME IS OURS, which is the argument
 * the section makes in pictures as well as in words. Their plum and gold
 * against this page's near-black is not a clash to be designed away; it
 * is the point, and it is why "make the client's surfaces match our
 * site" is the one thing never to do here.
 *
 * The stage is CSS 3D, not a WebGL scene: see the note in globals.css.
 */
function Stage({ c }: { c: MasjidClient }) {
  const { hall, web, app } = c.surfaces;
  return (
    <div className="stage rv" style={{ "--i": "4" } as React.CSSProperties}>
      <div className="rig">
        <span className="pulse" aria-hidden="true" />
        {hall && (
          <figure className="surf sHall">
            <img
              src={`${BASE}${hall}`}
              width={1000}
              height={562}
              loading="lazy"
              decoding="async"
              alt={`The prayer hall screen at ${c.name}: a live clock, the five prayers with their beginning and jamāʿah times, the next jamāʿah marked, and a strip carrying Jumuʿah, sunrise and sunset.`}
            />
            <figcaption>In the prayer hall</figcaption>
          </figure>
        )}
        {web && (
          <figure className="surf sWeb">
            <img
              src={`${BASE}${web}`}
              width={820}
              height={512}
              loading="lazy"
              decoding="async"
              alt={`The ${c.name} website: a prayer-time bar across the header, the masjid's own photograph, and the congregation's charity number.`}
            />
            <figcaption>Their website</figcaption>
          </figure>
        )}
        {app && (
          <figure className="surf sApp">
            <img
              src={`${BASE}${app}`}
              width={340}
              height={739}
              loading="lazy"
              decoding="async"
              alt={`The ${c.name} app on a phone: the next jamāʿah and how long until it, today's five prayers with beginning and jamāʿah times, and sunrise.`}
            />
            <figcaption>On a phone</figcaption>
          </figure>
        )}
      </div>
    </div>
  );
}

function Client({ c }: { c: MasjidClient }) {
  return (
    <>
      {LIVE_CLIENTS.length > 1 && (
        <h3 className="rv cl-name" style={{ "--i": "1" } as React.CSSProperties}>
          {c.name}
        </h3>
      )}
      {c.mark && (
        <p className="rv tb-mark">
          <img
            src={`${BASE}${c.mark}`}
            width={240}
            height={170}
            loading="lazy"
            decoding="async"
            alt={c.name}
          />
        </p>
      )}
      <Stage c={c} />
      <p className="stage-note rv" style={{ "--i": "5" } as React.CSSProperties}>
        Change it once &middot; every surface follows
      </p>

      {c.what && (
        <dl className="tb-what rv" style={{ "--i": "5" } as React.CSSProperties}>
          {c.what.map((w) => (
            <div key={w.dt}>
              <dt>{w.dt}</dt>
              <dd>{w.dd}</dd>
            </div>
          ))}
        </dl>
      )}

      {c.links && (
        <p className="btn-row rv" style={{ "--i": "6" } as React.CSSProperties}>
          {c.links.map((l) => (
            <a className="btn btn--ghost" key={l.href} href={l.href}>
              <span className="btn__t">{l.label}</span>
            </a>
          ))}
        </p>
      )}

      <p className="tb-note rv" style={{ "--i": "6" } as React.CSSProperties}>
        {c.note} The masjid&rsquo;s name and mark are theirs and are used with
        their permission.
      </p>
    </>
  );
}

export function Clients() {
  if (LIVE_CLIENTS.length === 0) return null;
  return (
    <section className="sect sect--mid wrap" id="clients">
      <p className="eyebrow eyebrow--brass rv" style={{ "--i": "1" } as React.CSSProperties}>
        {LIVE_CLIENTS.length > 1 ? "Masajid on MasjidOne" : "A masjid on MasjidOne"}
      </p>
      <div className="drawrule rv" style={{ "--i": "1" } as React.CSSProperties} />
      <h2
        className="rv rv--words measure"
        style={{ "--i": "2" } as React.CSSProperties}
      >
        <Words text="The wall, the website and the pocket, off one *timetable.*" />
      </h2>
      <p className="rv measure" style={{ "--i": "3" } as React.CSSProperties}>
        Designed for them, not skinned from a template. The screens on the wall,
        the website and the app in a pocket all read one timetable — and none of
        them look like this page, because we drew them for the masjid, front end
        and back end.
      </p>

      {LIVE_CLIENTS.map((c) => (
        <Client key={c.slug} c={c} />
      ))}

      {/* Said once, beneath both, rather than repeated under each. It was
          word-for-word identical in every client's own list, which cost
          ~290px of a section that was already long — and saying it twice
          quietly argued the opposite of what it claims. Standing alone
          under two masajid that look nothing like each other, it is the
          point of the section: the surfaces differ, the system does not. */}
      {LIVE_CLIENTS.length > 1 && (
        <p className="cl-constant rv" style={{ "--i": "6" } as React.CSSProperties}>
          <span className="cl-constant__k">What never changes</span>
          The functions, the database and the rules about who may open a
          child&rsquo;s record are identical for every masjid we take on. Only
          the surfaces are designed.
        </p>
      )}
    </section>
  );
}

export default Clients;
