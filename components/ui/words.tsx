import * as React from "react";

/**
 * Splits a line into rising words for `.rv--words`.
 *
 * WHY THIS IS MARKUP AND NOT A SCRIPT. The obvious implementation walks
 * the heading on load and wraps each word in a span. That costs a frame
 * of unstyled text on every visit, and it produces nothing at all for a
 * reader with scripting off — the page must still render without it
 * (see CLAUDE.md, "Accessibility and quality bar"). Rendering the spans
 * here puts the whole heading in the static export, where the text is
 * already correct before any CSS or JS arrives.
 *
 * THE SPACE GOES BETWEEN THE SPANS, NOT INSIDE THEM, and that is not a
 * stylistic choice. `.w` is display:inline-block, and CSS collapses
 * whitespace at the end of an inline-block\u2019s own box — so a trailing
 * space inside each span vanishes and the heading renders, and reads
 * aloud, as "Everymosquealreadyruns". Caught by asking the page for the
 * heading\u2019s text rather than by looking at it, which is the only way
 * this shows up: on screen the words are spaced by the rotation.
 *
 * `em` marks the one accent word a line is allowed, matching the arrival
 * section's single italic. Pass the text with the accent wrapped:
 *   <Words text="So we joined *them.*" />
 */
export function Words({ text, from = 0 }: { text: string; from?: number }) {
  const parts = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {parts.map((word, i) => {
        const accent = word.startsWith("*") && word.endsWith("*");
        const clean = accent ? word.slice(1, -1) : word;
        return (
          <React.Fragment key={i}>
            <span
              className="w"
              style={{ "--wi": String(from + i) } as React.CSSProperties}
            >
              {accent ? <em>{clean}</em> : clean}
            </span>
            {i < parts.length - 1 ? " " : null}
          </React.Fragment>
        );
      })}
    </>
  );
}
