# -*- coding: utf-8 -*-
"""Emits the five app-* preview sources.

THE FRAME IS 760x1585 AND STANDS FOR A ~390pt PHONE, so one iOS point is
1.95px here. The first build of these screens ignored that and set body text
at 17px -- 8.7pt on the phone it depicts, half of iOS's 17pt. That single
number is most of why they read as web pages shrunk into a phone outline
rather than as an app, and no amount of restyling fixes it. Every size below
is written as points and converted, so the scale cannot drift again.

THE STRUCTURE IS TAKEN FROM THE TWO MASAJID WE BUILT FOR, and from what iOS
does generally -- checked against Starling, Monzo, Wise, N26 and Lloyds.
Both client apps, independently of each other, land on the same shape: a
coloured hero carrying the next jamaah at enormous size, then a sheet with a
rounded top edge holding a horizontal strip of the five prayers, a sunrise
line, a link to the full timetable, and the next card cut off by the fold.
That is the pattern here too.

WHAT IS NOT TAKEN IS THE COLOUR. Taiyabah's app is plum, Masjid-e-Salaam's is
navy, because each was designed for that masjid. These are MasjidOne's own
interface previews, so they are MasjidOne's near-black and gold. "Designed,
not themed" cuts both ways: the craft travels between them, the palette does
not.

Content rule 8 applies to every screen: these are interface previews, not
screenshots, and every name in them is obviously fictional.
"""

PT = 1.95                      # one iOS point, in px, at this frame size
def pt(v): return round(v * PT)

HEAD = '''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Albert+Sans:wght@300;400;500;600&family=Amiri&display=swap" rel="stylesheet">
<link rel="stylesheet" href="_c.css">
<style>
.win.ph{background:var(--paper);overflow:hidden;position:relative}

/* ---- iOS chrome -------------------------------------------------------- */
.sb{position:absolute;left:0;right:0;top:0;height:%(sb)spx;display:flex;align-items:flex-end;
  justify-content:space-between;padding:0 %(gut)spx %(sbpad)spx;z-index:8;background:none}
.sb b{font-size:%(f17)spx;font-weight:600;color:#fff;letter-spacing:.01em}
.island{position:absolute;left:50%%;top:%(isl)spx;transform:translateX(-50%%);
  width:%(islw)spx;height:%(islh)spx;border-radius:%(islh)spx;background:#000;z-index:7}
.sbr{display:flex;align-items:center;gap:%(g5)spx}
.sbr i{display:block;background:#fff;border-radius:2px}

.nav{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;
  justify-content:space-between;padding:%(navtop)spx %(gut)spx %(g10)spx;z-index:6;
  background:linear-gradient(to bottom,rgba(20,19,18,.88) 52%%,rgba(20,19,18,0));
  padding-bottom:%(g20)spx}
.lock{display:flex;align-items:center;gap:%(g10)spx}
.mk{width:%(mk)spx;height:%(mk)spx;border-radius:%(mkr)spx;border:1px solid rgba(201,164,104,.38);
  display:flex;align-items:center;justify-content:center;color:var(--brass);flex:none}
.nv{font-family:var(--font-serif),Georgia,serif;font-size:%(f20)spx;color:var(--ink);line-height:1}
.nv em{font-style:normal;color:var(--brass)}
.nsub{font-size:%(f11)spx;letter-spacing:.15em;text-transform:uppercase;color:var(--ink-3);
  margin-top:%(g4)spx}
.bell{width:%(btn)spx;height:%(btn)spx;border-radius:50%%;border:1px solid var(--rule);
  display:flex;align-items:center;justify-content:center;color:var(--ink-2);position:relative;
  background:rgba(255,255,255,.03)}
.badge{position:absolute;top:-2px;right:-2px;min-width:%(bdg)spx;height:%(bdg)spx;border-radius:%(bdg)spx;
  background:var(--brass);color:#17150F;font-size:%(f11)spx;font-weight:600;
  display:flex;align-items:center;justify-content:center;padding:0 %(g4)spx}

/* ---- the scrolling body ------------------------------------------------ */
/* the body runs the whole height; the chrome floats over it, which is what
   gives the blur something to do and what lets a card pass under the bar */
.body{position:absolute;inset:0;overflow:hidden;z-index:3;
  padding-top:%(top)spx;padding-bottom:%(tb)spx;
  -webkit-mask-image:linear-gradient(to bottom,#000 calc(100%% - %(fade)spx),transparent 100%%);
  mask-image:linear-gradient(to bottom,#000 calc(100%% - %(fade)spx),transparent 100%%)}

/* a large title, the way iOS sets one */
.lt{font-family:var(--font-serif),Georgia,serif;font-size:%(f34)spx;color:var(--ink);
  line-height:1.04;padding:%(g6)spx %(gut)spx %(g2)spx;letter-spacing:-.01em}
.lt i{font-style:italic;color:var(--brass)}
.ltsub{font-size:%(f15)spx;color:var(--ink-3);padding:0 %(gut)spx %(g14)spx;line-height:1.45}

/* a grouped card: soft fill, no hairline box, inset dividers between rows */
.grp{background:var(--paper-2);border-radius:%(r)spx;margin:0 %(gut)spx %(g14)spx;overflow:hidden}
.gh{font-size:%(f13)spx;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-3);
  padding:0 %(gut)spx %(g8)spx;margin-top:%(g4)spx}
.gr{display:flex;align-items:center;gap:%(g14)spx;padding:%(g14)spx %(g16)spx;position:relative}
.gr + .gr::before{content:"";position:absolute;left:%(g16)spx;right:0;top:0;height:1px;
  background:rgba(255,255,255,.07)}
.gr .t{flex:1;min-width:0}
.gr .t b{display:block;font-size:%(f17)spx;font-weight:500;color:var(--ink);line-height:1.3}
.gr .t span{display:block;font-size:%(f14)spx;color:var(--ink-3);line-height:1.42;margin-top:%(g3)spx}
.gr .v{font-size:%(f17)spx;color:var(--ink-2);font-variant-numeric:tabular-nums;white-space:nowrap}
.gr .v b{color:var(--ink);font-weight:500}
.chev{color:var(--ink-4);flex:none}

.pill{display:inline-flex;align-items:center;gap:%(g6)spx;border-radius:999px;
  padding:%(g6)spx %(g12)spx;font-size:%(f13)spx;white-space:nowrap}
.link{display:block;text-align:right;padding:0 %(gut)spx %(g14)spx;color:var(--brass);
  font-size:%(f15)spx;font-weight:500}

/* ---- tab bar ----------------------------------------------------------- */
/* the scrim is the other half of the fade: the mask thins the content, this
   darkens what is left, so a row passing under the bar dissolves instead of
   being sliced */
.scrim{position:absolute;left:0;right:0;bottom:%(tb)spx;height:%(scr)spx;z-index:5;
  background:linear-gradient(to bottom,rgba(20,19,18,0),rgba(20,19,18,.92));pointer-events:none}
.tabs2{position:absolute;left:0;right:0;bottom:0;height:%(tb)spx;display:flex;
  align-items:flex-start;padding-top:%(g8)spx;z-index:6;
  background:rgba(20,19,18,.72);backdrop-filter:saturate(180%%) blur(26px);
  -webkit-backdrop-filter:saturate(180%%) blur(26px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.07)}
.tb{flex:1;display:flex;flex-direction:column;align-items:center;gap:%(g4)spx;color:var(--ink-4)}
.tb.on{color:var(--brass)}
.tb span{font-size:%(f10)spx;letter-spacing:.01em}
.home{position:absolute;left:50%%;transform:translateX(-50%%);bottom:%(g8)spx;
  width:%(hi)spx;height:%(hih)spx;border-radius:%(hih)spx;background:rgba(243,235,224,.32)}
%(css)s
</style></head><body><div class="win ph">
<div class="island"></div>
<div class="sb"><b>9:41</b><span class="sbr">
  <i style="width:%(i1)spx;height:%(ih)spx"></i><i style="width:%(i2)spx;height:%(ih)spx"></i>
  <i style="width:%(i3)spx;height:%(ih)spx;border-radius:3px"></i></span></div>
'''

S = dict(
  sb=pt(54), sbpad=pt(8), gut=pt(18), isl=pt(11), islw=pt(92), islh=pt(31),
  g2=pt(2), g3=pt(3), g4=pt(4), g5=pt(5), g6=pt(6), g8=pt(8), g10=pt(10),
  g12=pt(12), g14=pt(14), g16=pt(16),
  f10=pt(10), f11=pt(11), f13=pt(13), f14=pt(14), f15=pt(15), f17=pt(17),
  f12=pt(12), f16=pt(16), f19=pt(19), f20=pt(20), f22=pt(22), f26=pt(26), f28=pt(28),
  f30=pt(30), f34=pt(34), f48=pt(48), f64=pt(64), f72=pt(72),
  g20=pt(20), g24=pt(24), cr=pt(13), sr=pt(26),
  r=pt(16), btn=pt(38), bdg=pt(17), tb=pt(83), hi=pt(140), hih=pt(5),
  i1=pt(17), i2=pt(15), i3=pt(25), ih=pt(11),
  top=pt(54+70), fade=pt(58), scr=pt(64), mk=pt(36), mkr=pt(10), navtop=pt(54+8),
)

MARK = ("<svg viewBox='0 0 24 24' width='%d' height='%d' fill='none' stroke='currentColor' "
        "stroke-width='1.3' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'>"
        "<path d='M12 3.4c2.1 1.5 3.3 3.5 3.3 5.6 0 1.5-.7 2.6-1.5 3.4h-3.6c-.8-.8-1.5-1.9-1.5-3.4 0-2.1 1.2-4.1 3.3-5.6Z'/>"
        "<path d='M5.6 20.6v-6.1a6.4 6.4 0 0 1 12.8 0v6.1'/>"
        "<path d='M3.6 20.6h16.8'/><path d='M12 2v1.4'/></svg>")

ICON = {
 "Home":     "<path d='M3.4 10.6 12 3.6l8.6 7v8.2a1.6 1.6 0 0 1-1.6 1.6H5a1.6 1.6 0 0 1-1.6-1.6Z'/>",
 "Times":    "<circle cx='12' cy='12' r='8.4'/><path d='M12 7.2V12l3.2 2'/>",
 "Notices":  "<path d='M6.2 10a5.8 5.8 0 0 1 11.6 0c0 4 1.4 5.4 1.4 5.4H4.8S6.2 14 6.2 10Z'/><path d='M10 18.4a2.2 2.2 0 0 0 4 0'/>",
 "Give":     "<path d='M12 19.6S4.4 15.2 4.4 9.9A3.9 3.9 0 0 1 12 8.3a3.9 3.9 0 0 1 7.6 1.6c0 5.3-7.6 9.7-7.6 9.7Z'/>",
 "Du&#703;&#257;s": "<path d='M4.6 5.2h5.2A2.2 2.2 0 0 1 12 7.4v11a2 2 0 0 0-2-1.6H4.6Z'/><path d='M19.4 5.2h-5.2A2.2 2.2 0 0 0 12 7.4v11a2 2 0 0 1 2-1.6h5.4Z'/>",
 "Madrasah": "<path d='M2.8 9 12 4.6 21.2 9 12 13.4Z'/><path d='M6.6 11v4.8c0 1.4 2.4 2.6 5.4 2.6s5.4-1.2 5.4-2.6V11'/>",
 "chev":     "<path d='m9 5 7 7-7 7'/>",
 "bell":     "<path d='M6.2 10a5.8 5.8 0 0 1 11.6 0c0 4 1.4 5.4 1.4 5.4H4.8S6.2 14 6.2 10Z'/><path d='M10 18.4a2.2 2.2 0 0 0 4 0'/>",
}
def ic(name, size=24, sw=1.6, cls=""):
    return ("<svg class='%s' viewBox='0 0 24 24' width='%d' height='%d' fill='none' "
            "stroke='currentColor' stroke-width='%s' stroke-linecap='round' "
            "stroke-linejoin='round' aria-hidden='true'>%s</svg>" % (cls, size, size, sw, ICON[name]))

TABS = [("Home","h"),("Times","t"),("Notices","n"),("Give","g"),("Madrasah","m")]
def tabs(active):
    out = '<div class="scrim"></div><div class="tabs2">'
    for label, key in TABS:
        out += '<div class="tb%s">%s<span>%s</span></div>' % (
            " on" if key == active else "", ic(label, pt(23), 1.7), label)
    return out + '<div class="home"></div></div>\n</div></body></html>'

def write(name, css, body, active):
    d = dict(S); d["css"] = css
    open(name + '.src.html', 'w').write(HEAD % d + body + tabs(active))
