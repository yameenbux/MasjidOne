"use client";

// Client, because lucide icon components are passed through to TileGrid and a
// function cannot cross the server-to-client boundary.
import {
  CalendarDays,
  FileCheck,
  FileUp,
  GraduationCap,
  CalendarCheck,
  Store,
} from "lucide-react";

import { TileGrid, type Tile } from "@/components/ui/tile-grid";

/**
 * "What setting up actually involves."
 *
 * The competitor pattern this borrows from says "a small team behind you",
 * "your messages written for you", "everything built for you". That is an
 * agency describing an agency, at an agency's monthly rate. None of it is true
 * here.
 *
 * Every tile below is something already committed elsewhere on this site: the
 * setup description in the FAQ and the compliance promises in Your data. This
 * section moves them somewhere a committee will actually read them. Nothing
 * here is a new claim.
 *
 * IT USED TO BE HEADED "What the £499 actually buys" AND CARRIED A SIXTH TILE,
 * "£499 once, or nothing", about the setup fee and its waiver on twelve months
 * prepaid. Both went when prices came off the public site in November 2026 —
 * the fee and the waiver are price terms, not a description of the work, and a
 * section about what gets done should not be the one place a figure survives.
 * Do not reinstate a figure here; it belongs in PRICING_BANDS or nowhere.
 */

const TILES: readonly Tile[] = [
  {
    key: "lists",
    title: "Your class lists, imported",
    body: "From paper, a spreadsheet, or whatever system you are on now. Nobody at the masjid retypes a single name.",
    Icon: FileUp,
  },
  {
    key: "training",
    title: "Your teachers trained",
    body: "On the system they will actually use, before the first register is marked. Migration from paper is usually the simpler one.",
    Icon: GraduationCap,
  },
  {
    key: "times",
    title: "Your timetable, your times",
    body: "The masjid's own jamāʿah times loaded as they are on the board, not a calculation that drifts from it.",
    Icon: CalendarCheck,
  },
  {
    // THREE TIMINGS, NOT ONE, because they are genuinely different and
    // collapsing them into "one weekend" overpromised the two that are not.
    key: "build",
    title: "About three weeks to build",
    body: "The hall screens, the website and the madrasah portal, designed for your masjid and built. Three weeks is typical, and you will know the date before you commit to anything.",
    Icon: CalendarDays,
  },
  {
    key: "weekend",
    title: "Your switchover is one weekend",
    body: "The madrasah moves across in a weekend, before a new term rather than mid-year. Madrasahs change systems between years, and the switch works to your calendar, not ours.",
    Icon: CalendarCheck,
  },
  {
    // The one part of the timetable nobody here controls, said plainly
    // rather than discovered by a committee in week four.
    key: "apps",
    title: "The apps wait on Apple and Google",
    body: "Your congregation app is submitted as soon as it is built, and then the stores review it on their own clock. Everything else is live and working while that happens.",
    Icon: Store,
  },
  {
    key: "written",
    title: "In writing before you are invoiced",
    body: "A signed data processing agreement for your masjid, in place before the first bill is raised. We are already registered with the Information Commissioner's Office.",
    Icon: FileCheck,
  },
];

export function MasjidOneSetup() {
  return <TileGrid tiles={TILES} />;
}

export default MasjidOneSetup;
