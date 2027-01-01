import * as React from "react";
import { Words } from "@/components/ui/words";

/* THE ADMIN CENTRE — added 1 January 2027.
 *
 * The site sold five finished products and the join between the two halves,
 * and never said the thing that makes those five one purchase rather than
 * five: a masjid gets ONE admin centre, and every surface reads from it.
 * A committee was being asked to infer the architecture from a list.
 *
 * EVERY CLAIM BELOW WAS CHECKED AGAINST THE LIVE DATABASE on 1 January 2027,
 * not taken from the pitch — content rule 1, and this file has been wrong in
 * both directions before.
 *
 *   One centre, not two. `verified_madrasah()` is
 *   `is_aal2() AND (is_admin() OR has_role('madrasah'))` — an admin passes the
 *   madrasah gate by being an admin. So one sign-in reaches both sides; there
 *   is no second login for the madrasah, which is exactly what a committee
 *   would otherwise assume from a list of five products.
 *
 *   One gate over all of it. The same `verified_admin()` guards prayer times
 *   (`change_prayer_time`, `save_prayer_year`, `set_prayer_year_published`),
 *   notices (`publish_notice`, `set_notice_published`), website content
 *   (`set_site_content`, `save_masjid_profile`, `record_masjid_image`), app
 *   notifications (`app_notification_start`), giving and Gift Aid
 *   (`record_cash_donation`, `mark_gift_aid_claimed`), the whole madrasah
 *   (`import_the_register`, `raise_madrasah_charges`, `create_parent_login`)
 *   and who may do what (`set_person_roles`, `create_teacher_login`).
 *
 *   Two-factor is enforced, not offered. `verified_admin()` is
 *   `is_aal2() AND is_admin()`, and `is_aal2()` reads the JWT's `aal` claim
 *   defaulting to 'aal1' — it fails closed. An administrator cannot reach a
 *   child's record with a password alone. That was true for months and the
 *   site never said so.
 *
 * WHAT THIS SECTION DELIBERATELY DOES NOT SAY. The platform also carries
 * membership, courses, vacancies, nikah, hall and iʿtikāf bookings, charity
 * collections, admissions and safeguarding concerns. They are built and they
 * are admin-gated, but the canonical list in CLAUDE.md is FIVE products, and
 * what is built is not the same question as what is sold. Adding them to the
 * offer is the founder's call, not a copy change.
 */

type Surface = { k: string; name: string; what: string };

const SURFACES: Surface[] = [
  {
    k: "screens",
    name: "The hall screens",
    what: "Unlimited televisions, the masjid's own times, no computer in the cupboard.",
  },
  {
    k: "web",
    name: "The website",
    what: "Timetable, notices and pages, current because they are not maintained twice.",
  },
  {
    k: "app",
    name: "The congregation app",
    what: "Jamāʿah reminders, giving, bookings — and a parent's own children.",
  },
  {
    k: "madrasah",
    name: "The madrasah portal",
    what: "Registers, fees, progress and staff. The same sign-in, not a second one.",
  },
];

export function Ecosystem() {
  return (
    <section className="sect sect--mid wrap" id="ecosystem">
      <p className="eyebrow eyebrow--brass rv">The admin centre</p>
      <div className="drawrule rv" style={{ "--i": "1" } as React.CSSProperties} />

      <h2 className="rv rv--words" style={{ "--i": "2" } as React.CSSProperties}>
        <Words text="One place to change it. Everywhere else *follows.*" />
      </h2>

      <p className="measure rv" style={{ "--i": "3" } as React.CSSProperties}>
        A masjid on MasjidOne gets one admin centre. Change the jamāʿah time
        there and the wall, the website and every phone change with it. Publish
        a janāzah notice once and it is on all three before you have put the
        phone down. It is not four systems kept in step. It is one system with
        four faces.
      </p>

      {/* One connected drawing rather than a ring and a separate list: the
          hub, a spine down from it, and a riser up to each surface, so the
          line a visitor follows is the claim. The first take was an abstract
          ring with the four names in a grid underneath — the spokes reached
          nothing and it read as a gunsight. The connectors are aria-hidden;
          the names and descriptions are an ordinary list, so nothing is lost
          without CSS or with a screen reader. */}
      <div className="eco rv" style={{ "--i": "4" } as React.CSSProperties}>
        <p className="eco__hub">
          <span className="eco__hub-k">The masjid&rsquo;s admin centre</span>
          <span className="eco__hub-v">One sign-in</span>
        </p>
        <span className="eco__spine" aria-hidden="true" />
        <ul className="eco__list">
          {SURFACES.map((s) => (
            <li key={s.k} className="eco__item">
              <span className="eco__riser" aria-hidden="true" />
              <span className="eco__name">{s.name}</span>
              <span className="eco__what">{s.what}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="eco__foot rv" style={{ "--i": "5" } as React.CSSProperties}>
        <span className="eco__foot-k">And the part nobody asks about until later</span>
        An administrator signs in with a second factor, every time — a password
        alone does not open a child&rsquo;s record. A teacher sees their own
        classes, a parent their own children, the committee the committee&rsquo;s
        work. The centre is one place, not one key.
      </p>

      {/* A quiet link rather than a second button: this sits a third of the
          way down and the page should not read as a funnel. */}
      <p className="eco__see rv" style={{ "--i": "6" } as React.CSSProperties}>
        <a href="#contact">Ask us to open it for you</a> — we sign in to the
        real centre on the call, not a slide of one.
      </p>
    </section>
  );
}
