# -*- coding: utf-8 -*-
exec(open('_phone.py').read())

A = lambda s: s   # Arabic passes through; the file is utf-8

# ===========================================================================
# 1. HOME / PRAYER TIMES  -- the flagship, and the one both client apps agree
#    on: a hero carrying the next jamaah at enormous size, then a sheet.
# ===========================================================================
PR = [("الفجر","Fajr","5:42","6:15",0), ("الظهر","Zuhr","12:06","1:00",0),
      ("العصر","&#703;Asr","2:21","4:45",1), ("المغرب","Maghrib","4:08","4:14",0),
      ("العشاء","&#703;Isha","5:44","7:30",0)]
rail = ""
for ar, en, b, j, now in PR:
    rail += ('<div class="cel%s"><div class="car">%s</div><div class="cen">%s</div>'
             '<div class="cb">%s</div><div class="cj">%s</div></div>' %
             (" on" if now else "", ar, en, b, j))

css = '''
/* the body is unpadded on this screen only; the hero carries the clearance */
.body{padding-top:0}
.hero{position:relative;padding:%(top)spx %(gut)spx %(g20)spx;overflow:hidden}
.hero::before{content:"";position:absolute;left:-18%%;top:-30%%;width:136%%;height:150%%;
  background:radial-gradient(ellipse at 50%% 46%%,rgba(201,164,104,.19),rgba(201,164,104,.05) 48%%,transparent 72%%)}
.hero>*{position:relative}
.slm{font-family:'Amiri',serif;font-size:%(f26)spx;color:var(--brass);direction:rtl;
  text-align:center;margin-top:%(g4)spx}
.dt{display:flex;justify-content:center;margin-top:%(g12)spx}
.dt span{background:rgba(255,255,255,.06);border-radius:999px;padding:%(g6)spx %(g14)spx;
  font-size:%(f13)spx;color:var(--ink-2)}
.eyb{font-size:%(f12)spx;letter-spacing:.26em;text-transform:uppercase;color:var(--brass);
  text-align:center;margin-top:%(g20)spx}
.pn{text-align:center;margin-top:%(g6)spx;font-family:var(--font-serif),Georgia,serif;
  font-size:%(f30)spx;color:var(--ink);line-height:1}
.pn em{font-style:normal;font-family:'Amiri',serif;font-size:%(f26)spx;color:var(--ink-2);margin-left:%(g8)spx}
.big{text-align:center;font-family:var(--font-serif),Georgia,serif;font-size:%(f72)spx;
  color:var(--ink);line-height:.96;font-variant-numeric:tabular-nums;margin-top:%(g4)spx}
.big i{font-style:normal;font-size:%(f26)spx;color:var(--ink-3);margin-left:%(g6)spx}
.und{display:flex;align-items:center;justify-content:center;gap:%(g10)spx;margin-top:%(g14)spx}
.und .pill{background:rgba(201,164,104,.16);color:var(--brass);font-weight:500}
.und em{font-style:normal;font-size:%(f13)spx;color:var(--ink-3)}
/* how far through the gap between adhan and jamaah we are. A still cannot
   animate, so the one thing worth showing is a state that could only be true
   right now -- which is also the difference between a screenshot of an app
   and a drawing of one. */
.trk{margin:%(g16)spx auto 0;width:%(trkw)spx;height:%(trkh)spx;border-radius:%(trkh)spx;
  background:rgba(255,255,255,.07);position:relative;overflow:hidden}
.trk i{position:absolute;left:0;top:0;bottom:0;width:38%%;border-radius:%(trkh)spx;
  background:linear-gradient(90deg,rgba(201,164,104,.45),var(--brass))}
.trkl{display:flex;justify-content:space-between;width:%(trkw)spx;margin:%(g6)spx auto 0;
  font-size:%(f12)spx;color:var(--ink-4);font-variant-numeric:tabular-nums}

.sheet{background:var(--paper-2);border-radius:%(sr)spx %(sr)spx 0 0;padding:%(g10)spx 0 0;
  margin-top:%(g4)spx;min-height:100%%}
.grab{width:%(gw)spx;height:%(gh)spx;border-radius:%(gh)spx;background:rgba(255,255,255,.14);
  margin:0 auto %(g14)spx}
.shd{display:flex;align-items:baseline;justify-content:space-between;padding:0 %(gut)spx %(g10)spx}
.shd b{font-family:var(--font-serif),Georgia,serif;font-size:%(f22)spx;color:var(--ink);font-weight:400}
.shd span{font-size:%(f13)spx;color:var(--ink-3)}
.rail{display:flex;gap:%(g8)spx;padding:0 %(gut)spx}
.cel{flex:1;background:rgba(255,255,255,.035);border-radius:%(cr)spx;padding:%(g10)spx %(g4)spx;
  text-align:center;border:1.5px solid transparent}
.cel.on{border-color:var(--brass);background:rgba(201,164,104,.10)}
.car{font-family:'Amiri',serif;font-size:%(f13)spx;color:var(--ink-3);direction:rtl}
.cen{font-size:%(f13)spx;color:var(--ink-2);margin-top:%(g2)spx}
.cb{font-size:%(f14)spx;color:var(--ink-3);margin-top:%(g8)spx;font-variant-numeric:tabular-nums}
.cj{font-family:var(--font-serif),Georgia,serif;font-size:%(f19)spx;color:var(--ink);
  margin-top:%(g2)spx;font-variant-numeric:tabular-nums}
.cel.on .cj,.cel.on .cen{color:var(--brass)}
.sun{margin:%(g12)spx %(gut)spx 0;background:rgba(201,164,104,.08);border-radius:%(cr)spx;
  padding:%(g12)spx %(g14)spx;font-size:%(f14)spx;color:var(--ink-2);text-align:center}
.sun b{color:var(--ink);font-weight:500}
''' % dict(S, gw=pt(38), gh=pt(5), trkw=pt(232), trkh=pt(4))

body = '''<div class="nav">
  <div class="lock"><span class="mk">%(mark)s</span>
    <div><div class="nv">Masjid al&#8209;Bay<em>&#257;</em>n</div>
      <div class="nsub">Greater Manchester</div></div></div>
  <div class="bell">%(bell)s<span class="badge">2</span></div></div>
<div class="body">
  <div class="hero">
    <div class="slm">السَّلَامُ عَلَيْكُمْ</div>
    <div class="dt"><span>Thursday 6 November &middot; 14 Jum&#257;d&#257; al&#8209;&#362;l&#257; 1448</span></div>
    <div class="eyb">Next jam&#257;&#703;ah</div>
    <div class="pn">&#703;Asr <em>العصر</em></div>
    <div class="big">4:45<i>pm</i></div>
    <div class="und"><span class="pill">in 38 min</span><em>Begins 2:21 pm</em></div>
    <div class="trk"><i></i></div>
    <div class="trkl"><span>2:21</span><span>4:45</span></div>
  </div>
  <div class="sheet"><div class="grab"></div>
    <div class="shd"><b>Today</b><span>Begins &amp; jam&#257;&#703;ah</span></div>
    <div class="rail">%(rail)s</div>
    <div class="sun">&#9788; <b>Sunrise 8:26</b> &mdash; Fajr ends</div>
    <a class="link">Full timetable &rsaquo;</a>
    <div class="grp">
      <div class="gr"><div class="t"><b>Remind me before jam&#257;&#703;ah</b>
        <span>20 minutes &middot; yours, not the masjid&rsquo;s</span></div>
        <div class="v"><b>On</b></div>%(chev)s</div>
      <div class="gr"><div class="t"><b>Jumu&#703;ah</b>
        <span>First 1:00 pm, second 1:45 pm</span></div>%(chev)s</div>
      <div class="gr"><div class="t"><b>Qibla</b><span>119&deg; from here</span></div>%(chev)s</div>
    </div>
    <div class="gh">Also from the masjid</div>
    <div class="grp"><div class="gr"><div class="t"><b>Jan&#257;zah after Zuhr today</b>
      <span>Main hall. Please be seated by 12:50.</span></div></div>
      <div class="gr"><div class="t"><b>Madrasah half term from Monday</b>
        <span>Classes resume the following week.</span></div></div></div>
  </div>
</div>''' % dict(rail=rail, bell=ic("bell", pt(19), 1.7), chev=ic("chev", pt(15), 2, "chev"),
            mark=MARK % (pt(19), pt(19)))
write('app-prayer-times', css, body, 'h')
print('app-prayer-times')

# ===========================================================================
# 2. NOTICES  -- a large title, filter chips, and one grouped list that runs
#    past the fold. The iOS references (Lloyds, Wise) all group rows inside a
#    single soft card with inset dividers rather than giving each row its own
#    bordered box, which is what the first draft did and why it read as a web
#    form.
# ===========================================================================
NOTICES = [
 ("Jan&#257;zah after Zuhr","Main hall. Please be seated by 12:50. The burial follows at the cemetery.","Today",1),
 ("Jumu&#703;ah times this week","First jam&#257;&#703;ah 1:00 pm, second 1:45 pm. Doors from 12:30.","Yesterday",1),
 ("Madrasah half term","Closed Monday to Friday next week. Classes resume the following Monday.","2 days ago",0),
 ("Winter appeal &mdash; the roof","&pound;18,400 of &pound;25,000 raised. Nine days left.","4 days ago",0),
 ("Qur&#702;&#257;n class for brothers","Saturdays after Fajr, upstairs. No need to register.","Last week",0),
 ("Food bank collection","Friday, before and after Jumu&#703;ah.","Last week",0),
 ("Car park resurfacing","Monday to Wednesday. Please use the side road.","Last week",0),
 ("Sisters&rsquo; halaqah","Tuesdays 6:30 pm, upstairs. All welcome.","2 weeks ago",0),
]
rows = ""
for t, s, when, unread in NOTICES:
    rows += ('<div class="gr"><div class="t"><b>%s</b><span>%s</span>'
             '<em>%s</em></div>%s</div>' % (t, s, when, '<span class="dot"></span>' if unread else ''))

css2 = '''
.chips{display:flex;flex-wrap:nowrap;gap:%(g8)spx;padding:0 %(gut)spx %(g14)spx;overflow:hidden}
.chip{flex:none;border-radius:999px;padding:%(g8)spx %(g14)spx;font-size:%(f14)spx;
  background:rgba(255,255,255,.05);color:var(--ink-2);white-space:nowrap}
.chip.on{background:var(--brass);color:#17150F;font-weight:500}
.gr .t em{display:block;font-style:normal;font-size:%(f12)spx;letter-spacing:.1em;
  text-transform:uppercase;color:var(--ink-4);margin-top:%(g6)spx}
.dot{flex:none;width:%(dot)spx;height:%(dot)spx;border-radius:50%%;background:var(--brass);
  align-self:flex-start;margin-top:%(g6)spx}
''' % dict(S, dot=pt(8))

body2 = '''<div class="nav"><div><div class="nv">Notices</div></div>
  <div class="bell">%(bell)s</div></div>
<div class="body">
  <div class="ltsub" style="padding-top:%(g2)spx">Everything the masjid has posted, newest first.</div>
  <div class="chips"><span class="chip on">All</span><span class="chip">Masjid</span>
    <span class="chip">Madrasah</span><span class="chip">Appeals</span><span class="chip">Events</span></div>
  <div class="grp">%(rows)s</div>
</div>''' % dict(S, rows=rows, bell=ic("bell", pt(19), 1.7))
write('app-notices', css2, body2, 'n')
print('app-notices')

# ===========================================================================
# 3. GIVING
# ===========================================================================
css3 = '''
.amt{text-align:center;padding:%(g16)spx 0 %(g10)spx}
.amt b{font-family:var(--font-serif),Georgia,serif;font-size:%(f64)spx;color:var(--ink);
  font-weight:400;line-height:1;font-variant-numeric:tabular-nums}
.amt i{font-style:normal;font-size:%(f30)spx;color:var(--ink-3);vertical-align:.34em;margin-right:%(g4)spx}
.caret{display:inline-block;width:2px;height:%(f48)spx;background:var(--brass);
  vertical-align:-.10em;margin-left:%(g4)spx}
.amtx{font-size:%(f14)spx;color:var(--ink-3);margin-top:%(g10)spx}
.quick{display:grid;grid-template-columns:repeat(3,1fr);gap:%(g8)spx;padding:0 %(gut)spx %(g14)spx}
.q{background:rgba(255,255,255,.05);border-radius:%(cr)spx;padding:%(g14)spx 0;text-align:center;
  font-size:%(f17)spx;color:var(--ink-2);border:1.5px solid transparent}
.q.on{border-color:var(--brass);color:var(--brass);background:rgba(201,164,104,.10)}
.sw{flex:none;width:%(sww)spx;height:%(swh)spx;border-radius:999px;background:var(--brass);position:relative}
.sw::after{content:"";position:absolute;right:%(swp)spx;top:%(swp)spx;width:%(swk)spx;height:%(swk)spx;
  border-radius:50%%;background:#17150F}
.pay{margin:0 %(gut)spx %(g10)spx;border-radius:%(cr)spx;padding:%(g16)spx;text-align:center;
  font-size:%(f17)spx;font-weight:600;background:var(--ink);color:#141312}
.pay2{margin:0 %(gut)spx %(g10)spx;border-radius:%(cr)spx;padding:%(g16)spx;text-align:center;
  font-size:%(f17)spx;color:var(--ink-2);background:rgba(255,255,255,.05)}
.comm{text-align:center;font-size:%(f14)spx;color:var(--ink-3);padding:0 %(gut)spx %(g16)spx;line-height:1.5}
.comm b{color:var(--brass);font-weight:500}
''' % dict(S, sww=pt(51), swh=pt(31), swk=pt(27), swp=pt(2))

body3 = '''<div class="nav"><div><div class="nv">Give</div></div>
  <div class="bell">%(bell)s</div></div>
<div class="body">
  <div class="ltsub" style="padding-top:%(g2)spx">To the roof appeal &middot; Masjid al&#8209;Bay&#257;n</div>
  <div class="amt"><b><i>&pound;</i>50</b><span class="caret"></span>
    <div class="amtx">Tap to change</div></div>
  <div class="quick"><span class="q">&pound;10</span><span class="q">&pound;25</span>
    <span class="q on">&pound;50</span><span class="q">&pound;100</span>
    <span class="q">&pound;250</span><span class="q">Other</span></div>
  <div class="grp">
    <div class="gr"><div class="t"><b>Add Gift Aid</b>
      <span>I am a UK taxpayer and want the masjid to claim on this and on what I have given before.</span></div>
      <div class="sw"></div></div>
    <div class="gr"><div class="t"><b>The masjid receives</b></div>
      <div class="v"><b>&pound;62.50</b></div></div>
  </div>
  <div class="pay">Apple&nbsp;Pay</div>
  <div class="pay2">Card, or set up a monthly gift</div>
  <div class="comm"><b>0%% commission.</b> Every penny of your &pound;50 reaches the masjid.</div>
  <div class="gh">Other appeals</div>
  <div class="grp">
    <div class="gr"><div class="t"><b>Winter roof appeal</b><span>&pound;18,400 of &pound;25,000</span></div>
      <div class="v">73%%</div>%(chev)s</div>
    <div class="gr"><div class="t"><b>Madrasah bursary fund</b><span>&pound;4,100 of &pound;10,000</span></div>
      <div class="v">41%%</div>%(chev)s</div>
    <div class="gr"><div class="t"><b>Food bank</b><span>Ongoing</span></div>%(chev)s</div>
  </div>
</div>''' % dict(S, bell=ic("bell", pt(19), 1.7), chev=ic("chev", pt(15), 2, "chev"))
write('app-giving', css3, body3, 'g')
print('app-giving')

# ===========================================================================
# 4. THE PARENT PORTAL  -- content rule 8: every name is obviously fictional,
#    and the screen says so in its own words rather than only in a caption.
# ===========================================================================
WEEK = [("M","Present",1),("T","Present",1),("W","Absent",2),("T","Present",1),("F","",0)]
wk = ""
for d, _lab, st in WEEK:
    cls = {0:"", 1:" yes", 2:" no"}[st]
    mark = {0:"", 1:"&#10003;", 2:"&times;"}[st]
    wk += '<div class="wd%s"><span>%s</span><b>%s</b></div>' % (cls, d, mark)

css4 = '''
.kids{display:flex;gap:%(g8)spx;padding:0 %(gut)spx %(g14)spx}
.kid{display:flex;align-items:center;gap:%(g8)spx;border-radius:999px;padding:%(g6)spx %(g14)spx %(g6)spx %(g6)spx;
  background:rgba(255,255,255,.05);font-size:%(f15)spx;color:var(--ink-3)}
.kid.on{background:rgba(201,164,104,.12);color:var(--brass)}
.kav{width:%(kav)spx;height:%(kav)spx;border-radius:50%%;background:rgba(255,255,255,.08);
  display:flex;align-items:center;justify-content:center;font-size:%(f13)spx;color:var(--ink-2)}
.kid.on .kav{background:rgba(201,164,104,.22);color:var(--brass)}
.state{margin:0 %(gut)spx %(g14)spx;border-radius:%(r)spx;padding:%(g20)spx;text-align:center;
  background:rgba(201,164,104,.09)}
.tick{width:%(tk)spx;height:%(tk)spx;border-radius:50%%;background:var(--brass);color:#17150F;
  display:flex;align-items:center;justify-content:center;margin:0 auto %(g12)spx;
  font-size:%(f22)spx;font-weight:600}
.state b{display:block;font-family:var(--font-serif),Georgia,serif;font-size:%(f28)spx;
  color:var(--ink);font-weight:400;line-height:1.1}
.state span{display:block;font-size:%(f14)spx;color:var(--ink-3);margin-top:%(g6)spx}
.week{display:flex;gap:%(g8)spx;padding:0 %(gut)spx %(g14)spx}
.wd{flex:1;border-radius:%(cr)spx;background:rgba(255,255,255,.04);padding:%(g10)spx 0;text-align:center}
.wd span{display:block;font-size:%(f12)spx;color:var(--ink-4);letter-spacing:.1em}
.wd b{display:block;font-size:%(f17)spx;color:var(--ink-4);margin-top:%(g4)spx;min-height:%(f17)spx}
.wd.yes b{color:var(--brass)}
.wd.no{background:rgba(255,255,255,.02)}
.wd.no b{color:var(--ink-3)}
.fake{text-align:center;font-size:%(f13)spx;color:var(--ink-4);padding:0 %(gut)spx %(g14)spx;line-height:1.5}
''' % dict(S, kav=pt(28), tk=pt(44))

body4 = '''<div class="nav"><div><div class="nv">Madrasah</div>
  <div class="nsub">Parent access</div></div><div class="bell">%(bell)s</div></div>
<div class="body">
  <div class="kids"><span class="kid on"><span class="kav">P1</span>Pupil One</span>
    <span class="kid"><span class="kav">P2</span>Pupil Two</span></div>
  <div class="state"><div class="tick">&#10003;</div>
    <b>Marked present</b><span>6:04 pm, by the class teacher &middot; Class 4B</span></div>
  <div class="gh">This week</div>
  <div class="week">%(wk)s</div>
  <div class="grp">
    <div class="gr"><div class="t"><b>Wednesday was marked absent</b>
      <span>Tell the madrasah why &rsaquo;</span></div></div>
    <div class="gr"><div class="t"><b>Sabaq heard</b>
      <span>Monday, Tuesday and Thursday</span></div>
      <div class="v"><b>Juz&#702; 3 &middot; p. 12</b></div></div>
    <div class="gr"><div class="t"><b>Attendance this term</b></div>
      <div class="v"><b>94%%</b></div>%(chev)s</div>
  </div>
  <div class="gh">Fees</div>
  <div class="grp">
    <div class="gr"><div class="t"><b>Due 1 December</b>
      <span>One invoice for the family &middot; two children</span></div>
      <div class="v"><b>&pound;40</b></div></div>
    <div class="gr"><div class="t"><b>Pay now</b></div>%(chev)s</div>
  </div>
  <div class="fake">Example data. No real child&rsquo;s record appears here.</div>
  <div class="gh">From the madrasah</div>
  <div class="grp"><div class="gr"><div class="t"><b>Half term from Monday</b>
    <span>Classes resume the following week at the usual time.</span></div></div></div>
</div>''' % dict(S, wk=wk, bell=ic("bell", pt(19), 1.7), chev=ic("chev", pt(15), 2, "chev"))
write('app-parent', css4, body4, 'm')
print('app-parent')

# ===========================================================================
# 5. DU'AS  -- a pushed screen rather than a tab, which is what iOS does and
#    what the tab bar here allows: Home stays lit while a detail is on top.
# ===========================================================================
DUAS = [
 ("On waking","الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
  "Al&#7717;amdu li&rsquo;ll&#257;hi&rsquo;lladh&#299; a&#7717;y&#257;n&#257; ba&rsquo;da m&#257; am&#257;tan&#257; wa&#8209;ilayhi&rsquo;n&#8209;nush&#363;r",
  "&ldquo;All praise is for All&#257;h, who gave us life after He caused us to die, and to Him is the return.&rdquo;","Bukh&#257;r&#299; 6312"),
 ("Morning and evening","اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا",
  "All&#257;humma bika a&#7779;ba&#7717;n&#257; wa bika amsayn&#257;",
  "&ldquo;O All&#257;h, by You we enter the morning and by You we enter the evening.&rdquo;","Tirmidh&#299; 3391"),
 ("Leaving the house","بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ",
  "Bismi&rsquo;ll&#257;hi tawakkaltu &lsquo;ala&rsquo;ll&#257;h",
  "&ldquo;In the name of All&#257;h, I place my trust in All&#257;h.&rdquo;","Ab&#363; D&#257;w&#363;d 5095"),
 ("Entering the masjid","اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
  "All&#257;humma&rsquo;fta&#7717; l&#299; abw&#257;ba ra&#7717;matik",
  "&ldquo;O All&#257;h, open for me the doors of Your mercy.&rdquo;","Muslim 713"),
]
cards = ""
for tag, ar, tl, en, src in DUAS:
    cards += ('<div class="dua"><div class="dtag">%s</div><div class="dar">%s</div>'
              '<div class="dtl">%s</div><div class="den">%s</div>'
              '<div class="dft"><span>%s</span><span class="dacts">%s%s</span></div></div>'
              % (tag, ar, tl, en, src, ic("Give", pt(19), 1.7), ic("Notices", pt(19), 1.7)))

css5 = '''
.back{display:flex;align-items:center;gap:%(g6)spx;color:var(--brass);font-size:%(f17)spx}
.back svg{transform:rotate(180deg)}
.chips{display:flex;flex-wrap:nowrap;gap:%(g8)spx;padding:0 %(gut)spx %(g14)spx;overflow:hidden}
.chip{flex:none;border-radius:999px;padding:%(g8)spx %(g14)spx;font-size:%(f14)spx;
  background:rgba(255,255,255,.05);color:var(--ink-2);white-space:nowrap}
.chip.on{background:var(--brass);color:#17150F;font-weight:500}
.dua{background:var(--paper-2);border-radius:%(r)spx;margin:0 %(gut)spx %(g12)spx;padding:%(g16)spx %(g16)spx %(g12)spx}
.dtag{font-size:%(f12)spx;letter-spacing:.14em;text-transform:uppercase;color:var(--brass)}
.dar{font-family:'Amiri',serif;font-size:%(f30)spx;color:var(--ink);direction:rtl;
  text-align:right;line-height:1.85;margin-top:%(g8)spx}
.dtl{font-size:%(f14)spx;color:var(--brass);font-style:italic;margin-top:%(g10)spx;line-height:1.5}
.den{font-size:%(f16)spx;color:var(--ink-2);margin-top:%(g8)spx;line-height:1.55}
.dft{display:flex;align-items:center;justify-content:space-between;margin-top:%(g12)spx;
  padding-top:%(g10)spx;border-top:1px solid rgba(255,255,255,.07);
  font-size:%(f13)spx;color:var(--ink-4)}
.dacts{display:flex;gap:%(g14)spx;color:var(--ink-3)}
''' % dict(S)

body5 = '''<div class="nav"><div class="back">%(ch)s Home</div>
  <div class="bell">%(bell)s</div></div>
<div class="body">
  <div class="lt">Everyday <i>du&#703;&#257;s</i></div>
  <div class="ltsub">With the Arabic, how to say it, and where it comes from.</div>
  <div class="chips"><span class="chip on">Morning</span><span class="chip">Evening</span>
    <span class="chip">Leaving home</span><span class="chip">Travel</span><span class="chip">Eating</span></div>
  %(cards)s
</div>''' % dict(S, cards=cards, bell=ic("bell", pt(19), 1.7), ch=ic("chev", pt(17), 2.2))
write('app-duas', css5, body5, 'h')
print('app-duas')
