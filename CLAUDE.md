# CLAUDE.md

Context for Claude Code working in this repository.

## What this is

The marketing site for **MasjidOne**, a platform that runs a UK mosque's
madrasah and its congregation on one system. A product of YSB Ventures Ltd,
Bolton.

This repo is **the website only**. The platform itself lives elsewhere and
has its own CLAUDE.md.

The site's job is to give a mosque committee somewhere to land after a
conversation, look at what they'd be buying, and request a demo. It is not
a self-serve signup funnel. Nobody buys this without a meeting.

## Stack

> **This changed.** The site was a single dependency-free `index.html`. It is
> now a Next.js app, converted deliberately so the shadcn/Framer Motion
> pricing block could be used as supplied. If you are working from the older
> "one file, no build step, no npm" brief, that brief is out of date.
>
> That block was **deleted on 27 November 2026** with the rest of the public
> pricing — see content rule 3. The conversion is not undone by that and
> should not be: Next, Tailwind and shadcn now carry the whole site. This
> paragraph is kept as the reason it happened, not as a thing to go and look
> at.

- **Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui.**
- `output: 'export'` — the build emits static files to `out/`, so the site
  is still just HTML, CSS and JS on a CDN. Keep it that way; nothing may
  depend on a Node server at request time.
- Deployed by GitHub Actions (`.github/workflows/deploy.yml`), because Pages
  cannot build a Next app from a branch. Pages source must be set to
  "GitHub Actions".
- `basePath` comes from `NEXT_PUBLIC_BASE_PATH`. Empty for a custom domain,
  `/MasjidOne` for a project page. Getting this wrong 404s every asset.

### Layout

| Path | What lives there |
| --- | --- |
| `app/globals.css` | shadcn tokens **and** the MasjidOne design system |
| `app/page.tsx` | section composition. **No `SiteHeader`**: the arrival section brings its own bar, so the home page has no sticky nav and no header CTA. The footer carries the navigation. |
| `components/ui/arrival-palace-scroll.tsx` | the opening: a scroll-scrubbed film with the type cut to it. Adopted as supplied and kept to its design; carries its own `--aps-*` tokens |
| `components/site-sections.tsx` | header, hero, join, modules, previews, trust, contact, footer |
| `components/site-behaviour.tsx` | client-side behaviour for those sections |
| `components/clients.tsx` | the named customers, with live captures of their surfaces, rendered from the gated list in `lib/clients.ts`. Content rules 5 and 6 both bend here and only here |
| `docs/invoice-reference.html` | the invoice: one A4 page, print to PDF. Design and template at once, and **blank on purpose** |
| `lib/security-policy.ts` | the Content Security Policy, derived from the constants above it |

`site-sections.tsx` was mechanically ported from the original HTML, so it is
plain markup driven by CSS classes rather than idiomatic React. Its behaviour
is attached imperatively in `site-behaviour.tsx`. If you refactor a section
into real components, move its behaviour with it.

### Browser hardening — three rules, because each one fails silently

There is a Content Security Policy, as a `<meta>` tag in `app/layout.tsx`,
because GitHub Pages cannot set response headers. `README.md` explains what it
does and — at least as plainly — what it cannot. Three things follow for
anybody changing this repository, and all three break quietly rather than
loudly, which is why they are rules rather than notes.

1. **A new external origin must be added to `lib/security-policy.ts`, or the
   browser will refuse it.** Not an error you will see in a build: a blocked
   `fetch`, font or frame fails at runtime, in a console nobody has open. The
   policy is *derived* — `MASJID_SCREENS` feeds `frame-src`,
   `NEXT_PUBLIC_FORM_ENDPOINT` feeds `connect-src` and `form-action` — so adding
   an origin to the constant is usually all that is needed. Adding a hardcoded
   URL anywhere else is the thing that breaks.

   **THERE ARE NO THIRD-PARTY MEDIA ORIGINS LEFT, as of 1 January 2027.**
   `MEDIA_CDN` (`https://cdn.21st.dev`) is gone from the file entirely. It fed
   `media-src` and `img-src` for the arrival section's film and poster; it had
   already left `connect-src` on 21 December when the ambience came home to
   `public/audio/`. The film and poster are now in `public/media/` as well, so
   the site loads from nowhere but itself and Google Fonts — where it was until
   December. Do not add a media origin back to serve an asset; the reason is
   not purity, it is that the origin was holding the one asset the whole
   opening depends on, on infrastructure with no contract and nothing in CI
   that would notice a purge.

   `connect-src` is still the directive `/admin/` exercises, so a change to it
   is checked by attempting a sign-in with the console open, not by a build.

2. **`form-action` lists `mailto:` and the Worker origin on purpose. Do not
   "tidy" it to `'self'`.** The scripted path hands the enquiry to the mail
   client when `FORM_ENDPOINT` is unset, and posts to the Worker when it is
   set; narrowing this breaks both, invisibly to anyone testing with
   JavaScript on.

   **WHAT THIS RULE USED TO CLAIM WAS FALSE, and was corrected on 1 January
   2027.** It said both forms carry a real `action` and `method="POST"` "so
   they work with JavaScript disabled". They do not. Chrome removed support for
   submitting a form to a `mailto:` action, and the browsers that still do it
   handle the body inconsistently. Verified in a browser with scripting off:
   the button appeared to work, the mail client got a subject and nothing else,
   and every answer the visitor had typed was dropped without a word. A
   committee would have had no way to know the enquiry never left — which is
   the worst available outcome and was being recorded here as a feature.

   **Both forms now carry a `<noscript>`** saying plainly that the form needs
   JavaScript, with the address and what to put in it (`.cform__noscript` in
   `app/globals.css`, styled like an error because from the visitor's side that
   is what it is). The `action` stays for the scripted path. **Do not "restore"
   the no-JS submit**: there is nothing to restore. If a genuine no-JS path is
   ever wanted it needs a server that accepts a normal POST, which
   `output: 'export'` rules out on its own.
3. **Serialise `application/ld+json` with `jsonLd()` from `lib/utils.ts`, never
   `JSON.stringify`.** `stringify` escapes quotes and backslashes and leaves
   `<` and `/` alone, so a value containing `</script>` closes the element and
   the rest parses as markup. Harmless while those blocks are built from our own
   constants; a hole the day one carries a masjid's name.

**Verify a policy change in a browser, not in a build.** A CSP that is too
strict throws nothing at `npm run build`. The check is loading every route with
the console open, including a sign-in attempt at `/admin/` — that page makes no
network call until you try one, so `connect-src` is otherwise never exercised.

## Design system

Do not introduce new colours, fonts or spacing scales. Use what's defined.

> **WHOSE DESIGN IS THIS?** Ask it before styling anything, because the answer
> is not always MasjidOne's.
>
> The palette below — near-black, ivory, gold, Instrument Serif, and the bottle
> green and paper it replaced in December 2026 — is **MasjidOne's own**, and
> belongs on MasjidOne's own surfaces: this marketing site, the demonstration
> under `/demo/`, and the live support console at `/admin/`. All three were
> rethemed together, which is why the demo's sign-in is now near-black too.
>
> **A masjid's surfaces carry the masjid's design, not ours.**
> *(Read that carefully: it means their surfaces should look like THEM rather
> than like MasjidOne. **We** do the designing — see "designed for that masjid"
> below. On 24 December 2026 this line was misread as meaning the masjid
> supplies the design, and copy saying "their app, their design" nearly
> shipped. It undersells the work and it is wrong.)* The founding
> masjid's portal is plum (`#3C0B2A`) and gold (`#C6A24C`) set in Fraunces, and that is correct
> and must stay that way. The product is *powered by* MasjidOne; it does not
> *look like* MasjidOne. Every masjid is meant to be its own in colour and
> type, which is why `components/ui/powered-by.tsx` is a small footer credit
> rather than a header lock-up — the masjid's name carries the top of their
> screens, our credit carries the bottom.
>
> So never "make a masjid's portal consistent with the site". They are
> deliberately inconsistent, and the inconsistency is the feature. The link out
> of the support console opens their own domain, which is why their design
> survives it: CSS does not cross an origin.
>
> **Every masjid is designed, not themed.** The first masjid's website, app and
> admin portals were designed for that masjid. The next one's will be designed
> for them. They are not one product with the variables swapped, and nothing here
> should be built as though they were — a committee can already buy a skinnable
> template elsewhere, and that is precisely the thing they are not buying here.
>
> What the masajid have in common is **MasjidOne underneath**: the same
> functions, the same database, the same rules about who may open a child's
> record. Not a stylesheet.
>
> **CONFIRMED AS THE MODEL, 6 October 2026, by the founder, when the opposite
> was put to him.** The argument against was commercial: a designed website,
> app and set of screens per masjid is a fortnight of work that a £119–£269
> monthly plan recovers slowly, and it caps how many masajid one person can
> onboard. The answer was that a mosque should feel like its own, not like
> every other mosque that bought the same template — which is the thing being
> sold, and the thing a template cannot be made to do afterwards. So this is
> settled, and it is not to be reopened as a cost-saving idea: anyone reading
> this later and thinking "we could template it" is re-proposing the model that
> was examined and rejected with its price known.
>
> **What it does NOT mean.** Only the surfaces are designed — the website, the
> app's skin, the screens. The system underneath is identical for every masjid
> and must stay identical: same functions, same tables, same tenancy rules.
> "Designed per masjid" is never a reason to fork behaviour, add a per-masjid
> code path, or let one masjid's logic drift from another's. It is a reason to
> draw them differently, nothing more.
>
> **Deliberately not settled on the same day: what it costs.** The setup fee is
> £499 and the plans are banded by madrasah size, and neither figure was
> revisited when this was confirmed — the founder's decision was to leave prices
> alone for now, not that the arithmetic had been answered. Two things are
> therefore open rather than resolved, and should be worked before anyone is
> quoted for bespoke onboarding: whether £499 covers a fortnight of design, and
> whether "waived on twelve months prepaid" still makes sense if that figure
> rises — waiving a large setup fee for prepayment is the discount on the
> monthly that content rule 3 forbids, wearing a different hat. Do not change a
> price to fix this without the founder saying so.
>
> This was got wrong once, on 2 October 2026. `masjids.theme` was populated
> with the founding masjid's palette, `masjid_theme(slug)` was added to read it, and the
> demo gained a palette picker so a visitor could flick between three skins.
> All of it argued for the templated model. It was reverted the same day —
> `theme` is `{}`, the function has EXECUTE revoked from every role and is
> commented DEAD pending a `DROP FUNCTION`, and the picker is a sentence again.
> If you find yourself designing a theming system, you have taken the wrong
> turning that this paragraph exists to mark.

- **THE PALETTE AND THE TYPE CHANGED ON 21 DECEMBER 2026.** The site was a
  bottle green prayer-time board in `Newsreader` and `Archivo` on paper. It is
  now the arrival section's own language, carried across every page: a
  near-black ground, ivory type and a single gold accent, set in
  `Instrument Serif` and `Albert Sans`. Anything below describing green, paper
  or brass is describing what was here before December; this bullet is the
  record of why, so nobody "restores" a palette that was deliberately replaced.
  The prayer-board derivation is gone with it — the hairlines and the
  begins/jamāʿah two-column rhythm remain in the markup because they are good,
  not because a board is still being quoted.
- **Typography:** `Instrument Serif` for headings, pull quotes and the
  statement, in its italic cut for a headline and upright for a statement;
  `Albert Sans` for everything else, including the tracked uppercase labels.
  Both load via the one `<link>` in `app/layout.tsx`, alongside the two faces
  the previous system used — `Newsreader` and `Archivo` are still fetched and
  still referenced by the fallback chains, so do not remove them from that
  stylesheet without grepping first. Numbers in timetables use
  `font-variant-numeric: tabular-nums`.
  **The CSS variables were renamed**: `--font-archivo` → `--font-sans`,
  `--font-newsreader` → `--font-serif`, in `app/globals.css` and
  `tailwind.config.ts`. The names are families-agnostic now, so the next change
  of face is a value, not a rename.
- **Colour** is still defined entirely through CSS custom properties, and that
  is what made the change a one-file job: roughly 800 `var()` references across
  the site picked it up at once. The ground is `--paper` (`#141312`), the
  raised surface `--paper-2` (`#1D1C1A`), the type `--ink` (`#F3EBE0`) and
  `--ink-2` (`#9C958A`), the accent `--brass` (`#C9A468`). `--board` is no
  longer green: it is the raised near-black, because a green panel would be the
  only green left on the site.
  **Measured, not assumed:** ink 15.9:1, soft ink 6.4:1 and the gold 8.1:1, all
  on `--paper`; every text node on twelve routes was checked against its own
  computed background and clears AA. The old brass had to be darkened twice to
  clear 4.5:1 on a light ground — that pressure is gone now the ground is dark.
- **Two token systems, kept in agreement.** `app/globals.css` defines the raw
  MasjidOne tokens *and* the shadcn HSL tokens (`--background`, `--primary`,
  …) carrying the same palette. Change one, change the other, or the shadcn
  components drift from the rest of the page.
- **THERE IS NO LIGHT THEME, AND THE TOGGLE IS GONE.** All three theme blocks
  carry the same values, so the control had nothing to switch between and was
  removed from `SiteHeader`. The blocks are kept rather than collapsed, and the
  sync rule still stands: any new token goes in all of `:root`, the
  `@media (prefers-color-scheme: dark)` block, and
  `:root[data-theme="dark"], .dark`. A light variant means writing it into all
  three and restoring the button — the machinery in
  `components/site-behaviour.tsx` is still there and simply finds no `#theme`.
- Never hardcode a hex value in a rule or an SVG. Use `var(--token)`.
  Two unavoidable exceptions: `<meta name="theme-color">` (now `#141312`) and
  the favicon and app-icon files in `public/`, none of which can read a CSS
  variable. The in-page mark is inlined as `components/ui/brand-mark.tsx` and
  draws in `currentColor` precisely so it is not a third exception.
  **THOSE EXCEPTIONS ARE EXACTLY WHAT THE DECEMBER RETHEME MISSED, and it went
  unnoticed for a day.** Changing `:root` carried roughly 800 `var()`
  references at once, which is why the retheme felt like a one-file job — and
  every asset that *cannot* read a variable was left on the old palette.
  Found 22 December: `favicon-32.svg`, `icon-180-apple-touch.svg` and
  `icon-512.svg` still had the bottle-green `#0C2A21` ground and the old
  `#C0A46A` brass, and `social-card.png` — the Open Graph image behind every
  link preview of this site — was **90.6% `#0C2A21`**. All of them are
  regenerated now. **After any palette change, re-render `public/`**: the
  compiler cannot see a PNG and neither can `var()`.
  **`components/ui/arrival-palace-scroll.tsx` is the one file that does not
  follow this**, and deliberately: it was adopted as supplied, carries its own
  `--aps-*` tokens, and the site palette above was derived *from* it. Keep its
  tokens in step with the ones here rather than rewriting it.
- **Centred, generous whitespace, hairline rules.** This reverses what stood
  here before. The old system was left-aligned and said plainly that there was
  no centred exception left; the arrival section is centred on a single axis,
  the sections below it follow, and that is now the house style rather than a
  deviation from it.


### The logo

**THE MARK WAS REDRAWN ON 22 DECEMBER 2026 from the logo the founder
supplied**, and it is a different mark from the one it replaced rather than a
variant of it: airier and wider, hairline, the lamp hung from above instead of
sitting on the dome, the dome on its own base block, and no rule running under
the whole thing. `components/ui/brand-mark.tsx` carries it.

**It is measured geometry, not a trace.** Every shape is an arc, a line or a
circle, taken off the artwork by scanning it; the file stays under a kilobyte
and is crisp at any size. Tracing the supplied PNG instead came to 9 kB of
path data for the mark alone, following the antialiasing rather than the
design. Fit against the artwork is 0.74 IoU, the rest being fringe on a
two-unit stroke — the overlay shows no visible departure.

**The viewBox aspect is 1.68 where the old one was 1.67**, which is the only
reason this was a drop-in: all eight call sites size the mark by height or
width and not one of them needed touching.

**WEIGHT IS A PROP, AND THAT IS THE WHOLE SMALL-SIZE STORY.** The artwork is
drawn at 2 units on a 183-unit width — 1.1% — which is right for a lock-up a
few hundred pixels wide and lands on a third of a device pixel at the 30px the
nav renders it at. Measured at real size, the ladder is:

| where | width | weight |
| --- | --- | --- |
| the stacked lock-up | a few hundred px | 2 — the artwork's hairline |
| inline beside the wordmark (the default) | ~30px | 5 |
| `favicon-32.svg` | 32px | 6 |
| `icon-180-apple-touch.svg` | 180px | 3.5 |
| `icon-512.svg` | 512px | 2.5 |

The default of 5 is 2.7%, within a whisker of the 2.5% the old mark used, so
the existing call sites read as they did. A simplified small-size mark was
drawn and tested and turned out not to be needed: the full mark at weight 6
still reads at 32px.

**The stacked lock-up** — mark between two rules, wordmark, gold rule,
`MADRASAH · CONGREGATION` — is `components/ui/brand-lockup.tsx`, and it closed
the page from 22 December in place of the oversized ghosted wordmark the
supplied footer used. Its proportions are the artwork's own, expressed against
the wordmark's width so the whole thing scales from one `font-size`.
**Its children are divs and spans, never `<p>`**, because `.ftr p{margin:0}`
outranks every class in it and silently flattened the spacing first time
round — the strapline sat on the rule. That was found by measuring the
rendered boxes; it is invisible in the source.

**THE WORDMARK IS STILL THE SITE'S OWN SERIF, NOT THE LOGO'S.** See the open
item below before changing it.

## What MasjidOne delivers — FIVE products, and this list is canonical

**Read this before writing any copy, leaflet, email or deck. Do not reconstruct
it from memory.** It has been got wrong twice: a capability PDF went out on
4 October 2026 omitting the website, and the corrected version still omitted the
in-mosque screens. Both are things the site has always sold. The failure was
deriving the list from recollection instead of from here.

A masjid on **Masjid Complete** receives five finished things:

| # | Product | Lives at | What it is |
| --- | --- | --- | --- |
| 1 | **A new website** | `/mosque-website/` | Built and maintained for them, with the timetable and notices updating themselves |
| 2 | **A congregation app** | `/mosque-app/` | Per-person jamāʿah reminders, giving, hall and nikah bookings |
| 3 | **In-mosque screens** | `/mosque-prayer-times-screens/` | Unlimited screens on ordinary televisions, off the same timetable |
| 4 | **The madrasah portal** | `/madrasah-software/` | Office and teachers: registers, fees, Hifz progress, staff and DBS dates |
| 5 | **The parent portal** | inside the congregation app | A parent sees their own children only — marks, fees, progress |

**Madrasah** (the cheaper plan) is products 4 and 5 only.

Donations with Gift Aid at 0% commission is a **feature** reached through the
website and the app, not a sixth product — which is why `/mosque-donations/`
exists as a page but does not appear above.

**The screens are live and carry no tag.** What they display is built and
running. The one thing tagged "In development" is the screen *heartbeat* — the
"Are the screens alive?" monitoring panel in the demo, which answers whether a
television is switched on and talking to us. Selling the screens is correct;
claiming you can monitor them is not. See content rule 1.

## Content rules — these matter more than the code

These are commercial claims. Getting one wrong loses a sale and a referral.

1. **Never claim a feature that isn't built, and never deny one that is.**
   Both halves have been broken here. Check the database — and check the
   *right thing* in it.

   **ZERO ROWS IS NOT "NOT BUILT". It means nobody has used it yet.** This
   caused a real error on 1 October 2026: parent access and Hifz/sabaq were
   tagged "In development" across eleven places on the site because their
   tables were empty, while both were in fact complete and callable. Months of
   telling committees a shipped feature was coming. Before tagging anything,
   ask whether the *functions* exist and enforce, not whether rows do.

   **Do not measure parent access by `user_roles`.** It does not live there.
   `is_parent()` reads `madrasah_parent_logins`, and `create_parent_login`
   writes that row — so a parent with zero `user_roles` entries is still a
   parent. This file previously said the opposite and it was wrong.

   **Built and verified against the live database on 1 October 2026:**
   the madrasah portal — 553 pupils, 49 classes, 41 staff, 331 households, 423
   guardians, 43 accounts; registers and fees; *parent access* (16 functions,
   `record_parent_absence` and `create_parent_login` among them, all
   enforcing); *Hifz and sabaq progress* (`madrasah_progress` plus six
   functions including `progress_save`, with `shared` and a private note).

   **One thing carries the tag: the screen heartbeat** (`DEMO_SCREENS` and the
   "Are the screens alive?" panel in the Timetable view, added 1 October 2026).
   It is correctly tagged and must stay tagged. There is no screens table in
   the platform and no function anywhere takes a screen id — checked against
   the live database, not inferred from a comment. Do not promote it because
   the fixture looks convincing; the test is whether the functions exist and
   enforce. Nothing else carries the tag.

   **What the heartbeat is, so it is not widened by mistake:** monitoring, not
   content. Every screen shows the same output and that does not change. The
   panel says only whether a television is switched on and talking to us. A
   screens *registry* (a token per screen, a last-seen timestamp) is what it
   would need; per-screen *content* is a different and much larger thing that
   nobody has asked for and that the "one timetable, not a wall of screens"
   pitch deliberately argues against.

   **USAGE FACTS, which are not capability facts, and which split in two.
   Re-checked against the live platform and OneSignal on 2 October 2026.**

   *The congregation side is in daily use, and this file used to deny it.* The
   app has sent **291 push notifications between 12 August and 2 October 2026**
   — about 5.8 a day, fired automatically off the prayer timetable, the most
   recent at 05:46 on the morning this was written ("Fajr jamāʿah is starting
   now at the masjid"). None failed. The timetable itself is published, 365
   days of it. So for prayer times and the app, *"running"*, *"every day"* and
   *"in daily use in a masjid"* are now **defensible and were being needlessly
   withheld**.

   *But say nothing about reach.* Those 291 pushes reach **6 devices**. Six.
   The demo's `DEMO_APP_REACH` fixture says 1,180 phones and is invented sample
   data; it must never appear in a sentence about the live masjid. "It runs every day"
   is true. "A congregation uses it" is not.

   *The madrasah side is still unused.* No register submitted, no attendance
   mark, no fee charged or paid, no progress entry. One parent login exists,
   created 29 September — ask whether that is a real family or a test before
   claiming anything from it. The notice board has one notice written and
   **none published**. So for the madrasah, *"built"*, *"in a masjid"* and
   *"it works"* remain the limit; *"running"* and *"in daily use"* do not apply
   and must not be borrowed from the congregation half.

   The lesson this file keeps relearning: a usage claim goes stale in both
   directions. It was wrong to claim use that had not happened, and it was
   wrong to keep denying use that had started. Check, with a date.
2. **Never claim "no competitor does the whole mosque."** It is false —
   several platforms do the congregation side. The true, defensible claim is
   narrower: *nobody joins the madrasah to the congregation.* Keep the copy
   on that line.
3. **NO PRICE APPEARS ANYWHERE ON THE PUBLIC SITE. Changed 27 November 2026.**
   The bands below are still the price list — they are what a masjid is quoted,
   what the agreement carries and what Stripe charges. They are simply no longer
   printed on a page. Everything that used to show one is gone: the pricing
   section and its two components, the band table, the per-module "What it
   costs" blocks, the setup fee in the Setup section and in the Terms, the
   standalone Safe figure on the Martyn's Law page, the "Pricing" item in the
   header and footer navigation, the "Published prices" line in the footer and
   in the Open Graph description, and the `offers` block in the structured data.

   **If you are about to put a figure on a public page, stop.** That is a
   commercial decision for the founder, not a copy change. If he makes it, the
   page and `components/structured-data.tsx` change in the SAME commit — a page
   with no figure and an `AggregateOffer` in its JSON-LD publishes a price to
   Google that no visitor can check, which is worse than either alone.

   **`lib/site.ts` no longer re-exports the prices, deliberately**, so a page
   importing from the site's own config module cannot reach a figure by
   accident. They live in `lib/pricing-bands.ts`, which re-exports the edge
   function's list. Exactly one file this side reads them: `lib/billing.ts`, for
   the `/admin/` billing panel. **After any pricing change, grep for `£`** — the
   compiler cannot catch a figure typed into prose, and that is how one reached
   a meta description (`app/madrasah-software/page.tsx`, "From £49 a month") and
   survived until this change found it.

   **The repository is public, so the figures below are still discoverable** by
   anyone who reads this file, `README.md` or
   `supabase/functions/masjidone-billing/pricing-bands.ts`. Taking prices off
   the rendered site is not the same as making them private, and the billing
   function cannot do its job without them. If that matters commercially, it is
   a separate decision and a larger one.

   **Why banded at all**, since it will still be questioned.
   Changed 4 October 2026 from a single flat rate. The reason, because it will
   be questioned: every credible competitor prices by student count, and a flat
   rate across a market with a tenfold spread in institution size is wrong at
   both ends at once — it overcharged the small maktab, which is the segment
   with the most prospects, and undercharged the large madrasah. **The entry
   price went down, not up.** An earlier reading had this backwards and was
   built on comparing per-pupil cost to school management systems, which is the
   wrong benchmark for a volunteer-run, donation-funded madrasah. See
   `founder/price-pressure-test-2026-10-02.md`.

   | Pupils | Madrasah | Masjid Complete |
   | --- | --- | --- |
   | up to 100 | £49 | £119 |
   | 101–250 | £79 | £169 |
   | 251–500 | £119 | £219 |
   | over 500 | £159 | £269 |

   Setup £499 once (waived on twelve months prepaid). 0% commission on
   donations. Do not invent further tiers or discounts.
   **The figures live in `PRICING_BANDS` in `lib/pricing-bands.ts`**, which
   re-exports the edge function's own list so Stripe, the support console and
   any quote use the same numbers. There is deliberately no `PRICING.madrasah`
   scalar: a single number is the thing that is no longer true, and one left
   lying about would let something print it as though it were the price.
   **A band is not per-pupil pricing, and the copy must keep that line.**
   Per-pupil means the bill moves whenever a child joins; a band is one figure
   for a size range that changes only at renewal, and only on crossing a
   threshold. "No per-pupil charge" is still true and still worth saying.
   What is no longer true, and was deleted on 4 October, is any promise that
   growth is never a billing event. It is, at renewal. Do not reinstate it.
   **Never discount the monthly — waive the setup fee instead.** The invariant
   is arithmetic: for a plan whose `period` is `month`, `yearlyPrice` must be
   exactly `price × 12` for that masjid's own band. Anything less is a discount
   on the monthly and is wrong. Only the setup fee genuinely falls, £499 → £0.
   In the yearly view each card also prints its monthly rate underneath, so a
   twelve-month total cannot be misread as a price rise. Keep that line.
   **Google must not read a price either.** `components/structured-data.tsx`
   used to publish two `AggregateOffer`s and a setup-fee `Offer` derived from
   the bands; it now publishes **no `offers` block at all**, and the comment
   where they were says why. The `SoftwareApplication` entity and its
   `featureList` stay: what the product does is still worth stating. Do not add
   an offer back on its own.
   **The `pricing-strategy` skill does not override any of this.** It is an
   internal thinking aid and writes to `founder/`, which is gitignored
   because **this repository is public** — margins, break-even counts and a
   tier you privately call a decoy must never be pushed to it.
   Nothing it proposes — new tiers, a free plan, a decoy, an annual discount
   — reaches `lib/pricing-bands.ts`, a quote or any public copy unless the
   founder has separately decided to change the price and said so. (The cards it
   used to be able to reach, `components/masjidone-pricing.tsx` and
   `components/ui/pricing.tsx`, no longer exist.) Treat its output as an argument to weigh, not a source of truth.
   It also assumes a self-serve dollar SaaS funnel, which this product is not.
4. **Do not name competitors on the public site.** The comparison happens in
   the room, not on the page. Naming them in `founder/` analysis is fine —
   the rule is about the page, not about what you are allowed to know.
5. **We do not name the masajid we work with.** Changed 4 October 2026 at the
   founder's instruction, and it replaces a rule that said the opposite.
   A customer's records are their own business, and a committee weighing up who
   to trust with five hundred children's details should not first be shown
   another masjid's name used as advertising. The furthest any public copy goes
   is **"a mosque in Bolton"**.

   **ONE MASJID IS NAMED, IN EXACTLY TWO PLACES. Changed 24 December 2026 at
   the founder's instruction, with Taiyabah Masjid's written permission held**,
   which covers the name, the mark and the captures. The two places are the FAQ
   answer to "Is the madrasah portal built, or is it still coming?" in
   `components/ui/faq-section.tsx`, which now says **"at Taiyabah Masjid in
   Bolton"**, and **`components/clients.tsx`**, the section on the home
   page. Everywhere else still says "a mosque in Bolton", and that is the whole
   of the exception rather than the start of a migration.

   **A SECOND MASJID IS NAMED FROM 1 JANUARY 2027, on the founder's
   instruction, and the "not a migration" line above no longer holds.**
   Masjid-e-Salaam, Bolton, appears in `components/clients.tsx` alongside
   Taiyabah. The instruction was given after the position below was put to him
   twice with the evidence, so this is a decision taken with its costs known,
   not an oversight to be reverted.

   **What that masjid does NOT yet have, and why the copy is careful.** On the
   day it went up, `masjidesalaam.com` still served the masjid's previous
   Joomla site, the new build carried `X-Robots-Tag: noindex, nofollow` on
   every path, and both app store addresses were empty strings in their own
   config — so their own site said "coming soon". **Its row therefore carries
   no links and its note does not say "live".** The captures are of the
   finished build, taken from source, and the note says so in those words.
   When the domain cuts over and the store addresses are set, add the links
   and change that one sentence. Do not let the wording drift to "live"
   before then: it would be checkable as false in a single click, which is
   worse than saying nothing.

   **THE SECTION IS NOW A LIST, AND THE GATE MOVED INTO IT (1 January 2027).**
   `components/clients.tsx` renders from `CLIENTS` in `lib/clients.ts`, so a
   second masjid is a row rather than a second component. **That is a change
   of plumbing, not of policy.** A row carries `live`, and the three
   conditions for setting it are at the top of that file: written permission
   held; something a committee can actually go and check; and captures
   carrying no child's record. The second condition is the one that does the
   work, and it is rule 6's own reasoning — a logo with nothing verifiable
   beneath it is what that rule still forbids, so a masjid whose site is not
   yet on their domain and whose app is in neither store has nothing for the
   mark to stand on.

   **A masjid that has not agreed to be named is not named in the list
   either**, and neither is anything about their agreement with us. That file
   is committed and this repository is public, so this rule reaches it:
   it covers code comments and committed documentation, not only rendered
   copy. An attempt to record a second masjid's name and the state of its
   invoice in `lib/clients.ts` was caught and stripped on 1 January 2027 —
   the same mistake as the committed invoice under "Things not to do",
   wearing the clothes of a code comment.

   **A THIRD PLACE NAMES TAIYABAH FROM 1 JANUARY 2027: the founder's note in
   the contact panel**, on both the home page and `/request-a-demo/`. It is
   the founder naming his own masjid in his own words — "MasjidOne started as
   a personal project for my own masjid, Taiyabah" — which is a different act
   from using a customer's name as advertising, and it is the sentence that
   makes the whole note credible. It is not licence to name a customer
   anywhere else.

   **THE SITE NO LONGER SAYS WHICH TOWN WE ARE IN (1 January 2027, founder's
   instruction).** Everywhere the site described *itself* as Bolton now says
   Greater Manchester: the arrival section's place line and "Built in" fact,
   "MasjidOne is made in...", the contact panel's "and we will come to you",
   and `components/structured-data.tsx`, where `addressLocality: "Bolton"`
   became `addressRegion: "Greater Manchester"`. **That last one has a cost
   worth knowing before anybody reverses it:** it is the field Google uses to
   place a local business, so "mosque software Bolton" loses its strongest
   structured signal. One line to change back.
   What did *not* change is the masajid's own town, in `lib/clients.ts` and
   the FAQ — that is theirs, not ours, and their captures and their live
   sites say Bolton anyway. Rule 5's fallback phrase for an unnamed customer
   is still "a mosque in Bolton".

   **Why one and not all ten.** A customer's name repeated down a page is
   advertising with their name, which is the thing this rule objects to. One
   mention, in the answer where a committee is actually testing whether the
   thing is real, does the work that ten would only dilute.

   **What made it worth doing was not the name.** Their site went live on
   their own domain between 22 and 24 December 2026 — `taiyabahmasjid.com` now
   serves the MasjidOne-built site rather than the WordPress one that stood
   there, the staging build at `taiyabahwebsite.ysbdesigns.uk` is retired, and
   the footer carries the `powered-by` credit back to us. So there is now a
   real mosque's website a committee can open on their own phone, which is
   evidence a template competitor cannot fake. The name is only what lets
   somebody go and look.

   **The cutover silently broke `/admin/`, and that is the lesson to keep.**
   `MASJID_PORTALS` and `MASJID_SCREENS` in `lib/platform.ts` still pointed at
   the staging host, which now 404s — so the support console's "what the
   building is displaying" preview framed a dead page and the staff door was a
   dead link. Both are repointed at `https://www.taiyabahmasjid.com`. Nothing
   failed a build, because a hostname that resolves to a 404 is not a type
   error. **A masjid changing domain is a code change in this repository**, and
   `MASJID_SCREENS` feeds `frame-src`, so it is also a CSP change: verified in
   a browser across twelve routes, zero violations, and their site sends no
   `X-Frame-Options`, so the preview does frame.

   **Those two constants were also publishing the masjid's name on every page
   all along**, in the CSP `<meta>` tag — including the 404 — because a
   hostname carried it. The commit that introduced them is titled "Stop naming
   the masjid, everywhere a stranger can read it". Moot now that the name is
   permitted, but the shape of the mistake is not: this rule covers hostnames,
   not just prose.

   **What it does NOT license.** No customer name in
   `components/structured-data.tsx` — a customer does not belong in our
   JSON-LD. **Nor in a committed invoice, quote or agreement** — see "Never
   commit a filled invoice" under Things not to do, where this rule was
   breached once and the reasoning is set out. No logos, no testimonials, no counts; content rule 6 is untouched.
   And naming them does not move any usage claim: as of 24 December the
   madrasah side still has no register submitted and no fee charged, so
   "built, and in a masjid" remains the limit there. Naming a masjid makes an
   overstated claim easier to check, not harder.
   This is a position, not a limitation — say so when asked, because it lands
   correctly with the people you are selling to. If a prospect wants a
   reference, seek that masjid's permission and introduce them directly.
   **Written permission is still required**, as part of the founding-customer
   agreement, and it still matters: it is what makes the walkthrough video
   usable at all. Permission to use a name is not an obligation to use it.
   The site no longer shows any customer's captures — the hero and the previews
   use MasjidOne interface previews and the note under the hero says so. Their
   captures stay in `assets/devices-src/` and are the only real-world evidence
   held, so if they ever go back on the page that note changes with them.
   **Never publish a screen containing a real child's record or a real
   family's fee history** — see `public/devices/README.md`.
   Naming a customer in `founder/` analysis is fine; that folder is gitignored.
   The rule is about anything a prospect, a crawler or a passer-by can read,
   and **this repository is public**, so it covers code comments and committed
   documentation too, not just rendered copy.
6. **No social proof, with one logo excepted.** No customer counts,
   testimonials or "popular" badges.

   **The exception, 24 December 2026, founder's instruction:** Taiyabah
   Masjid's mark appears in `components/clients.tsx`, with their
   written permission. It is a logo on a marketing site, which this rule
   otherwise bars outright, and it is allowed because of what sits under it:
   three **live captures** of their hall screen, their website and their app,
   each of which a committee can go and check — the app is on both stores. The
   proof is the working software, not the mark. A logo with nothing verifiable
   beneath it is exactly what this rule still forbids, so do not read this as
   permission for a logo wall or a count.

   **A second masjid was added on 1 January 2027 at the founder's
   instruction**, which this paragraph used to rule out in those words. The
   reasoning above is unchanged and is what keeps the section honest: the
   proof is the working software, so that masjid's row shows real captures of
   its real build and claims nothing a visitor could check and find false.
   Two is not a logo wall. A third, a count, or a testimonial is still the
   thing this rule forbids, and a row whose captures are mockups rather than
   the built software would breach content rule 8 as well as this one. The one judgement of our own that was
   allowed was the pricing block's "Recommended" badge, and it went with the
   block on 27 November 2026. Nothing on the site now ranks a plan, because
   there are no plans on the site to rank.
7. **Compliance is stated as a commitment, not a fact — UNTIL IT IS A FACT,
   AND TWO OF IT NOW ARE. Changed 1 January 2027.** The rule was right and is
   kept, but it was being applied to things that had already been done.

   **Present tense, because they are true and checkable:** YSB Ventures Ltd is
   **registered with the ICO**, and the person who builds and runs MasjidOne
   holds a **current DBS check**. Both are now said plainly in the *Your data*
   tiles, on `/madrasah-software/`, and nowhere else yet.

   **Still future tense, and must stay there:** the **DPA** and the
   **retention policy**. Those are signed per masjid, before that masjid is
   invoiced, so to any given committee they are still a promise. They used to
   share one sentence with ICO registration; they are now separate tiles, and
   **do not re-merge them** — riding along in that sentence is exactly what
   made a finished thing read as a promise for months.

   **Why the DBS line is on the site at all.** The site sells DBS *tracking* as
   a feature in 23 places, every one of them about the masjid's staff and not
   one about us. A one-person company holding attendance records for several
   hundred children, silent about its own check, is the gap a safeguarding lead
   notices first. The copy deliberately does not state the **level** —
   `DBS_LEVEL` in `lib/site.ts` is empty — because Basic, Standard and Enhanced
   are different things, only Enhanced with the children's barred list is what a
   madrasah means, and the level is the part most often misremembered. Fill the
   constant from the certificate, not from memory.

   **No ICO or DBS logo, and this was asked for and argued against.** The ICO
   does not licence its mark to registrants as a trust badge and the DBS logo is
   Crown copyright for the same reason — a regulator's logo on a vendor's footer
   misrepresents endorsement. The stronger move is what is there instead: plain
   text saying the register is public, so a committee checks it rather than
   trusting a graphic. It also keeps content rule 6, which bars badges.
8. The inline SVGs are **interface previews**, not screenshots. Captions must
   say so until real screenshots replace them. Any example student data must
   be obviously fictional.
9. British English throughout. Arabic terms carry diacritics as already used:
   jamāʿah, Jumuʿah, janāzah, Hifz, sadaqah, madrasah, masjid.

## Accessibility and quality bar

- Every meaningful SVG needs `role="img"` and an `aria-label`. Decorative
  icons (including lucide icons) take `aria-hidden="true"` instead.
- Heading order stays semantic — don't skip levels for styling.
- Keep the `:focus-visible` outlines and the `prefers-reduced-motion` guards.
- Must work at 360px wide. Wide content scrolls inside its own
  `overflow-x: auto` container; the page body never scrolls sideways.
- The page must still render with JavaScript disabled — the reveal animations
  are gated behind a `js` class added at runtime for exactly this reason.
- Test both light and dark before saying a change is done.

## Things not to do

- Do not add analytics, tracking pixels, or anything that would trigger a
  cookie banner, without asking first.
- Do not use `localStorage`, `sessionStorage` or cookies. The theme toggle is
  deliberately session-only and resets on reload.
- Do not add an open source licence file. This is all rights reserved.
- Never commit secrets. `.env`, API keys, Supabase service keys, OneSignal
  keys and Cloudflare tokens stay out of git permanently — a key committed
  once lives in the history forever.
- **Never commit a filled invoice, quote or agreement. A document is generated
  and sent; it is not a file in this repository.** `docs/invoice-reference.html`
  is the invoice design, and it is blank on purpose: every customer value is a
  tinted `[PLACEHOLDER]`. Fill it outside the repository, print to PDF, send
  the PDF.

  **This was got wrong on 29 December 2026, on the first commit of that file.**
  It carried a real masjid's name, the name of a person at that masjid, and the
  figures of their agreement — a bespoke set-up price and monthly fee, neither
  matching the published bands. It was caught before it reached the remote and
  the commit was amended, so the name never entered pushed history. The reason
  it happened is worth more than the fix: the details had been supplied *for the
  invoice*, and nobody asked the separate question of whether they belonged in a
  **committed file**. They never do.
  Three things are being protected at once, and the first is the one that gets
  forgotten: content rule 5 permits exactly two named masajid, both Taiyabah,
  with written permission held; a named individual at a customer is worse again
  and is personal data; and **a customer's commercial terms are theirs**,
  doubly so when the deal differs from `PRICING_BANDS`, because publishing one
  bespoke price also publishes that prices are bespoke.
  **If invoicing is ever automated, the generator writes PDFs to storage, never
  files to git.** The `invoices` and `invoice_lines` tables and `invoice_raise`
  already do this correctly: the document is rendered from rows, and the rows
  are behind RLS with no policies at all.
- Do not add a server dependency. `output: 'export'` must keep working.
- **Do not issue `DROP` or `DELETE` through the Supabase MCP tooling.** They
  hang: both wait on an interactive confirmation for destructive statements that
  the tooling cannot deliver, so the call times out and the whole transaction
  rolls back leaving no trace — which is exactly what makes it look like a
  database fault rather than a tooling one. `ALTER`, `UPDATE`, `INSERT`,
  `REVOKE` and `CREATE FUNCTION` all go through normally. Run anything
  destructive in the Supabase SQL editor. To change a policy prefer
  **`ALTER POLICY`** over `DROP` plus `CREATE`: it avoids the timeout and leaves
  no window in which the policy does not exist.
- **Do not gate the `bmcc` storage INSERT on `verified_admin()`.** An anonymous
  upload there looks like an oversight and is load-bearing:
  `charity_collections.bmcc_certificate_path` stores the path, so the file has
  to exist *before* the record does, and the person submitting a charity
  collection request is not signed in. Tightening it breaks public submission,
  and because the submitting form lives in the platform repository the breakage
  will not be visible from here. What was genuinely missing was a rate limit —
  it was the only anonymous write in the system without one — and that is now a
  bucket-wide ceiling of 10 uploads an hour via `bmcc_upload_allowed()`. Storage
  carries no identity for an anonymous uploader (`owner` is null, there is no IP
  column), so a global ceiling is the only thing available at the policy layer.
- **Do not assume `anon` cannot call a function because you never granted it.**
  Postgres grants `EXECUTE` to `PUBLIC` by default and `anon` inherits it.
  `masjid_attention()` — a masjid's whole operational picture — was anonymously
  callable for exactly that reason; it refused on its first statement, so
  nothing leaked, but it should never have been reachable. Worse,
  **`REVOKE EXECUTE … FROM anon` is a silent no-op** against a `PUBLIC` grant:
  it reports success and changes nothing. Revoke `FROM PUBLIC`, then grant
  explicitly to whichever role needs it. `has_function_privilege('anon', …)` is
  the only answer worth believing; in `proacl`, a bare `=X/postgres` is the
  `PUBLIC` grant.

## Open items

- Replace the three SVG previews with live screenshots (test student data
  only, never a real child's record). **Still entirely open — and it went
  backwards on 5 October 2026.** The 58-second screen capture recorded at the
  founding masjid was replaced that day, at the founder's instruction, by a
  92-second film of MasjidOne's own interface
  (`public/media/how-masjidone-works.mp4`, 9.6 MB, 1920×1080, faststart).
  So the page now carries **no real-world capture at all**: the film is a
  designed piece, the browser chrome inside it reads `admin.masjidone.co.uk`,
  and the stills beneath it were always interface previews.
  Every claim that the film was "recorded at a mosque in Bolton", and the
  running time, were removed from `Walkthrough()` in the same commit. Do not
  reinstate them against this file — see the comment above that function.
  It loads only on play (`preload="none"` behind a rendered poster,
  `public/media/how-masjidone-works-poster.jpg`); do not add an autoplay
  background video, which would download 9.6 MB before anyone has read a word.
  **Verification standard, because this is the one asset that could leak a
  child's record.** Before it was committed the film was checked frame by
  frame: 184 frames sampled at 2 fps across the full 92 seconds, clustered to
  36 visually distinct screens, every one inspected. All data in it is
  placeholder — `PUPIL (EXAMPLE DATA)`, Pupil One to Pupil Five, Family A to
  Family E, Trustee A/B — and the film carries its own on-screen line, "Pupil
  names are placeholders. No real child's record appears in this material."
  Its **audio track was not verified** and cannot be from here; anyone
  re-cutting this file must confirm no narration names a real child or masjid.
  Apply the same standard to any replacement: sampling the first few seconds
  is not a check.
- **Email is live.** `info@masjidone.co.uk` and `support@masjidone.co.uk` were
  created on 4 October 2026 and are wired in: `CONTACT_EMAIL` is `info@`,
  `SUPPORT_EMAIL` is `support@`, and the terms page now splits enquiries from
  customer support because the two people writing are on different clocks.
  `CONTACT_READY` derives from `CONTACT_EMAIL`, so the contact line, the privacy
  policy's subject-access route and the terms' contact section all switched on
  together.
  **`PRIVACY_EMAIL` is `privacy@masjidone.co.uk`**, split out the same day. It
  forwards to `info@` at the mail host, so nothing is read in two places, but
  the legal pages name their own address — which means routing, filtering or
  handing subject access requests to somebody else happens at the host and no
  page changes. Seven aliases forward to `info@`: accounts, billing, contacts,
  enquiries, forms, hello, privacy. **`forms@` is the one that is load-bearing**
  — the Worker sends from it, and without the forward its bounces would vanish.
  **`CONTACT_PHONE` WAS EMPTIED AGAIN ON 1 JANUARY 2027, at the founder's
  instruction, and the telephone line no longer renders anywhere.** It was a
  personal mobile on a public page: it cannot be handed to anyone else, it
  cannot be switched off out of hours, and it is scraped within days. The
  direct route it provided still exists in the founder's note, as
  `FOUNDER_EMAIL` — written rather than dialled. The paragraph below is the
  argument that put the number there in the first place, kept so that anyone
  restoring it knows what it buys; if it goes back, it should be a business
  number, not that one.
  **Superseded:** `CONTACT_PHONE` was filled on 6 October 2026 and the line
  rendered until 1 January 2027; the line that stood here saying it was empty was stale within a day.
  It is a mobile, and it is the founder's, so it rings wherever he is — a good
  half of mosque committees will ring rather than write, which was the reason
  for filling it. `CONTACT_PHONE_HREF` is derived by stripping everything but
  digits and the leading `+`, so the stored value keeps its readable spacing
  and the `tel:` link is still dialable. Emptying it again hides the line
  rather than printing a placeholder, which remains the correct fallback.
- **The form Worker now sends through Resend, and is ready to deploy.** Changed
  4 October 2026, replacing the "parked" entry that preceded it.

  **Why it is no longer Cloudflare Email.** Two facts, both checked against
  Cloudflare's own documentation rather than inferred:
  Email Service states *"You must be using Cloudflare DNS to use Email
  Service"*, and `masjidone.co.uk` is entirely on One.com — domain, DNS and
  mail. Moving the DNS would cost **One.com's automatic DKIM**, which works
  today by itself. On top of that, outbound Email Sending reads **"Not
  available"** on the Workers Free plan, and Email Routing — the free
  alternative — **replaces the root MX** and stops the mailboxes receiving.
  A paid plan plus a DNS migration plus losing working DKIM, for a contact
  form. The parking decision was right; the conclusion drawn from it, that
  nothing could be done until the site had traffic, was not.

  **What it does instead.** The Worker receives the POST and hands the message
  to **Resend's REST API** — free tier, 3,000 a month. With no email binding it
  stays on the Workers free tier, and the DNS does not move.

  **Resend verifies `send.masjidone.co.uk`, not the root, and that is the point.**
  Its SPF, DKIM and bounce records live on the subdomain, so they cannot collide
  with the root SPF or disturb the MX the One.com mailboxes depend on. Verifying
  the root would mean editing the root SPF, and two SPF records on one name is a
  broken configuration, not a merged one. **If any screen offers to change the
  root MX or the root SPF, that is the wrong screen.**

  **`workers_dev = true`, and it has to be.** The old custom route on
  `forms.masjidone.co.uk` needed the zone on Cloudflare DNS. It is not, so the
  Worker answers on its free `workers.dev` hostname.

  **Still needed, and only a person can do them:** a Resend account with the
  subdomain verified, `wrangler secret put RESEND_API_KEY`, one
  `wrangler deploy`, and the repository variable `NEXT_PUBLIC_FORM_ENDPOINT` set
  to the printed hostname plus `/demo-request`. `worker/README.md` has the
  steps and the local test results.

  **The API key is a credential.** It goes in `wrangler secret put` and nowhere
  else — not in `wrangler.toml`, not in a commit, not in a chat message. This
  repository is public and git history is permanent; a key committed once is
  burned and must be rolled in Resend.

  **Two things that must not be got wrong later.** The Worker checks
  `response.ok` and not merely whether `fetch` threw — a 401 from a rolled key
  arrives as a perfectly happy `Response`, and an unchecked call would tell every
  visitor their enquiry was sent while nothing was. And the privacy notice
  switches itself: `app/privacy/page.tsx` reads `FORM_ENDPOINT` and prints the
  mailto wording or the Worker wording accordingly, so **do not replace that
  conditional with whichever branch happens to be true today.**

- **Email authentication is done, and needed nothing.** `masjidone.co.uk` uses
  One.com name servers, so DKIM is automatic: `ed1._domainkey` and
  `rsa1._domainkey` are both enabled, verified in the control panel on
  4 October 2026, alongside the MX record. SPF and DMARC are toggles in the same
  Standard DNS settings list. There are no Cloudflare DNS records and no reason
  to add any. The site's own records are four GitHub Pages A records plus a
  `www` CNAME, with One.com's standard A toggles correctly off so they do not
  compete.

- **Drop the dead `masjid_theme(text)` function.** One statement —
  `DROP FUNCTION public.masjid_theme(text);` — in the Supabase SQL editor. It
  is already unreachable (EXECUTE revoked from every role, `masjids.theme` back
  to `{}`, comment marked DEAD), but it is a signpost toward a model this
  product does not have.

  **Why it timed out, finally established on 21 October 2026, after three more
  attempts.** Nothing is wrong with the database and nothing is wrong with the
  statement. `DROP` and `DELETE` both wait on an interactive confirmation for
  destructive statements that the MCP tooling cannot deliver, so they sit until
  the call times out and roll back leaving no trace — while `ALTER`, `UPDATE`,
  `INSERT`, `REVOKE` and `CREATE FUNCTION` all go through. The entry that stood
  here saying it "timed out repeatedly while every other statement went
  through" was an accurate observation with the wrong implied cause. **It is one
  statement in the Supabase SQL editor and it will work.** Do not spend another
  afternoon on the tooling.
- **Two views still call `sole_masjid()`, and they will break the public site
  the day a second masjid is inserted.** `notices_live` and `hall_availability`
  are `SECURITY DEFINER` views filtering on `masjid_id = sole_masjid()`. Because
  that function raises rather than guessing — correctly, and it must keep
  raising — they **fail closed rather than leaking**, which is the right way
  round. But "fail closed" here means the public notices board and hall
  availability start raising for the **first** masjid too, not only the second.
  The parameterised forms already exist and are already anonymously callable:
  `notices_live(p_masjid text)` and `hall_availability(p_masjid text)`.
  Converting the views and their callers has to happen in **one** change,
  across the platform repository and whichever masjid portal reads them —
  change a view alone and a masjid's notices board goes blank. Not urgent now;
  blocking the moment a second masjid is signed.
- **The `Test Teacher` account is disabled but not deleted.** A development
  fixture created 28 September 2026 holding a live `teacher` role at the
  founding masjid. On 21 October its `auth.users.banned_until` was set to
  2999-12-31, verified to return `user_banned` from the auth API, so it can no
  longer obtain a token — but the `auth.users` row, the profile, the role and
  the `madrasah_staff` row all remain, because `DELETE` cannot be issued through
  the MCP tooling (see "Things not to do"). It authored nothing: no register, no
  attendance mark, no concern, no audit row.
  **Finish it through the portal, not with SQL**, so the audit rows carry a real
  actor: suspend the person (`set_person_active` deletes their roles and logs
  `account_suspended`), archive the staff record (`archive_madrasah_staff`),
  then delete the user in the Supabase dashboard, which cascades the profile.
  Boys Year 7 keeps Irfan Ahmed; `ZZ TEST CLASS` simply loses a main teacher it
  should never have had. That class and its one pupil, `Testchild Zzzfamily`,
  are also fixtures and also still there.
- **Direct Debit is wired end to end but has never been exercised, and it
  cannot be until there is a paying masjid.** Written 7 October 2026, because
  the next person will otherwise spend an afternoon rediscovering why.

  **What is done.** Bacs is enabled on the live Stripe account. Failed-payment
  retries end in *mark the subscription as unpaid* — **not** *pause*, which on
  an account that never sets `billing_mode: flexible` silently becomes a
  cancellation. A restricted key scoped to Customers: Write and Checkout
  Sessions: Write, and a webhook endpoint at
  `https://phenbhmobxwyvdeshvqw.supabase.co/functions/v1/masjidone-billing/webhook`
  carrying all ten events on the Snapshot payload. Both Supabase secrets
  (`MASJIDONE_STRIPE_RESTRICTED_KEY`, `MASJIDONE_STRIPE_WEBHOOK_SECRET`) are
  set to live values.

  **Why it cannot be tested.** `/start` is reached only from the Direct Debit
  panel in `/admin/`, and that panel returns "Not available" without rendering
  a button whenever `masjid_billing.billable` is false. The founding masjid is
  false by contract — clause 4.2, no invoice is raised — and it is the only
  masjid in the database. Making it billable to run a test would override a
  clause the database row itself tells you not to touch. Do not do it.

  **So the key is unproven and the webhook secret is unproven.** That is
  accepted rather than overlooked, on this reasoning: a wrong webhook secret
  announces itself as 400s in Stripe's delivery log while Stripe retries for
  days, so nothing is lost; and a wrong restricted key surfaces as a visible
  error in the panel, because `makeLink()` checks `res.ok` and the returned
  `url` rather than merely whether `fetch` threw. Neither failure is silent.
  On the first real mandate, check both sides — the function's logs and the
  `billing_events` row — rather than taking a status code at face value.

  **Still needed, and only a person can do it:** set the repository variable
  `NEXT_PUBLIC_BILLING_ENDPOINT` to
  `https://phenbhmobxwyvdeshvqw.supabase.co/functions/v1/masjidone-billing`,
  no trailing slash. Without it the button is disabled and the panel prints
  "The billing function is not deployed" — which is correct, and a poor thing
  to discover in front of a committee. `deploy.yml` already passes it through.

  **The keys are credentials.** They live in the Supabase dashboard and in
  Stripe, and nowhere else. This repository is public and git history is
  permanent.

- **The opening film is a palace, and it should be a mosque.** The arrival
  section was adopted as supplied, film included, and that film is a
  Rajasthani hotel courtyard. The founder asked on 21 December 2026 for a
  mosque in its place. Two routes were priced that day and both need spend:
  Higgsfield quoted **56 credits** for an 8-second 16:9 clip but refuses video
  generation below a **Plus plan**; Runway has no plan gate on this workspace
  but quoted **320 credits** against a balance of **7**. Nothing was bought.

  **The re-encode is a solved problem, so do not rediscover it.** A scrubbed
  film needs a full picture every quarter-second, because a decoder can only
  start from one and every seek walks forward from the last. Proven on this
  repository's own footage:

      ffmpeg -i in.mp4 -vf "scale=1280:720,fps=24" \
             -c:v libx264 -preset slow -crf 23 \
             -g 6 -keyint_min 6 -sc_threshold 0 \
             -movflags +faststart -an out.mp4

  Measured on eight seconds of `how-masjidone-works.mp4`: ordinary playback
  encoding gave keyframes a second apart and 24 frames of decode per seek at
  353 kB; the recipe above gave exactly 0.250s and 6 frames at 945 kB. So
  **scrub encoding costs about 2.7x the bytes** at the same CRF. The supplied
  palace film is 5.9 MB for the same length and size, because foliage and
  water cost far more than a screen recording — budget 3-6 MB at 720p for real
  footage, not 945 kB.

  **THE PALACE IS NOW SELF-HOSTED, so replacing it is a smaller job than this
  entry used to describe. Done 1 January 2027.** It is two files in
  `public/media/` — `arrival-1080.mp4` and `arrival-720.mp4`, plus
  `arrival-poster.webp` — and `MEDIA_CDN` is gone from
  `lib/security-policy.ts` entirely, so the site is back to zero third-party
  origins. Replacing the film no longer touches the CSP at all.

  **What the re-encode bought, measured:** 1080p 7.82 MB → 4.25 MB at SSIM
  0.977; 720p 5.14 MB → 2.39 MB at SSIM 0.968. Keyframes still land at exactly
  0.250s, 32 across 7.96s, so it scrubs as before.

  **The saving was CRF, not the keyframe interval, and that is worth knowing
  before repeating it.** The supplied takes were *all-intra* — every frame a
  keyframe, 0.042s apart — so `-g 6` looked like free money. It is not:
  re-encoding at the same CRF gave 5.14 → 4.46 MB, a rounding error. CRF 28 is
  where the saving is, and the SSIM figures above are why that is safe rather
  than a guess. **WebM was dropped** with the same change: h264 plays in every
  browser this site supports, so two sources serve everyone and the source-order
  bug that the old comment warned about cannot recur.

  **What replacing it involves now:** drop the file into `public/media/`, point
  `FILM_1080` and `FILM_720` in
  `components/ui/arrival-palace-scroll.tsx` at it, retune `TRAVEL` and
  `GATE_TIME` to the new film's beats (the curve maps scroll to film seconds,
  and the gate sound fires at 2.8s into the current take), and set `HALT` a
  frame short of the end.

  **A MOSQUE REPLACEMENT IS STORYBOARDED AND THE RETIMING IS ALREADY WORKED
  OUT, 2 January 2027**, against a 15.5s animatic built from six approved
  stills. Not bought yet: the generated film needs Higgsfield credits. The
  journey the founder asked for is exterior, courtyard, portal, passage,
  prayer hall, mihrab, in one unbroken forward dolly, in the austere Najdi
  register of the great Doha mosques (sand limestone, square piers, stepped
  crenellation) rather than Hassan II or Sheikh Zayed, which were tried first
  and are a different, busier language.

  **Every film-second constant scales by the new length over 7.89.** For a
  15.5s take that is 1.954, giving `HALT` 15.42, `GATE_TIME` 5.47 and a
  `TRAVEL` of 0, 2.25, 4.79, 5.57, 8.01, 10.71, 13.43, 15.42 against the
  unchanged scroll positions. **The scroll positions themselves do not move**,
  and that is the finding worth keeping: the existing rhythm — hold, travel,
  hold at a threshold, travel, hold for the three lines, travel, arrive —
  already is the shape of this journey, which is why it adapts rather than
  needing a rewrite. Verified in a browser at 1440x900: type lands on the
  exterior, the courtyard, the colonnade and the mihrab, with the portal and
  the hall arrival carrying no type at all.

  **`KLANG` is in film seconds too and scales by the same factor**, including
  the adhan/madrasah crossover, which stays pinned to `GATE_TIME`. The adhan
  recording is 8.44s and a 15.5s film needs it to carry to 7.62s, so it fits
  with 0.8s to spare — check this again for any film longer than about 17s,
  because past that the curve fades out silence and nothing will say so. The
  five loops are 20-31s and loop, so they are unaffected.

  **Two traps, both of which cost time here.** `next dev` cannot be used to
  check any of this: React Fast Refresh evaluates strings, the CSP `<meta>`
  blocks `unsafe-eval`, the client never hydrates and the scroll silently does
  nothing. Build and serve `out/` instead. And the section's
  `getBoundingClientRect().height` is 6300 where its `offsetHeight` is 8402,
  so a test harness that computes the drive from `offsetHeight` scrolls 39%
  too far and reports a mismatch that is not there. The component uses the
  rect; match it.

  **`preload` is `"none"` and the fetch is triggered by hand — do not set it
  back to `"auto"`.** It was `"auto"`, which on regular 4G started the film at
  **524ms**, ahead of a first contentful paint at 936ms (phone) and 1244ms
  (desktop): the hero was racing the script, styles and type that actually
  render the page, and winning. With the trigger it starts at about **1430ms**,
  behind a paint that now lands at 872ms and 1116ms. Chromium still fetches it
  for everybody in the end — `preload` is a hint, and a visitor who bounces is
  not reliably spared the bytes — so the win here is the ordering, not the
  avoidance. Measure both numbers if this is ever touched; neither is visible
  in a build.

- **The arrival section's ambience is a masjid, and it is ours.** Replaced on
  21 December 2026, at the founder's request, because the supplied rig was a
  garden: birds, a fountain, a peacock. It is now a prayer hall, a courtyard,
  an ablution fountain, children chanting the qāʿidah along a corridor, and a
  distant town, plus footsteps on carpet, a far-off door, air through the arch
  and — over the whole opening — the call to prayer.
  Nine files in `public/audio/`, 1.5 MB in total, fetched only on the first
  click of the sound control — never on load. The madrasah loop is the biggest
  of them at 363 kB, because it runs 31 seconds rather than 20: see the note on
  pace below for why that length is deliberate rather than bloat to be trimmed.

  **It is the same rig, not a new one.** Same five loop slots, same routing
  (the hall bypasses the lowpass, because walls do not muffle the room you are
  standing in), same `KLANG` curves, same `TIP` ceilings, same triggers. Only
  what each slot carries changed, and each file lines up one-for-one with the
  palace track it replaced.

  **The invariant, because breaking it is silent: every file is loudness-matched
  to the track it replaced**, −21 to −27 LUFS. `TIP` and `KLANG` were tuned
  against those levels, so dropping in a replacement without matching its
  loudness unbalances the whole mix and nothing will tell you.

  **The hall bed hissed on the first take, and was fixed hours later.** Worth
  reading before building any flat bed for this rig, because loudness matching
  alone did not catch it. The first prayer-hall tone put its 2–8 kHz only
  **0.8 dB** below its own 400 Hz–2 kHz body — the brightest thing in the mix,
  where the palace `room` it replaced sat 4.2 dB down and the courtyard 15 dB
  down. Bright flat noise on the one layer that bypasses the lowpass is heard
  as tape hiss, not as a room, and no loudness measurement says so.
  Three things together fixed it, and a rebuild needs all three: two 2-pole
  lowpasses at 2.5 kHz took the hiss band to **7.8 dB** down, which is
  physically right as well as quieter (carpet absorbs more the higher you go);
  a slow ±1.5 dB drift was added, because static noise is the other half of
  why a bed reads as a generator rather than a space; and `TIP.hall` came down
  **0.75 → 0.62**. That last one is not an arbitrary trim — 0.75 was tuned for
  a track with events in it, which a listener's ear latches onto instead of
  the bed, and a flat bed cannot carry the same ceiling. Net at the ear: 5 dB
  less in the hiss band, 2 dB more body.
  **The lesson: for a bed, measure the hiss band (2–8 kHz against 400 Hz–2 kHz),
  not just the loudness.** Every other layer in this rig passes it already.

  **THE OPENING IS A CALL TO PRAYER THAT BECOMES A MADRASAH.** Added
  21 December 2026 at the founder's request. The adhān carries the grounds and
  the opening line, gives way across the arch, and the children come up to meet
  it — the two curves cross at **film second 2.85**, the same beat `GATE_TIME`
  fires the air through the stone.

  **`KLANG.adhan` and `KLANG.madrasah` are one gesture, not two settings.**
  Change one without the other and the middle is either a gap or a muddle. If
  the call is ever re-cut, check it still carries at full to 1.6s, because that
  is where the opening line is read.

  **It is the one layer that is not a loop, and `SOUND` does not hold it.** A
  call that loops is not a call. It has its own gain node and its own
  non-looping source, started by `adhan()` the way `gate()` starts the arch,
  and **re-armed past film second 3.6** so returning to the top of the page
  hears it again instead of the silence it left behind. `adhan()` returns
  whether it actually began, so its one shot is not spent while the sound is
  still off or the buffer has not arrived — the arch deliberately does not do
  this, and that asymmetry is on purpose rather than an oversight.
  Adding any further single sound means fixing **both** ends of the
  `puffer.slice(…, -3)` arithmetic where the buffers are unpacked.

  **THE RECORDING IS THIRD-PARTY AND UNLICENSED, AND THAT WAS DECIDED WITH THE
  COSTS KNOWN** — by the founder, on 21 December 2026, when the alternatives
  were put to him. It is `Adhan-Makkah.mp3` from praytimes.org: a named
  muezzin's voice at the Ḥaram, carrying no licence statement, now published on
  a commercial site from a public repository. It is also **8 kbps, 11.025 kHz
  mono, encoded by iTunes 7 in 2006** — nothing exists above 4.7 kHz, and the
  noise between phrases sits 11 dB higher against the signal than any other
  file in the rig. Both were measured and put to him before it went live; he
  chose to ship it. So this is a record, not a reopening: do not quietly swap
  it or quietly leave it.
  **The clean replacements, in the order they were offered:** a muezzin at the
  founding masjid with the committee's written permission, which would also be
  the only real-world audio anywhere on this site; or an adhān under a clear
  commercial or Creative Commons licence. Either is a drop-in — one file at
  `public/audio/adhan.mp3`, loudness-matched to −26.5 LUFS, with no code
  change at all.
  **One thing was tried and rejected on measurement.** A downward expander
  lifted the gap depth from −13.0 dB to −15.6 dB, but shortened the reverb
  decay from 990 ms to 840 ms — a 15% bite out of the tail, on a recording
  whose entire character is a vast reverberant room. The straight cut ships
  instead. A lowpass above 4.7 kHz changed nothing measurable, which is simply
  confirmation that there is nothing up there to remove.

  **THE MADRASAH IS THE LAYER THE OPENING IS BUILT AROUND**, changed
  21 December 2026 at the founder's request: it comes up on the approach and
  it stays. It used to enter at film second 2.2 — four fifths of the way to
  the gate — so a visitor was already under the arch before a single child was
  audible, and at `TIP` 0.3 it was audible only if you knew to listen. It now
  starts under the opening line, is near its ceiling by the gate at 2.85s, and
  holds to the end at 0.48. The reasoning is not decorative: joining the
  madrasah to the congregation is the one claim content rule 2 says is
  actually defensible, so the madrasah should be the one sound that does not
  fade. Measured across the scroll: 0.11 at the top, 0.36 on the approach,
  0.48 at the gate, holding 0.42–0.45 after.

  **THE CHILDREN CHANT THE QĀʿIDAH, NOT THE QURʾĀN, and that is a decision.**
  Changed 21 December 2026 when the founder asked for "kids praying quraan".
  The layer is now children repeating the Arabic alphabet after a teacher —
  alif, bā, tā — in call and response, heard along a corridor. To anyone who
  has sat in a madrasah that is unmistakably a madrasah, which is the whole
  point, and it reaches it without any of what follows.

  Three reasons it is not recitation, in order of how hard they are to argue
  with. **First, and decisive: a text-to-sound model cannot produce real
  Qurʾān.** It produces Arabic-sounding nonsense syllables. Garbled
  pseudo-Qurʾān on a masjid's own marketing site is worse than either
  alternative, and no amount of prompting fixes it — the model has no text to
  be faithful to. **Second, adab, which is a different question from the music
  ruling and must not be confused with it:** recitation is not music and
  carries none of that prohibition, but there is a widely-held position —
  strongest in exactly the Deobandi and Hanafi constituency this sells into —
  that the Qurʾān should not play as background a person is not actively
  listening to (Qurʾān 7:204). Scroll-scrubbing sharpens it: the level would be
  tied to a mouse wheel. **Third, real recitation means real children**, which
  needs a recording, a masjid's written permission, and a safeguarding
  judgement — see content rule 5. If the founder ever wants that, it is a
  supplied file, never a generated one.
  The alphabet sidesteps all three: it is not Qurʾānic text, so the adab
  question does not arise, and simple repeated syllables are the one thing the
  model does convincingly.

  **PACE IS THE WHOLE THING, and the first qāʿidah take got it wrong.** The
  founder's note was that it "sounds like a chant", and he was right: measured,
  it ran one call-and-answer every **0.90 seconds**, which is a chant — fast,
  metrical, insistent. Patient teaching is nearer one every two to three
  seconds. The current take runs one every **2.82 s**, 3.1x slower, and works
  down through twelve named letters rather than cycling four, so it reads as a
  class getting through the alphabet rather than repeating a refrain.

  **How to hit a pace, since prompting alone will not.** Generate several and
  measure the envelope's modulation peak between 0.2 and 12 Hz — that peak *is*
  the exchange rate, and a spread of four takes on one prompt ran 0.43 to
  0.68 Hz, so picking by ear from one take is picking blind. Then finish with
  `rubberband=tempo=` rather than regenerating: it moves the rate
  proportionally and exactly (0.85 took 2.34 s to 2.75 s per exchange) and, as
  measured, barely touches the consonants — the 1–4 kHz band moved 0.5 dB
  across a stretch range from 1.0 down to 0.70. Below about 0.78 it stops
  helping, lengthening the pauses instead of spacing the letters.

  **The crossfade length is load-bearing, and it must be re-searched after any
  change of pace.** On speech the step across the loop turn swings wildly with
  the fade length — +7.6 dB to −2.0 dB on this take — because the overlap lands
  either phrase-on-phrase or phrase-on-gap. Search it rather than picking one:
  2.0 s lands this take at +0.04 dB, where the previous, faster take needed
  4.0 s. On noise none of this matters; here it does.

  **Earlier takes, kept as a record of the model's failure modes.** The first
  attempt at "children repeating in unison" came back as flat washes on three
  of four generations, with their 2–8 Hz speech-rate modulation 11–13 dB below
  the fourth — asked for unison repetition, the model averages everything into
  a murmur. Asking instead for named letters with long pauses between them
  fixed that, and all four of the second batch came back usable.

  **Why no instrumental "Islamic tune".** It was considered and argued against:
  a large share of UK mosque committees, Deobandi and Hanafi especially, and
  Bolton particularly, hold instrumental music impermissible, so a nashīd bed
  would cost the sale with exactly the visitor the site is for. That argument is
  about *music*, and it never applied to recitation; see the paragraph above for
  the separate reasons recitation is not used either.

  **Generated, measured, and not listened to.** The files are ElevenLabs
  text-to-sound, except the prayer-hall tone, which is **synthesised shaped
  noise** (`bass=g=-24:f=450:w=0.6,treble=g=-4:f=3000:w=0.7,highpass=f=180`
  over pink noise, two independent channels for width) because two attempts at
  generating it came back as a single whistling tone at 629 Hz. Each loop was
  checked for 1/3-octave spectral flatness (0.14–0.54, against 0.23–0.53 for
  the tracks they replace), for how much survives a phone speaker (−0.3 to
  −2.7 dB through a 600 Hz high-pass, where the first attempt lost up to
  11.5 dB), for the hiss band above, and for a continuous loop turn (within
  1.3 dB across the wrap, crossfaded). They were verified in a browser as well —
  nine fetches, nine decodes, five loops running, the call firing and re-arming
  on return to the top, the gate firing on cue, no CSP violation on twelve
  routes including a sign-in attempt at `/admin/`.

  **Three of the nine have now been heard and signed off by the founder** —
  the call, the hall bed and the madrasah layer — and all three of the changes
  he asked for came from listening, not from measuring: the hall hissed, and
  the madrasah was wrong twice over, once for not being children at all and
  once for being a chant. Measurement caught none of those on its own, which is
  the standing lesson here and the reason this paragraph is not simply a list
  of passed tests. **The other six have still not been listened to by
  anybody.** Play them once with headphones before treating the mix as
  finished, and note that the three single sounds — footsteps, the far-off
  door, the arch — lose 7 to 16 dB through a phone speaker. That is correct
  for low thuds and was left alone deliberately, but it means they are nearly
  inaudible on a handset.

- **The eleven interface previews are rebuilt, and they now have a source a
  stylesheet can reach.** Closed 1 January 2027, the same day the staleness was
  found. They were PNGs in `assets/devices-src/` that nothing in the repository
  could re-colour, which is why the December retheme carried ~800 `var()`
  references and left every product shot on the retired bottle green for ten
  days. They are now HTML in `assets/devices-src/src/`, importing the same
  tokens as the site.

  **The pipeline is two commands, in this order:**

      node scripts/render-devices.mjs      # HTML sources -> PNGs, headless at 2x
      node scripts/optimise-devices.mjs    # PNGs -> public/devices/*.webp

  Playwright is **deliberately not a devDependency** — it pulls a browser
  download and `deploy.yml` runs `npm ci` on every deploy. `render-devices.mjs`
  resolves it from wherever it is installed and prints the install line if it
  is missing.

  **THE THREE SHAPES ARE FIXED**: 1320x840 (the four admin and website views),
  1300x766 (the two televisions), 760x1585 (the five phones). Every call site
  sizes against them, so changing one means changing `width`/`height` where the
  preview is used.

  **What was actually wrong was not only the palette.** Measured against real
  products on Mobbin, the previews were too tidy to be believed: nothing ever
  cut off, every row complete, no control carrying state. Every screen is now
  drawn mid-task, with its lists running past the bottom of the frame. Note
  that the first draft of all three directions reproduced that exact flaw —
  dead gaps of 182, 153 and 241px below the last row — so it is worth measuring
  rather than trusting the eye.

  **The phones were rebuilt a second time, and the reason is a number worth
  keeping.** They set body text at 17px in a 760px-wide frame that stands for a
  ~390pt phone: **8.7pt**, half of iOS's 17pt. That single figure is most of why
  they read as web pages shrunk into a phone outline rather than as an app, and
  no amount of restyling fixes it. `_phone.py` now writes every size in points
  and converts at 1pt = 1.95px, so the scale cannot drift again. The structure —
  a hero carrying the next jamāʿah at enormous size, then a sheet with a rounded
  top holding the five prayers, a sunrise line and the next card cut off by the
  fold — is what Taiyabah's app and Masjid-e-Salaam's arrived at independently,
  and what Starling, Monzo and Wise do generally. The colour stays ours.

  **The televisions took four passes and the sequence is the lesson.** A
  bordered grid read as a spreadsheet. Five equal pointed arches read as five
  tombstones — decorated, no hierarchy. Multifoil arches plus a crenellated
  parapet plus a repeating khatam frieze plus an icon per prayer were each
  authentic and together simply busy. What the great Gulf interiors teach, and
  what imitating their surfaces misses, is that the ornament is carried by
  enormous quantities of quiet space. **There is now no background motif at
  all**: a khatam medallion was tried behind the hall board and at low contrast
  its intersecting lines read as an occult sigil. Do not put another one back.
  A small motif repeated edge to edge is a different thing and is fine — the
  foyer board keeps its tile, and both files record the distinction.

  **`optimise-devices.mjs` now enforces what a comment used to ask for.** It
  held a note saying "delete what you do not reference"; a run duly published
  eleven unused images, the founding masjid's own website, hall screen and app
  among them. Everything under `public/` is served at a guessable URL whether a
  page links to it or not. There is now a `NOT_PUBLISHED` set. A comment asking
  the next person to tidy up is not a control.

  **The client captures were never affected and must not be "fixed".**
  `taiyabah-*` measures plum and `salaam-*` navy because those are each
  masjid's own design.

- **The logo's wordmark is waiting on the vector original.** The founder said
  on 22 December 2026 that he would send it. Until it arrives the lock-up and
  every `.brand` set the wordmark as live text in `Instrument Serif`, so the
  structure is the logo's and the lettering is not — the supplied artwork's
  serif is a different, sturdier face.
  **Do not solve this by tracing the PNG.** It was tried: 1244px is a web
  preview, not source art, and the best trace came to 45 kB of path data for
  `Masjid` and `One` that still went soft when enlarged. Loosening the tolerance
  did not help and more upscaling made it worse.
  **When the vector lands** it replaces exactly one element — `.lockup__word`
  in `components/ui/brand-lockup.tsx` — plus the `Masjid<i>One</i>` text in the
  five `.brand` call sites if it is wanted there too. Outlines are preferable
  to naming the font: they add no fifth family to a site already fetching four,
  and they are faithful rather than close.
  **`assets/logo-src/` is the previous logo and is now superseded.** It
  documents "concept A2" — the old mark, `#C0A46A` on `#0C2A21`, wordmark in
  Newsreader — across nine SVGs and eleven PNG lock-ups, none of which were
  regenerated on 22 December because the site does not read them. Treat that
  folder as history until it is rebuilt from the new artwork; do not copy a
  rule out of its README without checking it against this file first.

- **The email signature is built and deployed, and it is waiting on two legal
  values.** `assets/email-signature/` carries both variants — 720px with the
  three products for new mail, 600px without them for replies — and its README
  has the install steps per client and the Outlook constraints. Added
  22 December 2026.

  **THE NAME WAS WRONG AND IS NOW CONFIRMED: `Yaameen Bux`, two a's.**
  Confirmed by him on 1 January 2027. The files carried `Yameen Bux`, inferred
  from a GitHub handle, for ten days — both signature variants and the README
  are corrected. **Anything generated from that folder before today has the
  wrong name in it**, including any signature already pasted into a mail
  client. The name is also now on the public site, in `FOUNDER_NAME` in
  `lib/site.ts`, which is the one place to change it.

  **THE TWO PLACEHOLDERS ARE FILLED, 1 January 2027, and the website gap closed
  in the same commit.** Company number **16022339**, registered office **711
  Crompton Way, Bolton, BL1 8TL**. They now live in `lib/site.ts` as
  `COMPANY_NUMBER`, `COMPANY_PLACE_OF_REGISTRATION` and `REGISTERED_OFFICE`,
  and are read by the footer (so they are on all 19 pages) and by
  `app/terms/page.tsx`. The Companies (Trading Disclosures) Regulations 2008
  want the registered name, number, place of registration and registered office;
  only the name was there, on the site and in both signature files, for ten days.

  **The registered office says Bolton, and that is not the rule about Bolton.**
  The 1 January instruction took Bolton out of how the site describes *itself*
  — the arrival section, the contact panel, the structured data — and that
  stands. A registered office is a fact on the public register, it cannot be
  restated as a region, and leaving it off is an offence. Do not "finish the
  job" by cutting it. `Yameen Bux` in the files was inferred from a GitHub
  handle and has never been confirmed.

  **Two more assets that cannot read a `var()`.** `public/email/mark.png` and
  `public/email/devices.png` deploy with the site because a signature cannot
  carry local files, and their URLs are absolute. They are generated from
  `devices.src.html` and `mark.src.html` in the same folder, so **re-render them
  after any palette change** — exactly the failure the December retheme already
  demonstrated once. Moving or renaming them breaks every signature already
  installed in a mail client, on messages already sent included.

  **Every contact detail is live text, never part of an image**, because clients
  block images by default. Flattening the band into one PNG would look identical
  in testing and lose the whole signature for anyone with images off. The device
  screens are abstract — bars, dots and two gold times, no example pupil data —
  which is both honest at 118px and unable to leak a child's record.

  **It depicts one thing the product does not do:** the mark sits at the top of
  all three screens, where `components/ui/powered-by.tsx` deliberately puts our
  credit at the *bottom*, the masjid's name carrying the top. Instructed on
  22 December 2026, and acceptable because these are generic illustrations
  rather than a real masjid's screens. Do not copy it onto a surface that
  represents one.

- **The "one timetable" claim is true but unguarded, and it was false for six
  days.** `components/clients.tsx` tells a visitor that the hall
  screens, the website and the app all read one timetable. Found on
  24 December 2026 to be untrue: the screens had been showing Fajr jamāʿah at
  7:15 since the 18th and Isha at 7:30 pm since the 21st, where the app and
  the website said 7:45 and 6:30. Eleven values across seven days. Corrected
  in `yameenbux/Taiyabah-Mosque-Interactive-Screens` (`ea977de`) and live.

  **The cause is structural, not a typo.** Each repo keeps its own
  hand-maintained `data/timetable-YYYY.json`, and the screens bake the year
  into the built HTML — which is *correct* for signage, because a TV must keep
  working with no network, and the repo's README says so. What is missing is
  any check that the copies agree. `build.py`'s own docstring already names
  the app repo as the source; the copying is just manual, and nobody noticed
  for six days.

  **THE GUARD IS BUILT** (`4cd5c20`, 24 December 2026).
  `tests/source.test.mjs` in the screens repo fetches each year from the app
  repo and compares whole day records — a wrong hijri date is also a wrong
  screen. `.github/workflows/timetable-source.yml` runs it on push and daily
  at 06:43 UTC; **daily is the part that matters**, because the drift is caused
  by a change made in the *other* repo and a push-only check would have stayed
  green through all six days. It skips rather than fails when offline, and it
  avoids `tests/helpers.mjs`, which loads Playwright at module scope. Proven
  three ways: passes clean, fails readably on a planted drift, skips when the
  source is unreachable. First CI run green.

  **THE PIPE IS BUILT TOO** (`1314c76`). `scripts/sync-timetable.mjs` pulls
  each year from the app repo and `.github/workflows/sync-timetable.yml` runs
  it at 06:11 UTC, before the guard, so on a day the times have moved the pull
  request is already waiting when the guard goes red. **It opens a PR and does
  not push**, deliberately: these files decide what a television in a prayer
  hall tells people about when to pray, and a bot pushing to main would put a
  mistake made in the app repo onto the wall at the next 2am reload with
  nobody awake. The job rebuilds and runs the whole suite first, so the times
  a person is asked to approve already built and passed. Verified by
  dispatching it: in sync, so it correctly did nothing and opened nothing.
  **Sync here means an automated rebuild, never a live fetch** — take the
  baked copy away and a TV goes blank when the Wi-Fi does.

  **One thing is still genuinely open, and it is yours, not a coding task:
  which source feeds the pipe.** `build.py` says the app repo, so that is what
  it uses. MasjidOne's own pitch is that the platform holds the timetable and
  every surface runs off it — and the site now says so in
  `components/clients.tsx`. If the platform is meant to be canonical,
  one constant at the top of `sync-timetable.mjs` is the whole of the change,
  and the app's own JSON becomes a build artefact like the screens' already
  is.

  **A correction worth keeping, because the mistake is the instructive part.**
  This entry previously recorded twelve failing tests in that repo, in the
  foyer donate-QR suites, and CI was built around avoiding them. They were
  failing in one checkout only — `Cannot find module 'pngjs'`, a declared
  devDependency that had simply never been installed. With `npm install` run
  the suite is 192 tests, 191 pass, 0 fail. The donate path was always fine,
  and the whole suite now runs in CI (`08d3358`).
  Checking that the same twelve failed on the *unmodified* checkout was right,
  and it did prove the failures were not caused by the change in hand. It did
  not prove they were caused by the repository, which is what got written
  down. **"Not mine" and "theirs" are different findings**, and this file has
  made that error before — see the `DROP FUNCTION` entry, "an accurate
  observation with the wrong implied cause".

  **Until the guard exists, re-check the three surfaces agree before
  re-capturing `public/clients/`** — a capture that contradicts the sentence
  beside it is worse than no capture.

- Do not add a captcha. reCAPTCHA is a Google tracker and would trigger the
  cookie banner this site deliberately avoids. The form has a honeypot.
- Set `NEXT_PUBLIC_BASE_PATH` as a repository variable, or add a `CNAME` to
  `public/` for a custom domain.
