# Emits the five app-* preview sources. They share a shell (status bar, tab
# bar, wash) so a change to the chrome is one edit rather than five.
HEAD = '''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Albert+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="_c.css">
<style>
.scroll{flex:1;min-height:0;overflow:hidden;padding:0 30px;position:relative;z-index:2}
h1{font-family:var(--font-serif),Georgia,serif;font-weight:400;font-size:42px;
  color:var(--ink);line-height:1.06;letter-spacing:-.01em}
h1 i{font-style:italic;color:var(--brass)}
.eyebrow{font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:var(--brass);margin-bottom:12px}
.pc{background:var(--paper-2);border:1px solid var(--rule);border-radius:14px;
  padding:20px 22px;margin-top:18px}
.pc h2{font-family:var(--font-serif),Georgia,serif;font-weight:400;font-size:24px;color:var(--ink)}
.lbl{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--ink-3)}
%s
</style></head><body><div class="win ph"><div class="wash %s"></div>
<div class="status"><span>9:41</span><span class="ic">
  <i style="width:20px;height:13px"></i><i style="width:17px;height:13px"></i>
  <i style="width:27px;height:13px;border-radius:3px"></i></span></div>
'''
def tabs(active):
    items=[("Times","t"),("Notices","n"),("Give","g"),("Du&#703;&#257;s","d"),("Madrasah","m")]
    out='<div class="tabs">'
    for label,key in items:
        out+='<div class="tab%s"><span class="g"></span>%s</div>'%(" on" if key==active else "",label)
    return out+'</div>\n</div></body></html>'

def write(name, css, body, active, wash=""):
    open(name+'.src.html','w').write(HEAD%(css,wash)+body+tabs(active))
