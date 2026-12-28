/**
 * Two moments of the archive on one picture, with a divider between them.
 *
 * Pure module: no DOM, no Lit. One side follows the playhead, so the whole
 * timeline (scrubber, date, steps, playback) works on it; the other holds
 * still. The side that holds still is kept by its slot, not its grid
 * position, because positions shift when the oldest frames expire.
 */

import { type ArchiveDay, dayAt, dayWithFrames } from "./days";

export type Side = "left" | "right";
export const SIDES = ["left", "right"] as const satisfies readonly Side[];

/** A side that holds still. */
interface HeldFrame {
  /** Its moment, epoch seconds. */
  slot: number;
  /** Its picture; undefined while it loads, null when it could not be loaded. */
  src?: string | null;
}

export interface Comparison {
  /** The side the timeline moves. */
  active: Side;
  /** The other side's frame, and for the length of a switch both. */
  held: Partial<Record<Side, HeldFrame>>;
}

/** Percent of the picture's width at `x`, in whole steps. */
export function splitAt(x: number, box: { left: number; width: number }): number {
  if (box.width <= 0) return 50;
  return Math.round(Math.min(1, Math.max(0, (x - box.left) / box.width)) * 100);
}

/**
 * What to put next to the picture on screen: the oldest day on the left, or
 * from the oldest day the newest one on the right. Null when the archive
 * has frames on fewer than two days.
 */
export function farDay(
  days: readonly ArchiveDay[],
  position: number,
): { day: ArchiveDay; side: Side } | null {
  const first = dayWithFrames(days, 0, 1);
  const last = dayWithFrames(days, days.length - 1, -1);
  if (first < 0 || first === last) return null;
  return dayAt(days, position) <= first
    ? { day: days[last]!, side: "right" }
    : { day: days[first]!, side: "left" };
}
