"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { BrandMark } from "@/components/ui/brand-mark";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarRange,
  GraduationCap,
  MapPin,
  MonitorPlay,
  Smartphone,
  Volume2,
  VolumeX,
} from "lucide-react";

/* A slow drive into a courtyard, cut to the wheel, and then the house itself.

   THIS IS THE SUPPLIED ARRIVAL COMPONENT, KEPT TO ITS DESIGN AND LAYOUT, WITH
   MASJIDONE'S INFORMATION IN IT. The structure, the CSS, the typefaces, the
   pacing, the sound and the scrub are the component's own and are deliberately
   unchanged. Every line of copy, every still below the drive and every figure
   is MasjidOne's, and each one is bound by the content rules in CLAUDE.md:
   no price anywhere on a public page; no competitor named; no masjid named,
   and the furthest any copy goes is "a mosque in Bolton"; no social proof; the
   stills are interface previews and the note on the drive says so; compliance
   stays in the future tense; British English with the diacritics the rest of
   the site uses.

   Two claims in particular are kept on the right side of the line, because
   CLAUDE.md has been wrong about them in both directions before. The
   congregation side — prayer times, the app, the website, the screens, giving
   — runs every day, and saying so is defensible. The madrasah side is built
   and holds a full roll, but no register has been submitted on it, so it is
   never called running or in daily use. And nothing here states a reach: the
   app's pushes reach six devices, so "a congregation uses it" is not said.

   The film does not play. Its playhead is the scroll position, so the camera
   only moves while a hand moves, and stopping halfway through the gate leaves
   you standing in the gate. That is the whole point of scrubbing rather than
   autoplaying: an autoplaying clip runs on its own clock and the words over it
   are guesses about where the picture will be. Here the words and the picture
   share one number, so a line can be tied to the moment the pool opens up and
   it will still be tied to it on a slow phone.

   The number is eased before it reaches the video. A wheel arrives in notches,
   and a playhead glued to it steps from notch to notch; closing an eighth of
   the gap per frame turns the notches into a move. The same eased number
   drives the type, so picture and words travel together instead of the type
   running ahead.

   Seeks are asked for in whole frames. The film has 24 of them a second, a
   time between two of them shows nothing new, and asking for it only keeps
   the decoder busy; so the target is rounded to the middle of a frame and a
   seek is only asked for when the scroll has reached another one, and only
   once the previous seek has landed. Every new seek cancels the one in
   flight, and a decoder asked sixty times a second never gets to show a
   frame at all. Nothing is asked for before the browser has read how long
   the film is (readyState 1).

   The files are encoded for this, not for playing: a full picture every
   quarter of a second instead of every second. A decoder can only start from
   a full picture, so every seek first goes back to the last one and works
   forward from there. This is also why the film below is the supplied one
   rather than the site's own: public/media/how-masjidone-works.mp4 carries a
   keyframe every 7.86 seconds — measured — which is up to 250 frames of
   decode for a single step of the wheel, and re-encoding it for scrub roughly
   triples a 9.6 MB file.

   One animation frame writes everything on the drive: the playhead, the zoom
   on the last frame, the scenes of type, the dusk veil and the arrow in the
   button. Nothing it writes is animated by CSS as well. A CSS animation with
   a fill mode sits above an inline style for ever, so a loop writing
   transform into an element that also has a keyframe entrance writes into a
   property nothing reads any more. The two keyframes in the file therefore
   only touch what the loop never does: the ring inside the button, and the
   inner span of each piece that is already there on arrival.

   The drive does not stop at a hard edge. A frame that simply ends leaves its
   lower border as a straight cut against whatever follows. So the picture
   hands over to the page instead: in the last stretch the near black of the
   two sections below rises into it from underneath, and the sections
   continue on that same black, the way a room goes on after the lights
   outside it are off.

   The sound is off until the switch in the bar is pressed, and is fetched
   only then. The files are under the same mirror as the film.

   THE EXTERNAL ORIGIN IS DECLARED. The film, its poster and the sound all come
   from one mirror, and `lib/security-policy.ts` lists it in media-src, img-src
   and connect-src. Adding an origin anywhere else is the thing that breaks:
   the policy is a meta tag, so a blocked fetch fails at runtime in a console
   nobody has open. See the browser-hardening rules in CLAUDE.md. */

/* Two sizes of one take, each in two encodes. A wide window gets the 1920
   wide pair, everything else the 1280 wide one, which is plenty for a phone
   and half the download. Within a size the first encode a browser
   understands is the one it loads, so most of them take the smaller file and
   the rest fall through to the one every browser can play. A browser that
   ignores the media condition simply takes the large pair. */
/* Declared here rather than further down because the film and poster paths
   below interpolate it, and a const is unreachable until its own line. */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/* SELF-HOSTED SINCE 1 JANUARY 2027. These were four files on cdn.21st.dev --
   the only third-party origin the site had left, and it was carrying the one
   asset the whole opening depends on. A CDN we do not control, holding our
   hero, with nothing in CI that would notice a purge.

   They are now two files in public/media/, re-encoded from the supplied takes
   with the scrub recipe in CLAUDE.md. What that bought, measured:

     1080p  7.82 MB -> 4.25 MB   SSIM 0.977
      720p  5.14 MB -> 2.39 MB   SSIM 0.968

   The saving is NOT from the keyframe interval, and anyone repeating this
   should know that before spending an afternoon on it. The supplied takes were
   all-intra -- every frame a keyframe, 0.042s apart -- so the obvious theory
   was that -g 6 would pay for itself. It does not: re-encoding at the same CRF
   gave 5.14 -> 4.46 MB, a rounding error. This footage is dusk water and
   foliage, which is exactly the case CLAUDE.md warns costs far more than a
   screen recording. The saving is CRF 28, and the quality figures above are
   why that is safe rather than a guess.

   The keyframes still land at exactly 0.250s (32 across 7.96s), so the film
   scrubs as it did: six frames of decode per seek.

   WEBM IS GONE, and the note below about source order with it. h264 plays in
   every browser this site supports, so one format serves all of them and the
   ordering bug that note describes cannot recur. */
const FILM_1080 = `${BASE}/media/arrival-1080.mp4`;
const FILM_720 = `${BASE}/media/arrival-720.mp4`;
const WIDE = "(min-width: 1000px)";
const POSTER = `${BASE}/media/arrival-poster.webp`;
/* H.264 first: every phone decodes it in hardware, which is what makes a
   seek land quickly. A browser without it falls through to the WebM. */
const H264_LARGE = 'video/mp4; codecs="avc1.640032"';
const H264 = 'video/mp4; codecs="avc1.64001f"';

const DEMO = `${BASE}/request-a-demo/`;
const img = (file: string) => `${BASE}/devices/${file}`;

const NAV = { brand: "MasjidOne", number: "/ 01", place: "Greater Manchester" };

/* The product thesis, a line at a time. Content rule 2: never claim that no
   competitor does the whole mosque, because several do the congregation side.
   The defensible claim is narrower and it is this one. */
const STATEMENT = ["One record", "of the same", "family."];

/* The facts of the place belong to the page after the film, not to the
   film: over the picture they read as an interface laid on a scene that
   needs none. Each gets the one sign that says what kind of fact it is.

   No price here, and none anywhere else on this page. Content rule 3 took
   every figure off the public site on 27 November 2026; a figure put back
   is a commercial decision for the founder, and it would have to change
   components/structured-data.tsx in the same commit. */
const FACTS = [
  { title: "Built in", value: "Greater Manchester", Icon: MapPin },
  { title: "Setting up", value: "One weekend", Icon: CalendarRange },
  { title: "Delivered", value: "Five products", Icon: Building2 },
] as const;

/* Each headline leans on one word in italics: the thing the sentence is
   about. One word, so it reads as emphasis and not as a second typeface. The
   full stop goes with it: an upright stop after an italic letter keeps its
   own side bearing and stands apart from the word. */
const HOUSE = {
  kicker: "The platform",
  title: { before: "Built around one record of the same ", italic: "family." },
  text: "MasjidOne is made in Greater Manchester. Prayer times, the congregation app, the managed website, the hall screens and giving run every day in a masjid here. The madrasah portal — registers, fees, Hifz and parent access — is built on that same record, and already holds a full roll.",
};

const STAY = {
  kicker: "Request a demo",
  title: { before: "We open the real system, not a ", italic: "slide deck." },
  cta: "Request a demo",
};

/* Interface previews from the system itself, so the things below the drive
   are the things a committee would actually be looking at. Content rule 8:
   these are previews rather than photographs of a running masjid, every
   figure in them is example data, and content rule 5 forbids naming the
   masjid they were built for. */
const ROOMS = [
  {
    image: img("hall-screen.webp"),
    alt: "A prayer hall screen showing today's beginning and jamāʿah times with the next jamāʿah marked",
    Icon: MonitorPlay,
    art: "Live today",
    title: "The masjid",
    text: "The masjid's own timetable on unlimited screens, the app and the website, entered once and changed in one place.",
  },
  {
    image: img("admin-register.webp"),
    alt: "The madrasah register for one class, marked for the evening",
    Icon: GraduationCap,
    art: "Built",
    title: "The madrasah",
    text: "Registers drafted, submitted and locked. Fees charged per family rather than per child, with balances and reminders.",
  },
  {
    image: img("app-parent.webp"),
    alt: "A parent's view in the app: their own child's attendance, progress and fee",
    Icon: Smartphone,
    art: "The join",
    title: "The family",
    text: "A parent opens the app they already have for jamāʿah times and finds their own child in it. No second app to install.",
  },
] as const;

/* When each piece arrives and when it leaves, as a share of the drive.

   Written out rather than computed, because the pacing is the design: the
   opening holds for a sixth of the way; the arrival note stands at the gate
   while the camera all but stops there; the three lines at the pool come in
   one after the other and each stays when the next arrives, then all three
   are held together for a long stretch and leave as one; the close comes in
   over the last of the pool and stays. In between, three stretches carry no
   type at all: the drive down to the gate, the arch, and the water. Every
   exit takes half as long again as the entrance did, so a line is let go of
   rather than pulled away.

   The bar and the opening line are there on arrival; their entrance is a
   keyframe on the first load, not a stretch of scroll nobody has made. */
type Beat = { enter: readonly [number, number]; exit: readonly [number, number] };

const SHOWN = [-1, -0.5] as const;
const NEVER = [2, 2] as const;

const BEATS = {
  nav: { enter: SHOWN, exit: NEVER },
  kicker: { enter: SHOWN, exit: [0.16, 0.205] },
  title: { enter: SHOWN, exit: [0.168, 0.22] },
  noteNumber: { enter: [0.315, 0.345], exit: [0.405, 0.45] },
  noteText: { enter: [0.322, 0.355], exit: [0.41, 0.458] },
  row1: { enter: [0.545, 0.57], exit: [0.71, 0.748] },
  row2: { enter: [0.57, 0.595], exit: [0.71, 0.748] },
  row3: { enter: [0.595, 0.62], exit: [0.71, 0.748] },
  brand: { enter: [0.55, 0.575], exit: [0.71, 0.748] },
  kicker2: { enter: [0.845, 0.87], exit: NEVER },
  title2: { enter: [0.852, 0.885], exit: NEVER },
  cta: { enter: [0.875, 0.905], exit: NEVER },
} satisfies Record<string, Beat>;

type Name = keyof typeof BEATS;

/** Frames a second in the film; seeks are asked for in whole frames. */
const FRAME_RATE = 24;
/** Seconds into the take where the camera is held: a frame short of the end,
    because seeking onto the very last one fires `ended`, and some browsers
    then show the first. */
const HALT = 7.89;

/* Scroll progress against film seconds. The flat stretches are where a line
   is read; the steep ones are where the camera travels and nothing is
   written. */
const TRAVEL: readonly (readonly [number, number])[] = [
  [0, 0],
  [0.2, 1.15], // over the grounds, under the opening line
  [0.32, 2.45], // down towards the gate, film only
  [0.44, 2.85], // at the gate, all but still, under the arrival note
  [0.54, 4.1], // through the arch, film and sound only
  [0.74, 5.48], // along the pool, slowly, while the statement gathers and holds
  [0.84, 6.87], // the water and the fountain, film only
  [0.95, HALT], // slowing into the held frame, under the close
];
/** Where the film is held and the zoom takes over. */
const FILM_END = TRAVEL[TRAVEL.length - 1][0];

/* Tangents for a monotone cubic through TRAVEL, worked out once. A straight
   line between the points would change speed with a jolt at every point;
   this keeps the speed continuous and never runs backwards. */
const TANGENTS = (() => {
  const n = TRAVEL.length;
  const d: number[] = [];
  for (let i = 0; i < n - 1; i += 1) {
    d.push((TRAVEL[i + 1][1] - TRAVEL[i][1]) / (TRAVEL[i + 1][0] - TRAVEL[i][0]));
  }
  const m = new Array<number>(n);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i += 1) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i += 1) {
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const q = a * a + b * b;
    if (q > 9) {
      const t = 3 / Math.sqrt(q);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  return m;
})();

/** The film second for a share of the drive. */
const filmTime = (p: number) => {
  if (p >= FILM_END) return HALT;
  let i = 0;
  while (i < TRAVEL.length - 2 && p > TRAVEL[i + 1][0]) i += 1;
  const [x0, y0] = TRAVEL[i];
  const [x1, y1] = TRAVEL[i + 1];
  const h = x1 - x0;
  const t = Math.min(1, Math.max(0, (p - x0) / h));
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    (2 * t3 - 3 * t2 + 1) * y0 +
    (t3 - 2 * t2 + t) * h * TANGENTS[i] +
    (-2 * t3 + 3 * t2) * y1 +
    (t3 - t2) * h * TANGENTS[i + 1]
  );
};

/** How far the last frame has grown by the time it has left the window, and
    how many pixels it lifts on the way. */
const ZOOM = 0.055;
const HUB = 4;

/* A stop less light on the whole picture wherever the type stands in the
   middle. Centred type sits on the brightest part of a symmetrical building:
   the lit arch, the lanterns and their reflections all line up on the axis.
   A patch behind the words would travel with them and read as a fault, so the
   frame loses light evenly instead, the way dusk would. */
const DUSK: (Beat & { coverage: number })[] = [
  { enter: [0.29, 0.33], exit: [0.44, 0.49], coverage: 0.2 },
  { enter: [0.8, 0.87], exit: NEVER, coverage: 0.34 },
];

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);

/** Slow at the end, the way a thing settling into place stops. */
const arrive = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3));
/** Slow at the start, the way a thing leaving picks up. */
const walk = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
/** The zoom starts at a pace and slows to a quarter of it, but never to
    nothing: a picture that stops growing while it is still on screen reads
    as a video that has ended, and this one is meant to still be moving when
    it is gone. */
const driveOn = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * (1.6 - 0.6 * t));

/* The sound of the place, off until somebody asks for it. Five loops and a
   handful of single sounds, mixed by the film's own clock. The loops are
   plain buffers, not <audio> elements: a buffer loops to the sample, an
   element leaves a gap at every turn. Nothing is fetched before the first
   click.

   THE SOUND IS A MASJID, NOT A GARDEN, and it is ours rather than borrowed.
   The section arrived with a palace rig -- birds, a fountain, a peacock -- and
   those five loops and three singles were replaced on 21 December 2026 with a
   prayer hall, a courtyard, an ablution fountain, a madrasah heard through a
   door and a distant town. The mix below is the *same* rig: same five slots,
   same routing, same curves, same triggers. Only what each slot carries
   changed, so a track here lines up one-for-one with the palace track it
   replaced and the ceilings in TIP are the supplied ones.

   SELF-HOSTED, AND THAT IS WHY connect-src NO LONGER NAMES A CDN. These files
   live in public/audio/, so nothing is fetched cross-origin to play them. The
   film and poster followed them home on 1 January 2027, which retired the
   third-party origin altogether -- lib/security-policy.ts no longer has a
   MEDIA_CDN constant to name in any directive.

   EACH FILE WAS LOUDNESS-MATCHED to the palace track it replaces (-21 to
   -27 LUFS), because TIP and KLANG were tuned against those levels. Replacing
   one without matching its loudness will silently unbalance the whole mix.

   THE HALL BED WAS DARKENED ON 21 DECEMBER, hours after it shipped, because
   it hissed. The first take put 2-8 kHz only 0.8 dB below the 400 Hz-2 kHz
   body -- the brightest thing in the mix, where the palace room it replaced
   sat 4.2 dB down and the courtyard 15 dB down -- and bright flat noise on
   the one layer that bypasses the lowpass is heard as tape hiss, not as a
   room. Two 2-pole lowpasses at 2.5 kHz took it to 7.8 dB down, which is
   physically right as well as quieter: carpet absorbs more the higher you
   go. A slow 1.5 dB drift was added at the same time, because static noise
   is the other half of why a bed reads as a generator rather than a space.
   The net at the ear is 5 dB less in the hiss band and 2 dB more body.
   If it is ever rebuilt, keep both: darkening alone still leaves it static,
   and drifting alone still leaves it bright. */
const SOUND = {
  hall: `${BASE}/audio/hall.mp3`,
  courtyard: `${BASE}/audio/courtyard.mp3`,
  ablution: `${BASE}/audio/ablution.mp3`,
  /* Children chanting the qāʿidah -- alif, bā, tā -- after a teacher, heard
     along a corridor. NOT recitation, and that is a decision rather than a
     limitation: see the note on this in CLAUDE.md before replacing it. */
  madrasah: `${BASE}/audio/madrasah.mp3`,
  town: `${BASE}/audio/town.mp3`,
} as const;
/** A few unhurried steps on the carpet, somewhere in the hall. */
const STEPS = [`${BASE}/audio/steps.mp3`] as const;
/** A door at the far end of a corridor. Rare on purpose: heard once it is
    part of the place, heard every few seconds it is a sound effect. */
const DOOR = `${BASE}/audio/door.mp3`;
/** Air moving through the stone arch, once, as the camera passes under it. */
const ARCH = `${BASE}/audio/arch.mp3`;
/** The call to prayer, heard across the town as the film opens, handing over
    to the madrasah as the camera reaches the gate.

    IT IS NOT IN `SOUND`, DELIBERATELY. Everything in there is a loop; this is
    a call, and a call that loops is not a call. It gets its own gain node and
    its own non-looping source, started by `adhan()` the way `gate()` starts
    the arch, and re-armed whenever the scroll leaves the opening -- so coming
    back to the top of the page hears it again rather than hearing silence
    where it used to be. Its gain is driven from KLANG like any other layer. */
const ADHAN = `${BASE}/audio/adhan.mp3`;
/** The film second by which the call must be armed again. Comfortably past
    the arch, so crossing back and forth at the gate cannot retrigger it. */
const ADHAN_REARM = 3.6;
/** Loud at the top of the page, which is the one place it plays. */
const TIP_ADHAN = 0.9;
/** The film second the camera enters the arch. The air takes a second and a
    half to swell, so it peaks while the stone is on both sides. */
const GATE_TIME = 2.8;
/** How loud each loop may get at most. Four are the palace rig's own ceilings,
    which is only safe because every file was matched to the loudness of the
    one it replaced.

    TWO HAVE MOVED. The madrasah went 0.3 -> 0.48 when it became the layer the
    opening is built around rather than a texture under the fountain: at 0.3 it
    was audible only if you knew to listen for it.

    THE HALL WENT 0.75 -> 0.62, because it hissed. Not an
    arbitrary trim: the palace `room` it replaced was an interior with events
    in it, and a listener's ear latches onto events rather than onto the bed,
    so 0.75 was tuned for a track that could carry it. A flat synthesised bed
    at the same ceiling cannot. The timbre was fixed in the same change -- see
    the note on SOUND -- and this is the margin on top of it. */
const TIP = { courtyard: 0.9, ablution: 0.45, madrasah: 0.48, hall: 0.62, town: 0.32 } as const;

type Track = keyof typeof SOUND;
type Mix = Record<Track, number> & { muffled: number; adhan: number };

type Anlage = {
  set: (m: Mix) => void;
  gate: () => void;
  /** Starts the call. Returns whether it actually began, so the caller only
      spends its one shot when the sound is on and the buffer has arrived. */
  adhan: () => boolean;
  toggle: (soundOn: boolean) => void;
  setVisible: (yes: boolean) => void;
  close: () => void;
};

/** Where a decoded loop really starts and ends. An mp3 decoder may leave a
    few milliseconds of silence at either end, and a loop that plays them
    stutters once per turn. */
const bounds = (b: AudioBuffer) => {
  const d = b.getChannelData(0);
  let a = 0;
  while (a < Math.min(d.length, 6000) && Math.abs(d[a]) < 1e-4) a += 1;
  let e = d.length - 1;
  while (e > d.length - 6000 && e > a && Math.abs(d[e]) < 1e-4) e -= 1;
  return [a / b.sampleRate, (e + 1) / b.sampleRate] as const;
};

const buildSound = (): Anlage | null => {
  const Ctx =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  const ctx = new Ctx();
  const sum = ctx.createGain();
  sum.gain.value = 0;
  sum.connect(ctx.destination);
  // Everything outside goes through one filter, so stone and a closed door
  // take the top off the courtyard, the fountain and the madrasah together.
  const muffled = ctx.createBiquadFilter();
  muffled.type = "lowpass";
  muffled.frequency.value = 16000;
  muffled.Q.value = 0.4;
  muffled.connect(sum);
  const tracks: Record<Track, GainNode> = {
    courtyard: ctx.createGain(),
    ablution: ctx.createGain(),
    madrasah: ctx.createGain(),
    hall: ctx.createGain(),
    town: ctx.createGain(),
  };
  // The call comes from outside and across distance, so it takes the same
  // filter the courtyard does.
  const adhanGain = ctx.createGain();
  adhanGain.gain.value = 0;
  adhanGain.connect(muffled);

  tracks.courtyard.connect(muffled);
  tracks.ablution.connect(muffled);
  tracks.madrasah.connect(muffled);
  tracks.town.connect(muffled);
  // The hall is the one interior, so it bypasses the filter: walls do not
  // muffle the room you are standing in.
  tracks.hall.connect(sum);
  for (const g of Object.values(tracks)) g.gain.value = 0;

  let calls: AudioBuffer[] = [];
  let soundOn = false;
  let onScreen = true;
  let doorShut: AudioBuffer | null = null;
  let air: AudioBuffer | null = null;
  let adhanBuffer: AudioBuffer | null = null;
  let nextCall = 0;
  let nextDoor = 0;
  let sleep = 0;
  const alt: Mix = { courtyard: -1, ablution: -1, madrasah: -1, hall: -1, town: -1, muffled: -1, adhan: -1 };

  const loadBuffer = async (url: string) => {
    const reply = await fetch(url);
    return ctx.decodeAudioData(await reply.arrayBuffer());
  };
  void Promise.all([...Object.values(SOUND), ...STEPS, DOOR, ARCH, ADHAN].map(loadBuffer))
    .then((puffer) => {
      (Object.keys(SOUND) as Track[]).forEach((track, i) => {
        const b = puffer[i];
        const [a, e] = bounds(b);
        const q = ctx.createBufferSource();
        q.buffer = b;
        q.loop = true;
        q.loopStart = a;
        q.loopEnd = e;
        q.connect(tracks[track]);
        // Each loop starts somewhere else, so their turns never line up.
        q.start(0, a + Math.random() * (e - a));
      });
      // The tail of the array is DOOR, ARCH, ADHAN in that order, so the
      // single sounds are counted from the end. Add another and fix both ends.
      calls = puffer.slice(Object.keys(SOUND).length, -3);
      doorShut = puffer[puffer.length - 3];
      air = puffer[puffer.length - 2];
      adhanBuffer = puffer[puffer.length - 1];
    })
    .catch(() => {});

  const updateLevel = () => {
    const loud = soundOn && onScreen;
    window.clearTimeout(sleep);
    if (loud && ctx.state !== "running") void ctx.resume();
    sum.gain.setTargetAtTime(loud ? 1 : 0, ctx.currentTime, loud ? 0.6 : 0.2);
    // Once it is quiet the context is put to sleep, so a page left open
    // with the sound switched on costs nothing while it is scrolled away.
    if (!loud) sleep = window.setTimeout(() => void ctx.suspend(), 1200);
  };

  const call = (strength: number, b = calls[Math.floor(Math.random() * calls.length)]) => {
    if (!b) return;
    const q = ctx.createBufferSource();
    q.buffer = b;
    q.playbackRate.value = 0.93 + Math.random() * 0.14;
    const g = ctx.createGain();
    g.gain.value = (0.3 + Math.random() * 0.35) * strength;
    q.connect(g);
    if (typeof ctx.createStereoPanner === "function") {
      const side = ctx.createStereoPanner();
      side.pan.value = (Math.random() * 2 - 1) * 0.75;
      g.connect(side);
      side.connect(muffled);
    } else {
      g.connect(muffled);
    }
    q.start();
  };

  return {
    set(m) {
      if (!soundOn || ctx.state !== "running") return;
      const current = ctx.currentTime;
      for (const track of Object.keys(SOUND) as Track[]) {
        if (Math.abs(m[track] - alt[track]) < 0.01) continue;
        alt[track] = m[track];
        tracks[track].gain.setTargetAtTime(m[track] * TIP[track], current, 0.35);
      }
      if (Math.abs(m.adhan - alt.adhan) >= 0.01) {
        alt.adhan = m.adhan;
        adhanGain.gain.setTargetAtTime(m.adhan * TIP_ADHAN, current, 0.35);
      }
      if (Math.abs(m.muffled - alt.muffled) >= 0.01) {
        alt.muffled = m.muffled;
        // From open air to behind glass on a log scale, the way it is heard.
        muffled.frequency.setTargetAtTime(16000 * Math.pow(900 / 16000, m.muffled), current, 0.35);
      }
      const clock = performance.now();
      // Footsteps belong to the hall, so they start once the hall does --
      // about four film seconds in -- and are spaced further apart than the
      // palace's birdcalls were, because a footfall every few seconds reads
      // as somebody pacing rather than as a building in use.
      if (calls.length && m.hall > 0.35 && clock > nextCall) {
        if (nextCall) call(m.hall);
        nextCall = clock + 6000 + Math.random() * 9000;
      }
      // Once the courtyard is reached, and never soon after the last one.
      if (doorShut && m.ablution > 0.4 && clock > nextDoor) {
        if (nextDoor) call(0.55, doorShut);
        nextDoor = clock + 16000 + Math.random() * 20000;
      }
    },
    adhan() {
      if (!soundOn || !adhanBuffer || ctx.state !== "running") return false;
      const q = ctx.createBufferSource();
      q.buffer = adhanBuffer;
      q.connect(adhanGain);
      q.start();
      return true;
    },
    gate() {
      if (!soundOn || !air || ctx.state !== "running") return;
      // Straight to the sum, past the filter: this is the arch itself.
      const q = ctx.createBufferSource();
      q.buffer = air;
      const g = ctx.createGain();
      g.gain.value = 0.7;
      q.connect(g);
      g.connect(sum);
      q.start();
    },
    toggle(yes) {
      soundOn = yes;
      updateLevel();
    },
    setVisible(yes) {
      onScreen = yes;
      updateLevel();
    },
    close() {
      window.clearTimeout(sleep);
      void ctx.close();
    },
  };
};

/** A piecewise line through [position, value] pairs, eased per piece. */
const curve = (points: readonly (readonly [number, number])[], u: number) => {
  if (u <= points[0][0]) return points[0][1];
  for (let i = 0; i < points.length - 1; i += 1) {
    const [x0, y0] = points[i];
    const [x1, y1] = points[i + 1];
    if (u <= x1) return y0 + (y1 - y0) * walk((u - x0) / (x1 - x0));
  }
  return points[points.length - 1][1];
};

/* The mix along the film, in film seconds. */
const KLANG = {
  ablution: [
    [2.5, 0],
    [4, 0.55],
    [5.25, 0.9],
    [7.9, 1],
  ],
  courtyard: [
    [0, 1],
    [2.65, 0.85],
    [4.4, 0.45],
    [7.9, 0.35],
  ],
  /* THE OPENING IS A CALL TO PRAYER THAT BECOMES A MADRASAH. The two curves
     below are one gesture and must be read together: the call holds over the
     grounds and through the opening line, then gives way across the arch,
     while the children come up to meet it. They cross at the gate -- 2.85s,
     the same film second the stone closes over the camera and GATE_TIME fires
     the air through it. Film seconds, so read both against TRAVEL.

     Changing one without the other leaves either a gap or a muddle in the
     middle. If the call is ever re-cut, check that it still carries to 1.6s
     at full, because that is where the opening line is read. */
  adhan: [
    [0, 1],
    [1.6, 1],
    [2.85, 0.5],
    [3.9, 0],
  ],
  madrasah: [
    [0, 0],
    [1.6, 0.14],
    [2.85, 0.5],
    [4.4, 0.9],
    [5.25, 1],
  ],
  hall: [
    [0, 0.15],
    [3.5, 0.2],
    [5.25, 0.55],
  ],
  town: [
    [4.4, 0],
    [5.9, 0.7],
    [7.9, 1],
  ],
  muffled: [
    [2.6, 0],
    [3.2, 0.45],
    [3.9, 0],
  ],
} as const;

const STILE = `
.arrival-palace-scroll {
  --aps-grotesk: "Albert Sans", ui-sans-serif, system-ui, sans-serif;
  --aps-serif: "Instrument Serif", ui-serif, Georgia, serif;
  --aps-elfenbein: #f3ebe0;
  --aps-gold: #c9a468;
  --aps-nacht: #0a0705;
  /* The near black the drive hands over to. A neutral grey with the smallest
     lean towards warm, so it sits next to a dusk picture without turning
     brown, and next to ivory type without turning blue. */
  --aps-base: #141312;
  --aps-base-high: #1d1c1a;
  --aps-text-soft: rgba(243, 235, 224, 0.64);
  position: relative;
  width: 100%;
  background: var(--aps-base);
  color: var(--aps-elfenbein);
  font-family: var(--aps-grotesk);
  /* The grain is layered over everything inside; this keeps its layer from
     reaching into the page around the section. */
  isolation: isolate;
}
.arrival-palace-scroll *,
.arrival-palace-scroll *::before,
.arrival-palace-scroll *::after { box-sizing: border-box; }

/* The stretch of page the drive is scrubbed along. */
.arrival-palace-scroll .aps-segment {
  position: relative;
  height: 700svh;
  background: var(--aps-base);
  color: var(--aps-elfenbein);
  isolation: isolate;
}

.arrival-palace-scroll .aps-frame {
  position: sticky;
  top: 0;
  z-index: 1;
  width: 100%;
  height: 100svh;
  overflow: hidden;
}

/* Exactly the frame, no extra zoom while the film runs: cover already
   enlarges the film on every screen wider than its file, and any scale on
   top only adds softness. The zoom at the end grows from the door in the
   middle arch, the point the camera was driving at. */
.arrival-palace-scroll .aps-film {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform-origin: 50% 52%;
  pointer-events: none;
  user-select: none;
}

/* Three washes along three edges, and nothing across the middle. */
.arrival-palace-scroll .aps-veil {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    /* DEEPENED AND LENGTHENED, 21 December 2026. The supplied wash was tuned
       for type that sits low in the frame. The bar and the opening kicker sit
       at the very top, where this film is a pale dusk sky, and they measured
       1.49:1 to 2.96:1 against it -- unreadable, and nothing a weight change
       would have fixed.

       Carrying them on the wash alone would have meant about 45% black across
       the whole top third, which flattens the sunset, and the sunset is the
       best thing in the opening frame. So this takes the top to 0.52 and
       reaches to 46% rather than 36%, and the type does the rest with a tight
       shadow of its own -- the way a title over picture has always been done.
       Still a curve rather than two ramps: a ramp that changes slope halfway
       leaves a visible step on a bright sky, because the eye finds the kink
       even where the values are smooth. */
    linear-gradient(
      to bottom,
      rgba(10, 7, 5, 0.62) 0%,
      rgba(10, 7, 5, 0.575) 5.75%,
      rgba(10, 7, 5, 0.515) 11.5%,
      rgba(10, 7, 5, 0.448) 17.25%,
      rgba(10, 7, 5, 0.375) 23%,
      rgba(10, 7, 5, 0.3) 28.75%,
      rgba(10, 7, 5, 0.228) 34.5%,
      rgba(10, 7, 5, 0.162) 40.25%,
      rgba(10, 7, 5, 0.105) 46%,
      rgba(10, 7, 5, 0.06) 51.75%,
      rgba(10, 7, 5, 0.028) 57.5%,
      rgba(10, 7, 5, 0.008) 63.25%,
      rgba(10, 7, 5, 0) 69%
    ),
    linear-gradient(
      to top,
      rgba(10, 7, 5, 0.6) 0%,
      rgba(10, 7, 5, 0.46) 5.5%,
      rgba(10, 7, 5, 0.34) 11%,
      rgba(10, 7, 5, 0.235) 16.5%,
      rgba(10, 7, 5, 0.15) 22%,
      rgba(10, 7, 5, 0.084) 27.5%,
      rgba(10, 7, 5, 0.038) 33%,
      rgba(10, 7, 5, 0.01) 38.5%,
      rgba(10, 7, 5, 0) 44%
    ),
    linear-gradient(
      to right,
      rgba(10, 7, 5, 0.4) 0%,
      rgba(10, 7, 5, 0.306) 6%,
      rgba(10, 7, 5, 0.225) 12%,
      rgba(10, 7, 5, 0.156) 18%,
      rgba(10, 7, 5, 0.1) 24%,
      rgba(10, 7, 5, 0.056) 30%,
      rgba(10, 7, 5, 0.025) 36%,
      rgba(10, 7, 5, 0.006) 42%,
      rgba(10, 7, 5, 0) 48%
    );
}

.arrival-palace-scroll .aps-dusk {
  position: absolute;
  inset: 0;
  background: var(--aps-nacht);
  opacity: 0;
  pointer-events: none;
}

/* Fine grain over the film and over the black below it. One layer for the
   whole section, pinned to the window: over the film it stays put the way the
   film does, it sits outside the film so the zoom at the end does not blow it
   up, and it runs on across the handover without a seam. */
.arrival-palace-scroll .aps-grain-track {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
}
.arrival-palace-scroll .aps-grain {
  position: sticky;
  top: 0;
  width: 100%;
  /* The large viewport, so a phone whose toolbar has slid away still has
     grain down to the bottom edge. */
  height: 100vh;
  height: 100lvh;
  background-repeat: repeat;
  image-rendering: pixelated;
}

/* The black rising into the picture. */
.arrival-palace-scroll .aps-outro {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  height: 56svh;
  pointer-events: none;
  background: linear-gradient(
    to bottom,
    rgba(20, 19, 18, 0) 0%,
    rgba(20, 19, 18, 0.002) 5.88%,
    rgba(20, 19, 18, 0.016) 11.75%,
    rgba(20, 19, 18, 0.049) 17.63%,
    rgba(20, 19, 18, 0.104) 23.5%,
    rgba(20, 19, 18, 0.18) 29.38%,
    rgba(20, 19, 18, 0.275) 35.25%,
    rgba(20, 19, 18, 0.384) 41.13%,
    rgba(20, 19, 18, 0.5) 47%,
    rgba(20, 19, 18, 0.616) 52.88%,
    rgba(20, 19, 18, 0.725) 58.75%,
    rgba(20, 19, 18, 0.82) 64.63%,
    rgba(20, 19, 18, 0.896) 70.5%,
    rgba(20, 19, 18, 0.951) 76.38%,
    rgba(20, 19, 18, 0.984) 82.25%,
    rgba(20, 19, 18, 0.998) 88.13%,
    rgb(20, 19, 18) 94%,
    rgb(20, 19, 18) 100%
  );
}
.arrival-palace-scroll .aps-outro::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  height: 4px;
  background: var(--aps-base);
}

/* --- Navigation -------------------------------------------------------- */

.arrival-palace-scroll .aps-nav {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 18px;
  padding: 28px 6vw;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--aps-elfenbein);
  /* Separation from the picture without a panel behind the words. A panel
     would travel with them and read as a fault; a shadow is what a title
     over film has. Tight and low-opacity, so it reads as weight rather than
     as a glow. */
  text-shadow: 0 1px 2px rgba(10, 7, 5, 0.62), 0 0 12px rgba(10, 7, 5, 0.45);
}
.arrival-palace-scroll .aps-nav-mark {
  width: 1.9em;
  height: auto;
  flex: none;
  /* Optically centred on the cap height rather than the line box: the mark's
     baseline rule sits lower than the letters' baseline. */
  margin-bottom: -0.15em;
}
.arrival-palace-scroll .aps-nav-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.85em;
}
.arrival-palace-scroll .aps-nav a {
  color: inherit;
  text-decoration: none;
  transition: color 0.45s ease;
}
.arrival-palace-scroll .aps-nav a:hover,
.arrival-palace-scroll .aps-nav a:focus-visible { color: var(--aps-elfenbein); }
.arrival-palace-scroll .aps-nav-place { text-align: center; }
.arrival-palace-scroll .aps-nav-menue { justify-self: end; }
.arrival-palace-scroll .aps-sound {
  display: inline-flex;
  align-items: center;
  gap: 0.9em;
  margin: -8px;
  padding: 8px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  text-transform: inherit;
  cursor: pointer;
  transition: color 0.45s ease;
}
.arrival-palace-scroll .aps-sound:hover,
.arrival-palace-scroll .aps-sound:focus-visible { color: var(--aps-elfenbein); }
.arrival-palace-scroll .aps-sound:focus-visible { outline: 1px solid currentColor; outline-offset: 2px; }
/* Before the sound has ever been on, the switch says why it is there, and
   its arrow leans a little further towards the hand when it is near. */
.arrival-palace-scroll .aps-sound-arrow { transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1); }
.arrival-palace-scroll .aps-sound:hover .aps-sound-arrow,
.arrival-palace-scroll .aps-sound:focus-visible .aps-sound-arrow { transform: translate(2px, -2px); }
.arrival-palace-scroll .aps-nav-brand i {
  font-style: normal;
  margin-left: 0.15em;
  color: rgba(243, 235, 224, 0.62);
}

/* What is already there on arrival comes in once, on load, by a keyframe on
   an inner element. */
.arrival-palace-scroll .aps-nav > * { animation: aps-rein 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both; }
.arrival-palace-scroll .aps-rein {
  display: inline-block;
  animation: aps-rein 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.45s both;
}
.arrival-palace-scroll .aps-title .aps-rein { animation-delay: 0.65s; }
@keyframes aps-rein {
  from { opacity: 0; transform: translate3d(0, 14px, 0); }
  to { opacity: 1; transform: none; }
}

/* --- The stage --------------------------------------------------------- */

.arrival-palace-scroll .aps-stage {
  position: absolute;
  inset: 0;
  z-index: 6;
  pointer-events: none;
}
.arrival-palace-scroll .aps-stage > * { position: absolute; }

/* Was 10.5px at 500 and 70% ivory, which measured 1.49:1 on the sky behind
   it. Up a size and a weight, at full strength, with the same shadow the bar
   carries. The tracking comes in a little as the size goes up: 0.34em at
   13px is wider than the line needs and would have pushed the opening line
   out on a narrow screen. */
.arrival-palace-scroll .aps-kicker {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--aps-elfenbein);
  text-shadow:
    0 1px 2px rgba(10, 7, 5, 0.85),
    0 0 7px rgba(10, 7, 5, 0.7),
    0 0 20px rgba(10, 7, 5, 0.5);
}
/* The two headlines are italic and the statement at the pool is not. Same
   family, two voices: a headline announces, the statement is thought rather
   than said, and the upright cut is the quieter of the two. */
.arrival-palace-scroll .aps-title {
  margin: 0.42em 0 0;
  font-family: var(--aps-serif);
  font-style: italic;
  font-weight: 400;
  font-size: clamp(52px, 8.4vw, 124px);
  max-width: 8ch;
  line-height: 0.94;
  letter-spacing: -0.012em;
  color: var(--aps-elfenbein);
}

/* Left of centre while the camera is still driving at the gate: the arch it
   is heading for sits dead centre, and a headline across it would hide the
   one thing the move is about. */
.arrival-palace-scroll .aps-opening {
  left: 6vw;
  right: 6vw;
  top: 33svh;
}

/* Centred and low, under the arch. */
.arrival-palace-scroll .aps-note {
  left: 6vw;
  right: 6vw;
  bottom: 12svh;
  text-align: center;
}
.arrival-palace-scroll .aps-note-number {
  margin: 0;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--aps-gold);
}
.arrival-palace-scroll .aps-note-text {
  max-width: 24ch;
  margin: 14px auto 0;
  font-family: var(--aps-serif);
  font-size: clamp(22px, 2.1vw, 30px);
  line-height: 1.26;
  color: var(--aps-elfenbein);
  text-wrap: balance;
}

.arrival-palace-scroll .aps-statement {
  left: 6vw;
  right: 6vw;
  top: 26svh;
  max-width: 17ch;
  margin: 0;
  font-family: var(--aps-serif);
  font-weight: 400;
  font-size: clamp(40px, 6.2vw, 94px);
  line-height: 1.04;
  letter-spacing: -0.008em;
  color: var(--aps-elfenbein);
}
.arrival-palace-scroll .aps-statement span { display: block; }

/* The place the statement stands in, said once and small, at the far edge
   on the height of its first line. */
.arrival-palace-scroll .aps-brand {
  right: 6vw;
  top: calc(26svh + 0.9em);
  margin: 0;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  text-align: right;
  color: rgba(243, 235, 224, 0.62);
}
.arrival-palace-scroll .aps-brand b { font-weight: 500; color: var(--aps-gold); }

/* Centred at the end, because the end is the one frame that is symmetrical
   from edge to edge: three arches, two lanterns, one axis. */
.arrival-palace-scroll .aps-target {
  left: 6vw;
  right: 6vw;
  top: 23svh;
  text-align: center;
}
.arrival-palace-scroll .aps-target .aps-title {
  max-width: none;
  text-wrap: balance;
}

/* --- The button --------------------------------------------------------- */

.arrival-palace-scroll .aps-cta-wrap {
  display: flex;
  justify-content: center;
  margin-top: 42px;
  pointer-events: auto;
}
/* Round because it is round: a ring of type with an arrow standing in the
   middle of it, not a label on a bar. */
.arrival-palace-scroll .aps-cta {
  position: relative;
  display: grid;
  place-items: center;
  width: 132px;
  height: 132px;
  padding: 0;
  border: 1px solid rgba(243, 235, 224, 0.4);
  border-radius: 50%;
  background: transparent;
  color: var(--aps-elfenbein);
  font: inherit;
  text-decoration: none;
  cursor: pointer;
  transition: border-color 0.5s ease, background-color 0.5s ease;
}
.arrival-palace-scroll .aps-cta:hover,
.arrival-palace-scroll .aps-cta:focus-visible {
  border-color: rgba(243, 235, 224, 0.85);
  background-color: rgba(243, 235, 224, 0.07);
}
.arrival-palace-scroll .aps-ring {
  position: absolute;
  inset: 0;
  animation: aps-dreht 34s linear infinite;
}
.arrival-palace-scroll .aps-ring svg { display: block; width: 100%; height: 100%; }
.arrival-palace-scroll .aps-ring text {
  font-family: var(--aps-grotesk);
  font-size: 9.2px;
  font-weight: 500;
  letter-spacing: 0.02em;
  fill: rgba(243, 235, 224, 0.7);
}
.arrival-palace-scroll .aps-arrow { display: grid; place-items: center; }
.arrival-palace-scroll .aps-arrow svg { width: 19px; height: 19px; }

@keyframes aps-dreht {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Everything the loop moves starts invisible and is brought in by that same
   loop. One writer per property, entrance included. */
.arrival-palace-scroll [data-aps] { opacity: 0; }

/* --- The house ---------------------------------------------------------- */

.arrival-palace-scroll .aps-house {
  padding: clamp(104px, 11vw, 168px) 6vw clamp(136px, 15vw, 232px);
  text-align: center;
}
.arrival-palace-scroll .aps-label {
  display: block;
  margin: 0;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--aps-gold);
}
.arrival-palace-scroll .aps-house-title {
  max-width: 15ch;
  margin: 30px auto 0;
  font-family: var(--aps-serif);
  font-weight: 400;
  font-size: clamp(40px, 5.4vw, 80px);
  line-height: 1.02;
  letter-spacing: -0.01em;
  color: var(--aps-elfenbein);
  text-wrap: balance;
}
/* The same family in its italic cut, so the emphasis changes the voice of
   one word and not the typeface of the line. */
.arrival-palace-scroll .aps-italic {
  font-family: var(--aps-serif);
  font-style: italic;
  font-weight: 400;
}
.arrival-palace-scroll .aps-house-text {
  max-width: 34rem;
  margin: 40px auto 0;
  font-size: clamp(16px, 1.2vw, 18px);
  line-height: 1.75;
  color: var(--aps-text-soft);
}
/* The facts the film left out, on the same axis as the words above them. */
.arrival-palace-scroll .aps-facts {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 40px clamp(48px, 8vw, 128px);
  margin: clamp(64px, 7vw, 104px) 0 0;
}
.arrival-palace-scroll .aps-facts dd { margin: 0; }
.arrival-palace-scroll .aps-fact-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--aps-gold);
}
.arrival-palace-scroll .aps-fact-title svg { width: 15px; height: 15px; flex: none; }
.arrival-palace-scroll .aps-fact-value {
  display: block;
  margin-top: 14px;
  font-family: var(--aps-serif);
  font-size: clamp(22px, 1.9vw, 28px);
  line-height: 1.2;
  color: var(--aps-elfenbein);
}
.arrival-palace-scroll .aps-full svg {
  width: 16px;
  height: 16px;
  transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.arrival-palace-scroll .aps-full:hover svg,
.arrival-palace-scroll .aps-full:focus-visible svg { transform: translateX(3px); }

/* --- Rooms -------------------------------------------------------------- */

.arrival-palace-scroll .aps-rooms {
  padding: 0 6vw clamp(136px, 15vw, 224px);
}
.arrival-palace-scroll .aps-rooms-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 36px 48px;
}
.arrival-palace-scroll .aps-rooms-title {
  max-width: 17ch;
  margin: 24px 0 0;
  font-family: var(--aps-serif);
  font-weight: 400;
  font-size: clamp(34px, 3.7vw, 56px);
  line-height: 1.06;
  letter-spacing: -0.008em;
  color: var(--aps-elfenbein);
  text-wrap: balance;
}
/* The one filled button, in the gold. */
.arrival-palace-scroll .aps-full {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 50px;
  padding: 0 20px 0 22px;
  border-radius: 8px;
  background: var(--aps-gold);
  color: var(--aps-base);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.35s ease;
}
.arrival-palace-scroll .aps-full:hover,
.arrival-palace-scroll .aps-full:focus-visible { background: #d6b47c; }
.arrival-palace-scroll .aps-full:focus-visible {
  outline: 1px solid var(--aps-gold);
  outline-offset: 3px;
}

.arrival-palace-scroll .aps-raster {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(28px, 3.3vw, 52px);
  margin: clamp(64px, 7.4vw, 112px) 0 0;
  padding: 0;
  list-style: none;
}
/* The frame is the window, the picture behind it is taller than the window
   and travels more slowly than the page. */
.arrival-palace-scroll .aps-room-image {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 12px;
  background: var(--aps-base-high);
}
/* 120 percent of the frame, hung 10 percent above it. */
.arrival-palace-scroll .aps-room-image img {
  position: absolute;
  left: 0;
  top: -10%;
  display: block;
  width: 100%;
  height: 120%;
  /* CONTAIN, NOT COVER, AND THIS IS THE ONE RULE THE SUPPLIED SHEET LOSES.
     Its own stills are photographs that fill their frame. These are interface
     previews: each is a device — a television bezel, a phone body, a browser
     chrome — on a transparent surround, and cover crops the bezel off, which
     is the part that says "this is a screen". The same reasoning is already
     written against the hero's cards in components/masjidone-hero.tsx. */
  object-fit: contain;
  padding: 6%;
}
.arrival-palace-scroll .aps-room-art {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 30px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--aps-gold);
}
.arrival-palace-scroll .aps-room-art svg { width: 16px; height: 16px; flex: none; }
.arrival-palace-scroll .aps-room-title {
  margin: 16px 0 0;
  font-family: var(--aps-serif);
  font-weight: 400;
  font-size: clamp(26px, 2.2vw, 32px);
  line-height: 1.1;
  color: var(--aps-elfenbein);
}
.arrival-palace-scroll .aps-room-text {
  max-width: 34ch;
  margin: 14px 0 0;
  font-size: 15px;
  line-height: 1.7;
  color: var(--aps-text-soft);
}
/* Content rule 8, under the row the stills are in: they are previews rather
   than photographs of a running masjid, every figure in them is example data,
   and content rule 5 forbids naming the masjid they were built for. */
.arrival-palace-scroll .aps-previews-note {
  margin: clamp(48px, 5vw, 72px) 0 0;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: rgba(243, 235, 224, 0.45);
}

/* --- Narrow screens ----------------------------------------------------- */

@media (max-width: 820px) {
  .arrival-palace-scroll .aps-segment { height: 490svh; }
  .arrival-palace-scroll .aps-outro { height: 46svh; }
  .arrival-palace-scroll .aps-nav {
    grid-template-columns: 1fr auto;
    padding: 22px 7vw;
    letter-spacing: 0.26em;
  }
  .arrival-palace-scroll .aps-nav-place { display: none; }
  .arrival-palace-scroll .aps-kicker { font-size: 11.5px; letter-spacing: 0.24em; }
  .arrival-palace-scroll .aps-nav-mark { width: 1.7em; }
  /* Everything drops into the lower half. */
  .arrival-palace-scroll .aps-opening { left: 7vw; right: 7vw; top: 50svh; }
  .arrival-palace-scroll .aps-title { font-size: clamp(42px, 13vw, 76px); }
  .arrival-palace-scroll .aps-note { left: 7vw; right: 7vw; bottom: 13svh; }
  .arrival-palace-scroll .aps-note-text { font-size: 22px; }
  .arrival-palace-scroll .aps-statement {
    left: 7vw;
    right: 7vw;
    top: 42svh;
    max-width: none;
    font-size: clamp(36px, 11.5vw, 68px);
  }
  /* There is no far edge to spare on a phone, so the label stands over the
     statement instead, the way the note at the gate has its number. */
  .arrival-palace-scroll .aps-brand {
    left: 7vw;
    right: auto;
    top: calc(42svh - 30px);
    text-align: left;
  }
  .arrival-palace-scroll .aps-target { left: 7vw; right: 7vw; top: 32svh; }
  .arrival-palace-scroll .aps-facts { flex-direction: column; gap: 34px; margin-top: 56px; }
  .arrival-palace-scroll .aps-fact-value { margin-top: 10px; font-size: 22px; }
  .arrival-palace-scroll .aps-cta-wrap { margin-top: 30px; }
  .arrival-palace-scroll .aps-cta { width: 108px; height: 108px; }
  .arrival-palace-scroll .aps-house { padding-left: 7vw; padding-right: 7vw; }
  .arrival-palace-scroll .aps-house-title { margin-top: 24px; }
  .arrival-palace-scroll .aps-house-text { margin-top: 32px; }
  .arrival-palace-scroll .aps-rooms { padding-left: 7vw; padding-right: 7vw; }
  .arrival-palace-scroll .aps-rooms-title { margin-top: 20px; }
  .arrival-palace-scroll .aps-raster { grid-template-columns: 1fr; gap: 72px; }
  .arrival-palace-scroll .aps-room-art { margin-top: 24px; }
}

/* --- Reduced motion ------------------------------------------------------ */

@media (prefers-reduced-motion: reduce) {
  .arrival-palace-scroll .aps-segment { height: 100svh; }
  .arrival-palace-scroll .aps-outro { height: 9svh; }
  .arrival-palace-scroll .aps-dusk { opacity: 0.22; }
  .arrival-palace-scroll [data-aps] { opacity: 1; }
  .arrival-palace-scroll .aps-ring,
  .arrival-palace-scroll .aps-nav > *,
  .arrival-palace-scroll .aps-rein { animation: none; }
  .arrival-palace-scroll .aps-stage {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    /* Room for the bar above. */
    padding: 12svh 6vw 14svh;
  }
  .arrival-palace-scroll .aps-title { font-size: clamp(42px, 6.2vw, 88px); }
  .arrival-palace-scroll .aps-stage > * {
    position: static;
    left: auto;
    right: auto;
    top: auto;
    bottom: auto;
    max-width: 22ch;
    text-align: left;
  }
  .arrival-palace-scroll .aps-statement,
  .arrival-palace-scroll .aps-brand,
  .arrival-palace-scroll .aps-target-word { display: none; }
  .arrival-palace-scroll .aps-note { margin-top: 26px; max-width: 34ch; }
  .arrival-palace-scroll .aps-note-text { margin-left: 0; font-size: clamp(18px, 1.7vw, 24px); }
  .arrival-palace-scroll .aps-cta-wrap { justify-content: flex-start; margin-top: 34px; }
  .arrival-palace-scroll .aps-room-image img { top: 0; height: 100%; }
}

/* --- No JavaScript ------------------------------------------------------- */

/* NOT IN THE SUPPLIED SHEET, AND REQUIRED HERE. Every piece on the drive
   starts at opacity 0 and is brought in by the loop, which is right while
   there is a loop. With JavaScript off there is none, so the headline, the
   bar and the button were invisible and the section was 700svh of poster.
   CLAUDE.md: "The page must still render with JavaScript disabled."

   This is the same contract the rest of the site uses, and it costs nobody
   anything: app/layout.tsx sets the js class in the parser, before the first
   paint, so a visitor with JavaScript never matches these rules for a single
   frame. The layout mirrors the reduced-motion block above rather than
   inventing a second fallback.

   Nothing here changes the design for anyone who has JavaScript. */
html:not(.js) .arrival-palace-scroll .aps-segment { height: 100svh; }
html:not(.js) .arrival-palace-scroll .aps-outro { height: 9svh; }
html:not(.js) .arrival-palace-scroll .aps-dusk { opacity: 0.22; }
html:not(.js) .arrival-palace-scroll [data-aps] { opacity: 1; }
html:not(.js) .arrival-palace-scroll .aps-stage {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 12svh 6vw 14svh;
}
html:not(.js) .arrival-palace-scroll .aps-title { font-size: clamp(42px, 6.2vw, 88px); }
html:not(.js) .arrival-palace-scroll .aps-stage > * {
  position: static;
  left: auto;
  right: auto;
  top: auto;
  bottom: auto;
  max-width: 22ch;
  text-align: left;
}
html:not(.js) .arrival-palace-scroll .aps-statement,
html:not(.js) .arrival-palace-scroll .aps-brand,
html:not(.js) .arrival-palace-scroll .aps-target-word { display: none; }
html:not(.js) .arrival-palace-scroll .aps-note { margin-top: 26px; max-width: 34ch; }
html:not(.js) .arrival-palace-scroll .aps-note-text { margin-left: 0; font-size: clamp(18px, 1.7vw, 24px); }
html:not(.js) .arrival-palace-scroll .aps-cta-wrap { justify-content: flex-start; margin-top: 34px; }
html:not(.js) .arrival-palace-scroll .aps-room-image img { top: 0; height: 100%; }
`;

/* The sections below the drive arrive in reading order, one piece after the
   next: label, headline, text, link. */
const SOFT = [0.22, 1, 0.36, 1] as const;

const LEVEL: Variants = {
  exit: { opacity: 0, y: 18 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.9, ease: SOFT } },
};

/** A group that starts its pieces one after the other once it is in view. */
const sequence = (calm: boolean, lag = 0) =>
  calm
    ? {}
    : {
        initial: "exit",
        whileInView: "enter",
        viewport: { once: true, margin: "0px 0px -12% 0px" },
        variants: {
          exit: {},
          enter: { transition: { staggerChildren: 0.14, delayChildren: lag } },
        },
      };

/** Strongest opacity a light grain and a dark grain can get. */
const GRAIN = { bright: 0.034, dark: 0.056, tile: 256 };

/** One tile of white noise. Drawn once; the page repeats it. */
const grainTile = () => {
  const c = document.createElement("canvas");
  c.width = GRAIN.tile;
  c.height = GRAIN.tile;
  const ctx = c.getContext("2d");
  if (!ctx) return null;
  const image = ctx.createImageData(GRAIN.tile, GRAIN.tile);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const bright = Math.random() < 0.5;
    const value = bright ? 255 : 0;
    d[i] = value;
    d[i + 1] = value;
    d[i + 2] = value;
    d[i + 3] = Math.round(Math.random() * (bright ? GRAIN.bright : GRAIN.dark) * 255);
  }
  ctx.putImageData(image, 0, 0);
  return c.toDataURL("image/png");
};

/** A headline with its one italic word. */
function Row({ title }: { title: { before: string; italic: string } }) {
  return (
    <>
      {title.before}
      <em className="aps-italic">{title.italic}</em>
    </>
  );
}

/** A still in its frame. */
function RoomImage({ image, alt, calm }: { image: string; alt: string; calm: boolean }) {
  const windowPane = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: windowPane, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return (
    <motion.div ref={windowPane} className="aps-room-image" variants={calm ? undefined : LEVEL}>
      <motion.img
        src={image}
        alt={alt}
        width={960}
        height={720}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={calm ? undefined : { y }}
      />
    </motion.div>
  );
}

export function ArrivalPalaceScroll() {
  const reduce = useReducedMotion();
  const calm = !!reduce;
  const level = calm ? undefined : LEVEL;
  const segment = useRef<HTMLDivElement>(null);
  const frameBox = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const cta = useRef<HTMLAnchorElement>(null);
  const arrow = useRef<HTMLSpanElement>(null);
  const blende = useRef<HTMLDivElement>(null);
  const grain = useRef<HTMLDivElement>(null);
  const parts = useRef<Partial<Record<Name, HTMLElement | null>>>({});
  const anlage = useRef<Anlage | null>(null);
  const [sound, setSound] = useState(false);
  /** Whether the sound has been on at least once. */
  const [heard, setHeard] = useState(false);
  const lane = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const hold = useCallback(
    (name: Name) => (el: HTMLElement | null) => {
      parts.current[name] = el;
    },
    [],
  );

  const toggleSound = () => {
    if (!anlage.current) anlage.current = buildSound();
    const fresh = !sound;
    anlage.current?.toggle(fresh);
    setSound(fresh);
    if (fresh) setHeard(true);
  };
  useEffect(() => () => anlage.current?.close(), []);

  /* The grain is made in the browser, once, because it has to know the
     screen. It does not move, so it is there with reduced motion as well. */
  useEffect(() => {
    const el = grain.current;
    if (!el) return;
    const tile = grainTile();
    if (!tile) return;
    const side = GRAIN.tile / (window.devicePixelRatio || 1);
    /* Handed to the page's own layer rather than painted here. This element
       stays where it is so the section's structure is unchanged, but one
       grain for the whole document is what stops a seam forming where the
       section ends -- see the note on body::after in app/globals.css. */
    const root = document.documentElement;
    root.style.setProperty("--grain", `url(${tile})`);
    root.style.setProperty("--grain-size", `${side}px ${side}px`);
    void el;
  }, []);

  useEffect(() => {
    if (calm) return;
    const el = segment.current;
    const image = frameBox.current;
    if (!el || !image) return;
    const v = film.current;

    /* The decoder is woken at once. A muted, inline video may be started
       without a touch, so it is started and stopped straight away, which is
       enough for the browser to load it and to show the frame a seek asks
       for. Where a phone refuses even that, the first touch does it. */
    let kicked = false;
    const wake = () => {
      if (kicked || !v) return;
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute("muted", "");
      const run = v.play();
      if (!run) return;
      run
        .then(() => {
          kicked = true;
          v.pause();
        })
        .catch(() => {});
    };
    wake();
    window.addEventListener("touchend", wake, { passive: true });
    window.addEventListener("pointerup", wake, { passive: true });

    const pointer = { x: 0, y: 0, shown: false };
    const remember = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.shown = true;
    };
    const forget = () => {
      pointer.shown = false;
    };
    window.addEventListener("pointermove", remember, { passive: true });
    window.addEventListener("pointerleave", forget);

    /* Every style goes through here and is only written when it has
       changed. */
    const last = new WeakMap<HTMLElement, Record<string, string>>();
    const write = (el: HTMLElement, property: string, value: string) => {
      let alt = last.get(el);
      if (!alt) last.set(el, (alt = {}));
      if (alt[property] === value) return;
      alt[property] = value;
      el.style.setProperty(property, value);
    };

    /* Entrance and exit in one place. */
    const set = (name: Name, p: number, travel = 18) => {
      const target = parts.current[name];
      if (!target) return;
      const t = BEATS[name];
      const enter = arrive(clamp((p - t.enter[0]) / (t.enter[1] - t.enter[0])));
      const exit = walk(clamp((p - t.exit[0]) / (t.exit[1] - t.exit[0])));
      const visibility = enter * (1 - exit);
      const blur = (1 - enter) * 3 + exit * 1.5;
      write(target, "opacity", visibility.toFixed(3));
      write(
        target,
        "transform",
        `translate3d(0, ${((1 - enter) * travel - exit * 8).toFixed(2)}px, 0)`,
      );
      write(target, "filter", blur < 0.01 ? "none" : `blur(${blur.toFixed(2)}px)`);
      write(target, "visibility", visibility < 0.002 ? "hidden" : "visible");
    };

    let frame = 0;
    let running = false;
    let erst = true;
    let actual = 0;
    let angle = 0;
    let lastZoom = "";
    let zoomActual = 0;
    let lastTime = 0;
    let gateReady = true;
    let lastGate = Number.POSITIVE_INFINITY;
    let adhanReady = true;
    const beat = (current: number) => {
      if (!running) return;
      frame = requestAnimationFrame(beat);
      const dt = lastTime ? Math.min(64, current - lastTime) : 16.7;
      lastTime = current;
      const follow = 1 - Math.pow(1 - 0.12, dt / 16.7);

      const high = image.clientHeight;
      const r = el.getBoundingClientRect();
      if (r.bottom < -high * 0.3 || r.top > window.innerHeight * 1.3) return;
      const ctaRect = cta.current?.getBoundingClientRect();

      const range = Math.max(1, r.height - high);
      const goal = clamp(-r.top / range);
      // A page reloaded halfway down starts where it is, not at the top.
      if (erst) {
        actual = goal;
        erst = false;
      }
      actual += (goal - actual) * follow;
      if (Math.abs(goal - actual) < 0.0004) actual = goal;
      const p = actual;

      const time = filmTime(p);
      const imageTime = Math.min((Math.floor(time * FRAME_RATE) + 0.5) / FRAME_RATE, HALT);

      if (gateReady && time >= GATE_TIME && lastGate < GATE_TIME) {
        anlage.current?.gate();
        gateReady = false;
      }
      if (time < GATE_TIME - 0.6) gateReady = true;
      lastGate = time;

      // The call starts at the top of the page and is armed again once the
      // scroll is well past the arch, so returning to the opening hears it
      // rather than hearing the silence it left behind. It only spends its
      // shot if it actually began -- the sound may still be switched off, or
      // the buffer may not have arrived yet.
      if (adhanReady && time < 1.2 && anlage.current?.adhan()) adhanReady = false;
      if (time > ADHAN_REARM) adhanReady = true;

      if (v) {
        if (v.readyState >= 1 && !v.seeking && Math.abs(v.currentTime - imageTime) > 0.03) {
          v.currentTime = imageTime;
        }
        const zoomTarget = clamp((-r.top - FILM_END * range) / ((1 - FILM_END) * range + high));
        zoomActual += (zoomTarget - zoomActual) * follow;
        if (Math.abs(zoomTarget - zoomActual) < 0.0004) zoomActual = zoomTarget;
        const z = driveOn(zoomActual);
        const size = `translate3d(0, ${(-HUB * z).toFixed(2)}px, 0) scale(${(1 + ZOOM * z).toFixed(4)})`;
        if (size !== lastZoom) {
          v.style.transform = size;
          lastZoom = size;
        }
      }

      set("nav", p, 10);
      set("kicker", p, 14);
      set("title", p, 22);
      set("noteNumber", p, 12);
      set("noteText", p, 16);
      set("row1", p, 20);
      set("row2", p, 20);
      set("row3", p, 20);
      set("brand", p, 10);
      set("kicker2", p, 14);
      set("title2", p, 20);
      set("cta", p, 18);

      anlage.current?.set({
        adhan: curve(KLANG.adhan, time),
        courtyard: curve(KLANG.courtyard, time),
        ablution: curve(KLANG.ablution, time),
        madrasah: curve(KLANG.madrasah, time),
        hall: curve(KLANG.hall, time),
        town: curve(KLANG.town, time),
        muffled: curve(KLANG.muffled, time),
      });

      const dark = blende.current;
      if (dark) {
        let coverage = 0;
        for (const d of DUSK) {
          const enter = walk(clamp((p - d.enter[0]) / (d.enter[1] - d.enter[0])));
          const exit = walk(clamp((p - d.exit[0]) / (d.exit[1] - d.exit[0])));
          coverage = Math.max(coverage, enter * (1 - exit) * d.coverage);
        }
        write(dark, "opacity", coverage.toFixed(3));
      }

      const arrowEl = arrow.current;
      if (arrowEl && ctaRect && ctaRect.width > 0) {
        let target = 0;
        if (pointer.shown) {
          const dx = pointer.x - (ctaRect.left + ctaRect.width / 2);
          const dy = pointer.y - (ctaRect.top + ctaRect.height / 2);
          const nah = 1 - clamp((Math.hypot(dx, dy) - ctaRect.width / 2) / 340);
          target = nah > 0 ? (Math.atan2(dy, dx) * 180) / Math.PI : 0;
          target *= nah;
        }
        let travel = target - angle;
        while (travel > 180) travel -= 360;
        while (travel < -180) travel += 360;
        angle += travel * 0.1;
        write(arrowEl, "transform", `rotate(${angle.toFixed(2)}deg)`);
      }
    };
    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(beat);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(frame);
    };
    // The sound goes quiet with the drive: scrolled away or in a hidden tab.
    let inImage = false;
    const audible = () => anlage.current?.setVisible(inImage && !document.hidden);
    const awake = new IntersectionObserver(
      ([entry]) => {
        inImage = !!entry?.isIntersecting;
        if (inImage) start();
        else pause();
        audible();
      },
      { rootMargin: "35% 0px" },
    );
    awake.observe(el);
    document.addEventListener("visibilitychange", audible);

    return () => {
      awake.disconnect();
      document.removeEventListener("visibilitychange", audible);
      pause();
      window.removeEventListener("pointermove", remember);
      window.removeEventListener("pointerleave", forget);
      window.removeEventListener("touchend", wake);
      window.removeEventListener("pointerup", wake);
    };
  }, [calm]);

  /* FETCH THE FILM WHEN SOMEBODY LOOKS LIKE THEY WANT IT, not on load.
     With preload="none" the element holds its poster and downloads nothing, so
     something has to ask. The first scroll, pointer or key is the honest
     signal -- the film exists to be scrubbed, and none of that happens until a
     visitor moves. An idle callback backstops the visitor who simply reads,
     so they are not left on a still if they scroll a minute later.

     THE BACKSTOP WAITS FOR LOAD PLUS A BEAT, and the delay is the point. A
     bare requestIdleCallback fires the moment the main thread settles, which
     on a quick connection is a few hundred milliseconds after first paint --
     measured, it pulled the film before any interaction at all, which is most
     of the saving given away. Waiting for the window load event and then
     1200ms means the film never competes with the script, styles and type
     that actually render the page, and a visitor who reads the first screen
     and leaves pays nothing for it.

     Reduced motion deliberately gets no trigger at all: that preference
     already meant preload="none" before this change, and fetching megabytes
     for an animation the visitor asked not to see is the wrong way round. */
  useEffect(() => {
    if (calm) return;
    const v = film.current;
    if (!v) return;

    let done = false;
    const pull = () => {
      if (done) return;
      done = true;
      off();
      /* Harmless if the browser has already begun on its own. */
      try { v.load(); } catch { /* nothing to recover from */ }
    };

    const EVENTS = ["scroll", "pointerdown", "keydown", "wheel", "touchstart"] as const;
    const off = () => {
      for (const e of EVENTS) window.removeEventListener(e, pull);
      window.removeEventListener("load", arm);
      if (delay !== undefined) window.clearTimeout(delay);
      if (idle !== undefined) (window.cancelIdleCallback ?? window.clearTimeout)(idle);
    };
    for (const e of EVENTS) window.addEventListener(e, pull, { passive: true, once: true });

    /* Hold the backstop until the page has finished loading and then settled.
       Nested deliberately: the outer timer starts only once load has fired, so
       on a slow connection the wait is from the end of loading rather than
       from navigation. */
    let idle: number | undefined;
    let delay: number | undefined;
    const arm = () => {
      delay = window.setTimeout(() => {
        const schedule =
          window.requestIdleCallback ?? ((fn: () => void) => window.setTimeout(fn, 0));
        idle = schedule(() => pull());
      }, 1200);
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });

    return off;
  }, [calm]);

  return (
    <section className="arrival-palace-scroll">
      <style>{STILE}</style>

      <div className="aps-segment" ref={segment}>
        <div className="aps-frame" ref={frameBox}>
          <video
            ref={film}
            className="aps-film"
            poster={POSTER}
            /* PRELOAD IS "none" FOR EVERYONE, AND THE LOAD IS TRIGGERED
               BELOW. It was "auto", so every visitor downloaded the whole film
               before the page settled -- 2.39 MB on a phone and 4.25 MB on a
               desktop, ahead of the 1.17 MB of script, styles and type that
               actually render the page, and paid in full by anyone who read
               the first screen and left. The scrub driver already guards on
               readyState, so until the file arrives the poster simply holds. */
            preload="none"
            muted
            playsInline
            disablePictureInPicture
            aria-label="A slow camera move across a forecourt, through a stone gate and along a long water pool towards a lit facade at dusk"
          >
            {/* Two sources, both h264. The wide one is only taken above 1000px;
                everything else gets the 720p, which is already twice the CSS
                pixels of the widest phone. */}
            <source src={FILM_1080} type={H264_LARGE} media={WIDE} />
            <source src={FILM_720} type={H264} />
          </video>

          <div className="aps-veil" aria-hidden />
          <div className="aps-dusk" ref={blende} aria-hidden />

          <nav className="aps-nav" data-aps ref={hold("nav")}>
            <span className="aps-nav-brand">
              {/* The mark draws in currentColor, which is why it can sit on the
                  film here and on paper elsewhere without a second copy. */}
              <BrandMark className="aps-nav-mark" />
              {NAV.brand}
              <i>{NAV.number}</i>
            </span>
            <span className="aps-nav-place">{NAV.place}</span>
            {calm ? (
              <span />
            ) : (
              <button
                type="button"
                className="aps-nav-menue aps-sound"
                aria-pressed={sound}
                onClick={toggleSound}
              >
                {!heard ? (
                  <>
                    Best with sound
                    <ArrowUpRight
                      className="aps-sound-arrow"
                      size={13}
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </>
                ) : sound ? (
                  <>
                    <Volume2 size={13} strokeWidth={1.5} aria-hidden />
                    Sound on
                  </>
                ) : (
                  <>
                    <VolumeX size={13} strokeWidth={1.5} aria-hidden />
                    Sound off
                  </>
                )}
              </button>
            )}
          </nav>

          <div className="aps-stage">
            <div className="aps-opening">
              <p className="aps-kicker" data-aps ref={hold("kicker")}>
                <span className="aps-rein">Mosque and madrasah software</span>
              </p>
              <h1 className="aps-title" data-aps ref={hold("title")}>
                <span className="aps-rein">On one system.</span>
              </h1>
            </div>

            <div className="aps-note">
              <p className="aps-note-number" data-aps ref={hold("noteNumber")}>
                01 / The join
              </p>
              <p className="aps-note-text" data-aps ref={hold("noteText")}>
                The man at Fajr and the man paying madrasah fees are the same man.
              </p>
            </div>

            <p className="aps-statement">
              {STATEMENT.map((row, i) => (
                <span key={row} data-aps ref={hold(i === 0 ? "row1" : i === 1 ? "row2" : "row3")}>
                  {row}
                </span>
              ))}
            </p>

            <p className="aps-brand" data-aps ref={hold("brand")}>
              <b>02</b> / Reachable from both sides
            </p>

            <div className="aps-target">
              <div className="aps-target-word">
                <p className="aps-kicker" data-aps ref={hold("kicker2")}>
                  Thirty minutes, no obligation
                </p>
                <h2 className="aps-title" data-aps ref={hold("title2")}>
                  See the real system.
                </h2>
              </div>
              <div className="aps-cta-wrap" data-aps ref={hold("cta")}>
                <a className="aps-cta" href={DEMO} ref={cta} aria-label="Request a demo">
                  <span className="aps-ring" aria-hidden>
                    <svg viewBox="0 0 132 132">
                      <defs>
                        <path
                          id={`aps-lane-${lane}`}
                          d="M 66,14 a 52,52 0 1,1 -0.1,0"
                          fill="none"
                        />
                      </defs>
                      <text>
                        {/* Set to the exact circumference, so the ring joins up
                            instead of leaving a gap at the top. */}
                        <textPath
                          href={`#aps-lane-${lane}`}
                          startOffset="0"
                          textLength="326.7"
                          lengthAdjust="spacing"
                        >
                          REQUEST A DEMO · REQUEST A DEMO ·
                        </textPath>
                      </text>
                    </svg>
                  </span>
                  <span className="aps-arrow" ref={arrow} aria-hidden>
                    <ArrowRight strokeWidth={1.5} />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="aps-outro" aria-hidden />
      </div>

      <div className="aps-house">
        <motion.div {...sequence(calm)}>
          <motion.p className="aps-label" variants={level}>
            {HOUSE.kicker}
          </motion.p>
          <motion.h2 className="aps-house-title" variants={level}>
            <Row title={HOUSE.title} />
          </motion.h2>
          <motion.p className="aps-house-text" variants={level}>
            {HOUSE.text}
          </motion.p>
          <motion.dl className="aps-facts" variants={level}>
            {FACTS.map((f) => (
              <div key={f.title}>
                <dt className="aps-fact-title">
                  <f.Icon strokeWidth={1.25} aria-hidden />
                  {f.title}
                </dt>
                <dd className="aps-fact-value">{f.value}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>

      <div className="aps-rooms">
        <motion.div className="aps-rooms-head" {...sequence(calm)}>
          <div>
            <motion.p className="aps-label" variants={level}>
              {STAY.kicker}
            </motion.p>
            <motion.h3 className="aps-rooms-title" variants={level}>
              <Row title={STAY.title} />
            </motion.h3>
          </div>
          <motion.div variants={level}>
            <a className="aps-full" href={DEMO}>
              {STAY.cta}
              <ArrowRight strokeWidth={1.5} aria-hidden />
            </a>
          </motion.div>
        </motion.div>

        {/* Each one is its own group, so on a phone, where they stack, each
            arrives when it is reached rather than all three at once. */}
        <ul className="aps-raster">
          {ROOMS.map((room, i) => (
            <motion.li key={room.title} className="aps-room" {...sequence(calm, i * 0.14)}>
              <RoomImage image={room.image} alt={room.alt} calm={calm} />
              <motion.p className="aps-room-art" variants={level}>
                <room.Icon strokeWidth={1.25} aria-hidden />
                {room.art}
              </motion.p>
              <motion.h4 className="aps-room-title" variants={level}>
                {room.title}
              </motion.h4>
              <motion.p className="aps-room-text" variants={level}>
                {room.text}
              </motion.p>
            </motion.li>
          ))}
        </ul>

        <p className="aps-previews-note">
          Interface previews · example data, no masjid named
        </p>
      </div>

      <div className="aps-grain-track" aria-hidden>
        <div className="aps-grain" ref={grain} />
      </div>
    </section>
  );
}

export default ArrivalPalaceScroll;
