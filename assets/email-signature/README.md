# The MasjidOne email signature

Two signatures, both tables of inline styles, both tested against the geometry
they were designed to: 720px wide for new mail, 600px for replies.

| File | Use |
| --- | --- |
| `masjidone-signature-full.htm` | New mail. Logo, name and details, then the three products. |
| `masjidone-signature-compact.htm` | Replies. The same identity without the devices, because a device strip repeated down a thread is noise. |
| `devices.src.html`, `mark.src.html` | **How the two PNGs were made.** Not shipped; see "Regenerating" below. |

The images live in `public/email/` and so deploy with the site:
`https://masjidone.co.uk/email/mark.png` and `/email/devices.png`.
An email signature cannot carry local files, so those URLs are absolute and
must stay reachable. Moving or renaming them breaks every signature already
sitting in somebody's mail client, including on messages already sent.

## Before it is used: two placeholders, and they are a legal requirement

Both files carried `[COMPANY NUMBER]` and `[REGISTERED OFFICE ADDRESS]`. **Both were
filled on 1 January 2027** with the values from the register at Companies House,
and the same two went into the footer and the terms page of the site in the same
commit — the Regulations cover websites as well as email, so they are one job.

The Companies (Trading Disclosures) Regulations 2008 require a limited
company's business email to carry its registered name, its registered number,
its place of registration and its registered office address. Three of the four
are there. **Fill the other two before the signature goes on a message**, and
note that `app/terms/page.tsx` has the same gap on the website, which those
regulations also cover.

`Yaameen Bux` was inferred from a GitHub handle and has never been confirmed.

## Installing it

**Outlook, Windows desktop.** Outlook's signature editor will not accept pasted
HTML. Either drop the `.htm` into `%APPDATA%\Microsoft\Signatures\` (create a
signature of the same name first, so Outlook makes the matching `.rtf` and
`.txt` alongside it), or open the `.htm` in a browser, select all, copy, and
paste into the editor — the second is lossier but needs no file access.

**New Outlook, and Outlook on the web.** Open the `.htm` in a browser, select
all, copy, paste into Settings → Mail → Compose and reply.

**Gmail.** Same: open in a browser, select all, copy, paste into Settings →
General → Signature. Gmail truncates long signatures behind a "..." — these are
short enough not to trip it.

**Apple Mail.** Paste into a signature, then **untick "Always match my default
message font"**, or Mail discards the styling.

## What will and will not survive

- **Every contact detail is live text, never part of an image.** Mail clients
  block images by default. With images off you lose the mark and the device
  strip; the name, role, address, number and link are all still there and still
  clickable. Do not "simplify" this by flattening the whole band into one PNG.
- **`letter-spacing` is ignored by Outlook's Word rendering engine**, so
  `MADRASAH · CONGREGATION` and `FOUNDER` sit tighter there than elsewhere.
  Nothing overflows, because the cell is wider than the tracked text needs.
- **Padding on a `div` is unreliable in the same engine**, which is why all the
  vertical spacing is spacer `<tr>`s with an explicit `height` rather than
  `padding-top`. If you edit these files, keep it that way.
- **Link colour** is set on the `<a>` *and* on a `<span>` inside it, because
  Outlook overrides the first and respects the second.
- **The card is dark, so `bgcolor` is load-bearing.** It is on every `<td>` as
  an attribute as well as in CSS. A client that drops both would leave ivory
  text on white and the signature would vanish; that is the one failure mode
  worth re-checking after any edit.

## Regenerating

The two PNGs are generated, not drawn by hand, for the reason recorded in
`CLAUDE.md`: the December retheme carried roughly 800 `var()` references at
once and left behind every asset that cannot read a CSS variable. These are two
more such assets. After any palette change, re-render them:

    node shot.js devices.src.html public/email/devices.png 304 88 3
    node shot.js mark.src.html     public/email/mark.png   100 60 2   # transparent

(Playwright, `deviceScaleFactor` as the last argument; the mark is captured with
`omitBackground: true`, the devices are not — their near-black ground is baked
in so they survive a client that strips the table background.)

The device screens are **abstract**: bars, dots and two gold times. No example
pupil data appears, and none should. At 118px wide a real screenshot is
unreadable anyway, and a drawn screen cannot leak a child's record.

**Mark weights go up as the mark gets smaller** — 6 on the TV at 22px, 7 on the
laptop at 17px, 8 on the phone at 15px — for the reason set out under "The logo"
in `CLAUDE.md`: a hairline does not survive being shrunk. A constant weight was
tried first and the phone's mark came out a blob.

## One thing it depicts that the product does not do

The mark sits at the top of all three screens. On the real product it does not:
`components/ui/powered-by.tsx` is a small **footer** credit, deliberately, because
a masjid's name carries the top of their screens and our credit carries the
bottom. These are generic illustrations rather than any masjid's actual screens,
which is why it was allowed to stand — but it is a departure, it was a
deliberate instruction on 22 December 2026, and it should not be copied onto a
surface that represents a real masjid's screen.
