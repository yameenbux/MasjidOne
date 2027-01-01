"""Shared ornament for the two television previews.

WHY THIS FILE EXISTS. The first pass at the hall screen and the foyer board
was a bordered grid of numerals — correct, legible and completely flat. Put
beside the boards actually designed for Taiyabah and Masjid-e-Salaam it looked
like a spreadsheet next to a piece of design. Those two carry, between them:
a pointed arch as the card silhouette, a geometric watermark behind the band,
the Arabic name set above the English, an icon per prayer, gradient fills
rather than flat ones, and the next prayer INVERTED into solid gold with a
countdown pill. That is the standard these previews are held to.

WHAT IS BORROWED AND WHAT IS NOT. The craft is borrowed; the colour is not.
Taiyabah's board is plum and Masjid-e-Salaam's is navy because those were
designed for them, and "every masjid is designed, not themed" means we must
not dress our own generic preview in a customer's palette. So the forms and
the level of finish come across; the ground stays MasjidOne's near-black, the
type ivory, the accent the one gold.
"""

def arch(w, h, spring=None):
    """An equilateral pointed arch: two arcs of radius w meeting at a point.

    Springing line solves from the geometry rather than being eyeballed —
    apex sits at y=0 when spring = sqrt(w^2 - (w/2)^2), so the curve is a true
    equilateral arch at any card width instead of an approximation that has to
    be renudged every time the layout changes.
    """
    import math
    s = spring if spring is not None else math.sqrt(w*w - (w/2)**2)
    s = min(s, h*0.72)
    return (f"M0,{h} L0,{s:.1f} A{w},{w} 0 0,1 {w/2},0 "
            f"A{w},{w} 0 0,1 {w},{s:.1f} L{w},{h} Z")

# An eight-point star tessellation, the plainest girih tile, at a weight that
# reads as texture on a wall and disappears on a phone-sized render.
STAR_TILE = (
 "<svg xmlns='http://www.w3.org/2000/svg' width='92' height='92' viewBox='0 0 92 92'>"
 "<g fill='none' stroke='%23C9A468' stroke-width='1' opacity='0.5'>"
 "<rect x='19' y='19' width='54' height='54'/>"
 "<rect x='19' y='19' width='54' height='54' transform='rotate(45 46 46)'/>"
 "<circle cx='46' cy='46' r='27'/>"
 "<path d='M46 0 V19 M46 73 V92 M0 46 H19 M73 46 H92'/>"
 "</g></svg>")
def tile_url():
    return "url(\"data:image/svg+xml;utf8," + STAR_TILE.replace("#","%23").replace("\n","") + "\")"

ICONS = {
 # stroke-only, currentColor, so one icon works on the dark card and again
 # inverted on the gold one without a second copy
 "fajr":  "<path d='M12 5v3M5.6 10.6 7.7 12.7M18.4 10.6 16.3 12.7M3 20h18M7 20a5 5 0 0 1 10 0'/><path d='M9.5 3.2 12 .7l2.5 2.5'/>",
 "zuhr":  "<circle cx='12' cy='12' r='4.6'/><path d='M12 2.2v2.6M12 19.2v2.6M2.2 12h2.6M19.2 12h2.6M5.1 5.1 7 7M17 17l1.9 1.9M18.9 5.1 17 7M7 17l-1.9 1.9'/>",
 "asr":   "<circle cx='12' cy='12' r='4.2'/><path d='M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6 7.2 7.2M16.8 16.8l1.6 1.6M18.4 5.6 16.8 7.2M7.2 16.8l-1.6 1.6' opacity='.75'/>",
 "maghrib":"<path d='M3 20h18M7 20a5 5 0 0 1 10 0M12 11V8'/><path d='M14.5 5.5 12 8 9.5 5.5'/><path d='M5.6 14.6 7.7 16.7M18.4 14.6 16.3 16.7' opacity='.7'/>",
 "isha":  "<path d='M19 14.8A8 8 0 0 1 9.2 5a8.4 8.4 0 1 0 9.8 9.8Z'/><path d='M17.5 3v3M16 4.5h3' opacity='.8'/>",
 "jumuah":"<path d='M12 2.6 4.5 8v12h15V8Z'/><path d='M12 20v-5h0a2.4 2.4 0 0 1 0 5Z' opacity='.6'/><path d='M12 2.6V.8'/>",
 "sunrise":"<path d='M3 19h18M7.5 19a4.5 4.5 0 0 1 9 0M12 10V6M14.6 8.2 12 5.6 9.4 8.2'/>",
 "sunset": "<path d='M3 19h18M7.5 19a4.5 4.5 0 0 1 9 0M12 5.6V9.6M9.4 7 12 9.6 14.6 7'/>",
}
def icon(name, size=34, sw=1.5):
    return (f"<svg class='ic' viewBox='0 0 24 24' width='{size}' height='{size}' fill='none' "
            f"stroke='currentColor' stroke-width='{sw}' stroke-linecap='round' "
            f"stroke-linejoin='round' aria-hidden='true'>{ICONS[name]}</svg>")


# ---------------------------------------------------------------------------
# WHAT WAS REMOVED, AND WHY, SO IT IS NOT REBUILT.
# A pass added cusped multifoil arches, a crenellated parapet and a repeating
# khatam frieze to the hall board. Each is authentic on its own; all three on
# one screen read as busy rather than as designed. The lesson is the one the
# great Gulf interiors actually teach and that imitating their surfaces misses:
# the ornament is carried by enormous quantities of quiet space around it.
# So the board keeps ONE motif, at large scale and very low contrast, and
# spends the rest of its budget on space and type.
# ---------------------------------------------------------------------------

MEDALLION = """<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' width='400' height='400'>
 <g fill='none' stroke='%23C9A468' stroke-width='1.1'>
  <circle cx='200' cy='200' r='196'/><circle cx='200' cy='200' r='150'/>
  <circle cx='200' cy='200' r='96'/>
  <rect x='62' y='62' width='276' height='276'/>
  <rect x='62' y='62' width='276' height='276' transform='rotate(45 200 200)'/>
  <rect x='104' y='104' width='192' height='192' transform='rotate(22.5 200 200)'/>
  <rect x='104' y='104' width='192' height='192' transform='rotate(67.5 200 200)'/>
 </g></svg>"""

def medallion_url():
    """One khatam medallion, drawn once and very large.

    A single huge motif at four per cent opacity reads as the marble inlay
    under a dome. The same geometry tiled small reads as wallpaper, which is
    what the previous board did wrong.
    """
    return "url(\"data:image/svg+xml;utf8," + MEDALLION.replace("#", "%23").replace("\n", "") + "\")"
