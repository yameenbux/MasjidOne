import * as React from "react";
import { BrandMark } from "@/components/ui/brand-mark";

/**
 * The full stacked lock-up: the mark between two rules, the wordmark, a gold
 * rule, and the line that says what the product is.
 *
 * Added 22 December 2026, from the supplied logo. Its proportions are the
 * artwork's own, measured off it and expressed against the wordmark's own
 * size so the whole thing scales from one `font-size`:
 *
 *     mark row      83% of the wordmark's width   (535 / 641 in the artwork)
 *     gold rule     93%                           (599 / 641)
 *     strapline     86%                           (551 / 641)
 *     each gap      0.30em                        (47px against a ~155px em)
 *
 * THE WORDMARK IS LIVE TEXT FOR NOW, and deliberately one element so the
 * vector can replace it without disturbing anything else. The supplied artwork
 * is a 1244px PNG, which is not enough to reproduce the lettering: tracing it
 * came to 45 kB of path data that still went soft when enlarged. Until the
 * vector arrives this is the site's own serif, so the lock-up's structure is
 * the logo's and its lettering is not.
 *
 * IT IS MARKUP RATHER THAN ONE SVG so the rules and the type come from the
 * design tokens and stay in step with the rest of the site — see the colour
 * note in CLAUDE.md. Only the mark is drawn.
 *
 * The mark takes `weight={2}` here, the hairline the artwork uses, which it
 * can carry at this size and cannot at the 30px the nav renders it at.
 */
export function BrandLockup({ className }: { className?: string }) {
  return (
    <div className={className ? `lockup ${className}` : "lockup"}>
      {/* NOT <p> ELEMENTS, and that is load-bearing rather than fussy: the
          footer carries a `.ftr p{margin:0}` reset that outranks every class
          below and silently flattened this lock-up's spacing the first time
          round — the strapline sat on the rule. A logo is not prose, so these
          are divs and spans and the reset cannot reach them. */}
      <div className="lockup__top" aria-hidden="true">
        <span className="lockup__rule" />
        <BrandMark className="lockup__mark" weight={2} />
        <span className="lockup__rule" />
      </div>
      {/* The accessible name for the whole lock-up lives here; everything
          else in it is decoration or a restatement. */}
      <div className="lockup__word">
        Masjid<i>One</i>
      </div>
      <div className="lockup__bar" aria-hidden="true" />
      <div className="lockup__strap">
        Madrasah <span aria-hidden="true">·</span> Congregation
      </div>
    </div>
  );
}

export default BrandLockup;
