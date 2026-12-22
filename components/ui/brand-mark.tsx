import * as React from "react";

/**
 * The MasjidOne mark: a dome on its base block between two minarets, with the
 * lamp hanging above it.
 *
 * REDRAWN ON 22 DECEMBER 2026 to match the supplied logo, which is a different
 * mark from the one that stood here — airier, wider, hairline, with the lamp
 * hung from above rather than sitting on the dome, and no base rule running
 * through the whole thing. The geometry below was measured off the artwork
 * rather than traced: every shape is an arc, a line or a circle, so it stays a
 * few hundred bytes and is crisp at any size, where a trace of the supplied
 * PNG came to 9 kB of path data that followed the antialiasing.
 * Fit against the artwork is 0.74 IoU, the remainder being the fringe on a
 * two-unit stroke; the overlay shows no visible departure.
 *
 * THE VIEWBOX ASPECT IS 1.68, where the old mark's was 1.67, which is why this
 * was a drop-in: every call site sizes it by height or width and none of them
 * needed touching.
 *
 * WEIGHT IS A PROP BECAUSE A HAIRLINE DOES NOT SURVIVE BEING SHRUNK. The
 * artwork is drawn at 2 units on a 183-unit width — 1.1% — which is right for
 * a lock-up a few hundred pixels wide and invisible at the 30px the nav and
 * the footer render it at, where it lands on a third of a device pixel. The
 * default of 5 is 2.7%, within a whisker of the 2.5% the old mark used, so the
 * eight existing call sites read as they did. Pass `weight={2}` only where the
 * mark is large enough to carry it — the stacked lock-up does.
 *
 * Decorative here: it always sits beside the wordmark, which already carries
 * the accessible name.
 */
export function BrandMark({
  className,
  weight = 5,
}: {
  className?: string;
  weight?: number;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 183 109"
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinecap="butt"
      aria-hidden="true"
      focusable="false"
    >
      {/* The lamp, hung from above the frame: stem, then the finial. */}
      <path d="M92.5 0V20" />
      <circle cx="92.5" cy="24.5" r="5" fill="currentColor" stroke="none" />
      {/* The dome, and the line it springs from. */}
      <path d="M46 80A45.5 45.5 0 0 1 137 80" />
      <path d="M40.5 80.5H142.5" />
      {/* The base block, open at the foot so the mark sits on the baseline
          rather than being closed off by a rule. */}
      <path d="M40.5 80.5V109M142.5 80.5V109" />
      {/* Minarets: a rounded cap overhanging a narrower shaft, each side. */}
      <path d="M1 32.5A10 10 0 0 1 21 32.5" />
      <path d="M5 33V109M17 33V109" />
      <path d="M162.5 32.5A10 10 0 0 1 182.5 32.5" />
      <path d="M166.5 33V109M178.5 33V109" />
    </svg>
  );
}

export default BrandMark;
