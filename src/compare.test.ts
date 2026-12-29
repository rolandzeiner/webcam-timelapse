import { describe, expect, it } from "vite-plus/test";

import { farDay, farEnd, splitAt } from "./compare";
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
  it("is the oldest day with frames", () => {
    const days = [day(0, 0), day(10), day(20), day(30)];
    expect(farDay(days, 35)).toBe(days[1]);
  });

  it("is the newest from the oldest day", () => {
    const days = [day(0), day(10), day(20, 0)];
    expect(farDay(days, 4)).toBe(days[1]);
  });

  it("is null with frames on one day only", () => {
    expect(farDay([day(0), day(10, 0)], 4)).toBeNull();
    expect(farDay([], 0)).toBeNull();
  });
});

describe("farEnd", () => {
  it("is the first picture, or from there the last", () => {
    const present = Uint8Array.from([0, 1, 0, 1, 1, 0]);
    expect([1, 3, 4].map((position) => farEnd(present, position))).toEqual([4, 1, 1]);
    expect(farEnd(new Uint8Array(3), 1)).toBeNull();
  });
});
