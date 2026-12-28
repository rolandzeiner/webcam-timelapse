import { describe, expect, it } from "vite-plus/test";

import { farDay, splitAt } from "./compare";
import type { ArchiveDay } from "./days";

const day = (from: number, frames = 10): ArchiveDay => ({
  date: `2026-12-${String(from / 10 + 1).padStart(2, "0")}`,
  from,
  to: from + 9,
  frames,
});

describe("splitAt", () => {
  it("is the share of the picture's width, inside it", () => {
    const box = { left: 100, width: 400 };
    expect([100, 200, 500].map((x) => splitAt(x, box))).toEqual([0, 25, 100]);
    expect([20, 900].map((x) => splitAt(x, box))).toEqual([0, 100]);
  });

  it("stays in the middle of a picture without a width", () => {
    expect(splitAt(40, { left: 0, width: 0 })).toBe(50);
  });
});

describe("farDay", () => {
  it("puts the oldest day with frames on the left", () => {
    const days = [day(0, 0), day(10), day(20), day(30)];
    expect(farDay(days, 35)).toEqual({ day: days[1], side: "left" });
  });

  it("puts the newest on the right of the oldest day", () => {
    const days = [day(0), day(10), day(20, 0)];
    expect(farDay(days, 4)).toEqual({ day: days[1], side: "right" });
  });

  it("is null with frames on one day only", () => {
    expect(farDay([day(0), day(10, 0)], 4)).toBeNull();
    expect(farDay([], 0)).toBeNull();
  });
});
