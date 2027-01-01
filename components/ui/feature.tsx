"use client";

import { useState, useEffect } from "react"
import { motion, useReducedMotion } from "framer-motion"

/**
 * Card grid adapted from the supplied features block. Card chrome, grid and
 * motion are the block's: rounded-xl, p-8, min-h-[280px], the whileInView rise
 * and the whileHover/whileTap scale.
 *
 * The one class that changed is the card fill, bg-secondary -> bg-muted. In
 * the block's own palette --secondary is a near-white surface; in this repo it
 * carries board brass, which is an accent. Left as supplied the cards rendered
 * as solid tan blocks with muted text on them, well under AA. --muted is this
 * palette's subtle surface (--paper-2), which is what the block meant by it.
 *
 * The three demo visuals could not be reused as they stand. "100ms / Load
 * Time" on a donations card is a performance figure nobody here has measured,
 * and the site's rule is that a claim it cannot defend does not go on the
 * page. Each module gets a visual drawn from something that is actually true
 * of it instead; LayoutAnimation is the block's own, kept for the screens
 * card, which is what it was already describing.
 *
 * Every loop is interval-driven, so each one checks prefers-reduced-motion and
 * simply does not start. The cards are also listed in html:not(.js) in
 * globals.css, because framer bakes the pre-animation transform into the
 * exported HTML and without JS they would sit 30px low at zero opacity.
 */

const EASE = [0.16, 1, 0.3, 1] as const

/** Register marks landing one after another. */
function RegisterTick() {
  const reduced = useReducedMotion()
  const [n, setN] = useState(reduced ? 3 : 0)
  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => setN((p) => (p + 1) % 4), 900)
    return () => clearInterval(id)
  }, [reduced])
  return (
    <div className="flex flex-col justify-center h-full gap-2 w-full max-w-[150px] mx-auto">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="h-1.5 flex-1 rounded-full bg-foreground/10" />
          <motion.span
            className="text-accent text-sm leading-none"
            animate={{ opacity: i < n ? 1 : 0.15 }}
            transition={{ duration: 0.4, ease: EASE }}
            aria-hidden="true"
          >
            ✓
          </motion.span>
        </div>
      ))}
    </div>
  )
}

/** A message reaching a parent, then clearing. */
function ParentPing() {
  const reduced = useReducedMotion()
  const [on, setOn] = useState(true)
  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => setOn((p) => !p), 2000)
    return () => clearInterval(id)
  }, [reduced])
  return (
    <div className="flex items-center justify-center h-full">
      <div className="relative w-[84px] h-[132px] rounded-[14px] border border-foreground/20">
        <motion.div
          className="absolute left-2 right-2 top-4 h-7 rounded-md bg-primary/20"
          animate={{ opacity: on ? 1 : 0, y: on ? 0 : -6 }}
          transition={{ duration: 0.6, ease: EASE }}
        />
        <div className="absolute left-2 right-2 top-14 h-1.5 rounded-full bg-foreground/10" />
        <div className="absolute left-2 right-6 top-[4.5rem] h-1.5 rounded-full bg-foreground/10" />
      </div>
    </div>
  )
}

/** The board's begins / jamāʿah rhythm. */
function JamaahRhythm() {
  const reduced = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => setI((p) => (p + 1) % 3), 2000)
    return () => clearInterval(id)
  }, [reduced])
  const rows = [
    ["Fajr", "05:12", "05:45"],
    ["Ẓuhr", "13:04", "13:30"],
    ["ʿAṣr", "16:38", "17:15"],
  ]
  return (
    <div className="flex flex-col justify-center h-full gap-2 w-full max-w-[160px] mx-auto">
      {rows.map(([name, begins, jamaah], r) => (
        <motion.div
          key={name}
          className="flex items-baseline justify-between text-sm"
          animate={{ opacity: r === i ? 1 : 0.3 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="text-foreground">{name}</span>
          <span className="tabular-nums text-muted-foreground">{begins}</span>
          <span className="tabular-nums text-accent">{jamaah}</span>
        </motion.div>
      ))}
    </div>
  )
}

/** The block's own layout animation, kept for the card it already suited. */
export default function LayoutAnimation() {
  const reduced = useReducedMotion()
  const [layout, setLayout] = useState(0)

  useEffect(() => {
    if (reduced) return
    const interval = setInterval(() => {
      setLayout((prev) => (prev + 1) % 3)
    }, 2500)
    return () => clearInterval(interval)
  }, [reduced])

  const layouts = ["grid-cols-2 grid-rows-2", "grid-cols-3 grid-rows-1", "grid-cols-1 grid-rows-3"]

  return (
    <div className="h-full p-4 flex items-center justify-center">
      <motion.div className={`grid ${layouts[layout]} gap-2 w-full max-w-[140px]`} layout>
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="bg-primary/20 rounded-md min-h-[30px]"
            layout
            transition={{ duration: 0.5, ease: EASE }}
          />
        ))}
      </motion.div>
    </div>
  )
}

/** Scope: three bands of access, one lit at a time. Deliberately unlabelled —
 *  naming the teacher and parent roles here would imply they ship today. */
function ScopeBands() {
  const reduced = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => setI((p) => (p + 1) % 3), 1100)
    return () => clearInterval(id)
  }, [reduced])
  return (
    <div className="flex flex-col justify-center h-full gap-3 w-full max-w-[150px] mx-auto">
      {[40, 70, 100].map((w, r) => (
        <motion.div
          key={w}
          className="h-2 rounded-full bg-primary/20"
          style={{ width: `${w}%` }}
          animate={{ opacity: r === i ? 1 : 0.25 }}
          transition={{ duration: 0.5, ease: EASE }}
        />
      ))}
    </div>
  )
}

/** 0% commission — a committed fact, in the block's scaling-type shape. */
function CommissionMark() {
  const reduced = useReducedMotion()
  const [scale, setScale] = useState(1)
  useEffect(() => {
    if (reduced) return
    const interval = setInterval(() => {
      setScale((prev) => (prev === 1 ? 1.15 : 1))
    }, 2000)
    return () => clearInterval(interval)
  }, [reduced])
  return (
    <div className="flex flex-col items-center justify-center h-full gap-2">
      <motion.span
        className="font-serif text-5xl md:text-6xl text-foreground"
        animate={{ scale }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        0%
      </motion.span>
      <span className="text-sm text-muted-foreground">Commission, permanently</span>
    </div>
  )
}

type Card = {
  key: string
  title: string
  status: "Live" | "In development"
  body: React.ReactNode
  Visual: React.ComponentType
}

const CARDS: Card[] = [
  {
    key: "portal",
    title: "Madrasah portal",
    status: "Live",
    body: "Pupils, classes, households and staff, with every teacher on their own login. Daily registers — drafted, submitted, locked, and chased when one is missed. Fees charged per family, with balances, payments and automatic reminders. Unlimited pupils and teachers — no per-pupil pricing and no paid add-ons; the price follows your size band, not your headcount.",
    Visual: RegisterTick,
  },
  {
    key: "parent",
    title: "Parent access",
    status: "Live",
    body: "Absence alerts the same evening, fees paid in two taps, progress a parent can actually read — inside the congregation app they already have. No second app to install. This is the bridge, and it is the whole claim.",
    Visual: ParentPing,
  },
  {
    key: "app",
    title: "Congregation app",
    status: "Live",
    body: "The masjid's own timetable, not a calculated one. Jamāʿah reminders with a per-person offset, so a man who needs twenty minutes gets twenty minutes. Qibla, Zakat calculator, announcements, one-tap giving.",
    Visual: JamaahRhythm,
  },
  {
    key: "screens",
    title: "Website and hall screens",
    status: "Live",
    body: "A managed mosque website kept current from the same place as everything else, and unlimited screens on ordinary televisions. Live announcements and janāzah notices reach the hall and the phone together.",
    Visual: LayoutAnimation,
  },
  {
    key: "roles",
    title: "Committee and roles",
    status: "Live",
    // Live describes the congregation side, which is what exists. The madrasah
    // roles depend on the portal, so they are named as arriving rather than
    // folded in as though they already work.
    body: "Access set by role, not by a shared password. Who can change the jamāʿah times, who can publish an announcement or a janāzah notice, who can see the donation figures. The committee sees committee-level data; nobody sees everything by default. Teacher and parent roles arrive with the madrasah portal.",
    Visual: ScopeBands,
  },
  {
    key: "giving",
    title: "Donations and Gift Aid",
    status: "Live",
    body: (
      <>
        Card, Apple Pay and Google Pay. One-off or recurring, appeal campaigns,
        Gift Aid claimed at the point of giving. <b>0% commission, permanently.</b>{" "}
        Every pound given reaches the masjid.
      </>
    ),
    Visual: CommissionMark,
  },
]

export function FeaturesSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {CARDS.map((card, i) => (
        <motion.div
          key={card.key}
          className="mod-card bg-muted rounded-xl p-8 min-h-[280px] flex flex-col"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 0.98 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.2, delay: i * 0.1 }}
        >
          {/* FIXED HEIGHT, NOT flex-1. As `flex-1` the visual grew to fill
              whatever the body text left over, so a card with a longer
              paragraph got a shorter visual and its title rode higher —
              across the six, the titles landed over a 101px spread and the
              row read as misaligned rather than composed. Title position was
              a side effect of copy length, which is exactly backwards. A
              constant visual band puts every title on the same baseline and
              lets the text below it run to whatever length it needs. */}
          <div className="h-28 flex items-center justify-center">
            <card.Visual />
          </div>
          <div className="mt-4 flex-1">
            <h3 className="font-serif text-xl text-foreground flex items-baseline gap-2 flex-wrap">
              {card.title}
              {/* Same as the diagram above: only "In development" is shown.
                  Five Live tags and one dev tag meant the eye skipped all six.
                  The dev tag is load-bearing and stays. */}
              {card.status === "In development" ? (
                <span className="tag tag--dev">{card.status}</span>
              ) : null}
            </h3>
            <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{card.body}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
