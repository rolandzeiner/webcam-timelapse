/**
 * The archive cut into local calendar days, for the day timeline.
 *
 * Pure module — no DOM, no Lit. The card's grid stays the one dense grid
 * of frames.ts; a day is only a window on it, `[from, to]` in grid
 * positions. Everything that works on the grid (the presence bitmap, the
 * frame cache, the export range) needs no notion of days; the day
 * timeline only decides which stretch of it the scrubber and playback
 * cover.
 *
 * Days are cut where the formatted local date changes (dateBoundaries in
 * dayticks.ts), never at multiples of 86 400 s, so a 23- or 25-hour DST
 * day is one day like any other.
 */

import { dateBoundaries, localDate, secondsOfLocalDay } from "./dayticks";
import type { FrameIndex } from "./frames";

export interface ArchiveDay {
  /** Local calendar date, `YYYY-MM-DD`, comparable as a string. */
  date: string;
  /** First grid position of the day, inclusive. */
  from: number;
  /** Last grid position of the day, inclusive. */
  to: number;
  /** Frames the day actually holds; 0 for a day lost to an outage. */
  frames: number;
}

/**
 * Every local day the grid touches, oldest first.
 *
 * A day without a single frame is kept, flagged by `frames: 0`, so that
 * every grid position belongs to exactly one day — the playhead can rest
 * on a gap, and the day row must still be able to say which day that is.
 * The day arrows and the date picker skip such days instead.
 */
export function archiveDays(
  index: FrameIndex,
  present: Uint8Array,
  timeZone: string,
): ArchiveDay[] {
  if (index.t0 === null || index.count === 0) return [];
  const t0 = index.t0;
  const starts = [
    { position: 0, date: localDate(t0, timeZone) },
    ...dateBoundaries(t0, index.step, index.count, timeZone),
  ];
  return starts.map((start, n) => {
    const to = (starts[n + 1]?.position ?? index.count) - 1;
    let frames = 0;
    for (let i = start.position; i <= to; i++) frames += present[i] ?? 0;
    return { date: start.date, from: start.position, to, frames };
  });
}

/** Index into `days` of the day holding grid position `position`, or -1. */
export function dayAt(days: readonly ArchiveDay[], position: number): number {
  let low = 0;
  let high = days.length - 1;
  while (low <= high) {
    const middle = (low + high) >> 1;
    const day = days[middle]!;
    if (position < day.from) high = middle - 1;
    else if (position > day.to) low = middle + 1;
    else return middle;
  }
  return -1;
}

/** The nearest day with frames from `at`, walking in `direction`; -1 if none. */
export function dayWithFrames(days: readonly ArchiveDay[], at: number, direction: 1 | -1): number {
  for (let i = at; i >= 0 && i < days.length; i += direction) {
    if (days[i]!.frames > 0) return i;
  }
  return -1;
}

/**
 * The day a picked date opens: that date, else the next later day with
 * frames, else the newest day with frames.
 *
 * Forward rather than nearest, because a date picker that lands on an
 * outage should show what came after it — the archive resuming — and not
 * the last frame before the camera went quiet.
 */
export function dayForDate(days: readonly ArchiveDay[], date: string): number {
  const later = days.findIndex((day) => day.date >= date && day.frames > 0);
  return later >= 0 ? later : dayWithFrames(days, days.length - 1, -1);
}

/** First (direction 1) or last (-1) present position inside `[from, to]`. */
function presentIn(
  present: Uint8Array,
  from: number,
  to: number,
  direction: 1 | -1,
): number | null {
  const start = direction === 1 ? from : to;
  for (let i = start; i >= from && i <= to; i += direction) {
    if (present[i]) return i;
  }
  return null;
}

/** The first and last frame inside a window, or null for an empty one. */
export function windowEnds(
  present: Uint8Array,
  from: number,
  to: number,
): { first: number; last: number } | null {
  const first = presentIn(present, from, to, 1);
  const last = presentIn(present, from, to, -1);
  return first === null || last === null ? null : { first, last };
}

/**
 * Where playback goes next inside `[from, to]`, or `null` to stop.
 *
 * A stride wider than one can jump clean over the window's last frame (at
 * 64x it overshoots by up to three), which would strand the playhead short
 * of the end and leave the newest frames unwatchable at speed. So an
 * overshoot lands on the last frame instead of stopping early. That
 * fallback only ever moves forward: the playback loop treats any non-null
 * answer as progress, so a position at or behind the playhead would spin
 * it on one frame for good. With `loop`, running off the end starts the
 * window again at its first frame — the day, or the whole archive, plays
 * round and round until the viewer stops it.
 */
export function nextInWindow(
  present: Uint8Array,
  position: number,
  stride: number,
  window: { from: number; to: number },
  loop: boolean,
): number | null {
  const next = presentIn(present, position + Math.max(1, stride), window.to, 1);
  if (next !== null) return next;

  const ends = windowEnds(present, window.from, window.to);
  if (ends === null) return null;
  if (ends.last > position) return ends.last;
  return loop ? ends.first : null;
}

/** Seconds after midnight for `HH:MM` or `HH:MM:SS`, or null for anything else. */
export function clockSeconds(value: unknown): number | null {
  // A YAML-mode dashboard reads an unquoted 12:00 as the number 720 (and
  // 12:00:00 as 43200): YAML 1.1 counts in sixties.
  if (typeof value === "number") return clockSeconds(clockText(value < 1440 ? value * 60 : value));
  if (typeof value !== "string") return null;
  const match = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(value.trim());
  if (match === null) return null;
  const [hour = 0, minute = 0, second = 0] = match.slice(1).map((part) => Number(part ?? 0));
  return hour < 24 && minute < 60 && second < 60 ? hour * 3600 + minute * 60 + second : null;
}

/** `HH:MM` for a time input, and for a sentence that names the time. */
export function clockText(seconds: number): string {
  const two = (value: number): string => String(value).padStart(2, "0");
  return `${two(Math.floor(seconds / 3600))}:${two(Math.floor((seconds % 3600) / 60))}`;
}

/**
 * The moment the wall clock shows `seconds` after midnight, on the local
 * day `slot` falls on. Read off the clock, so a DST day gives the same
 * clock time, not the same number of seconds after midnight.
 */
function clockMoment(slot: number, seconds: number, timeZone: string): number {
  const guess = slot + seconds - secondsOfLocalDay(slot, timeZone);
  // Off by the hour when the clocks change between the two moments.
  const off = seconds - secondsOfLocalDay(guess, timeZone);
  const moment = guess + off - Math.round(off / 86_400) * 86_400;
  // Neither shows a time the change skipped; the first guess is as good.
  return secondsOfLocalDay(moment, timeZone) === seconds ? moment : guess;
}

/**
 * How far from the wanted time of day a frame may be, in seconds (or the
 * capture interval, if that is longer). The same number as DAILY_TOLERANCE_SECONDS in the integration's const.py, so an
 * exported video holds the pictures the card shows.
 */
const DAILY_TOLERANCE_SECONDS = 2 * 3600;

/**
 * A presence bitmap with one frame per local day: the one nearest
 * `seconds` after midnight, the earlier of two equally near. Playback,
 * the scrubber and the export then work on it as on the full archive.
 *
 * A day whose nearest frame is further away than the tolerance has none:
 * at another hour the light is another one, which is what this is meant to
 * keep out. The tolerance is never smaller than the capture interval, or a
 * daily capture at another hour would leave nothing at all.
 */
export function dailyPresence(
  index: FrameIndex,
  present: Uint8Array,
  days: readonly ArchiveDay[],
  seconds: number,
  timeZone: string,
): Uint8Array {
  const daily = new Uint8Array(present.length);
  if (index.t0 === null) return daily;
  const tolerance = Math.max(DAILY_TOLERANCE_SECONDS, index.step) / index.step;
  for (const day of days) {
    if (day.frames === 0) continue;
    const wanted: number =
      (clockMoment(index.t0 + day.from * index.step, seconds, timeZone) - index.t0) / index.step;
    const before = presentIn(present, day.from, Math.min(Math.floor(wanted), day.to), -1);
    const after = presentIn(present, Math.max(Math.ceil(wanted), day.from), day.to, 1);
    const nearest =
      before === null || (after !== null && after - wanted < wanted - before) ? after : before;
    if (nearest !== null && Math.abs(nearest - wanted) <= tolerance) daily[nearest] = 1;
  }
  return daily;
}

/** The frame nearest `position`, one on the same day first; null for an empty bitmap. */
export function nearestFrame(
  present: Uint8Array,
  position: number,
  day: ArchiveDay | undefined,
): number | null {
  const within = (from: number, to: number): number | null => {
    const before = presentIn(present, from, Math.min(position, to), -1);
    const after = presentIn(present, Math.max(position, from), to, 1);
    if (before === null || after === null) return before ?? after;
    return after - position < position - before ? after : before;
  };
  return (day && within(day.from, day.to)) ?? within(0, present.length - 1);
}

/**
 * Grid position on day `target` at the clock time `position` shows.
 *
 * Paging through days at 14:30 should keep showing 14:30, which is what
 * makes the day arrows a way to compare the same view across days. The
 * time is read off the local wall clock, so a DST day lands on the same
 * clock time, not on the same number of seconds after midnight. Lands on
 * the first frame at or after that time on that day, else the last one
 * before it.
 */
export function sameTimeOn(
  index: FrameIndex,
  present: Uint8Array,
  target: ArchiveDay,
  position: number,
  timeZone: string,
): number {
  if (index.t0 === null) return target.from;
  const wanted = secondsOfLocalDay(index.t0 + position * index.step, timeZone);
  const moment = clockMoment(index.t0 + target.from * index.step, wanted, timeZone);
  const at = Math.min(
    Math.max(Math.round((moment - index.t0) / index.step), target.from),
    target.to,
  );
  return (
    presentIn(present, at, target.to, 1) ?? presentIn(present, target.from, at, -1) ?? target.from
  );
}

/**
 * A FrameIndex covering only `[from, to]`, rebased to position 0.
 *
 * Lets the ruler, the night bands and the gap runs — all of which are
 * worked out against "the index" — draw a single day without knowing that
 * a day timeline exists: hand them the window instead of the archive.
 */
export function windowIndex(index: FrameIndex, from: number, to: number): FrameIndex {
  if (index.t0 === null) return index;
  const gaps: [number, number][] = [];
  for (const [start, length] of index.gaps) {
    const a = Math.max(start, from);
    const b = Math.min(start + length, to + 1);
    if (b > a) gaps.push([a - from, b - a]);
  }
  return {
    ...index,
    t0: index.t0 + from * index.step,
    count: to - from + 1,
    gaps,
  };
}
