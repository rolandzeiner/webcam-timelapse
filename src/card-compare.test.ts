// @vitest-environment happy-dom

/**
 * Before and after: which frame each side shows, which one the timeline
 * moves, and where the divider goes.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";

import "./webcam-timelapse-card";
import { CARD_TAG, CARD_VERSION, WS_INDEX } from "./const";
import type { FrameIndex } from "./frames";
import type { HomeAssistant, WebcamTimelapseCardConfig } from "./types";

type Card = HTMLElement & {
  hass: HomeAssistant;
  setConfig: (c: unknown) => void;
  updateComplete: Promise<unknown>;
};

const STEP = 600;
const DAY = 144;
/** 2026-11-28 00:00 Vienna. */
const T0 = Math.floor(Date.parse("2026-11-27T23:00:00Z") / 1000);
/** Four whole days and the first 12 hours of a fifth. */
const COUNT = 4 * DAY + 73;

const INDEX: FrameIndex = {
  base: "/api/webcam_timelapse/frames/x/",
  ext: ".webp",
  step: STEP,
  t0: T0,
  count: COUNT,
  gaps: [],
  retention_days: 14,
  online: true,
  newest_slot: T0 + (COUNT - 1) * STEP,
};

let served: FrameIndex;
/** Frames the server answers with an error, by position in INDEX. */
let missing: Set<number>;
/** Every frame asked for, with the size. */
let fetched: string[];
const LIVE = "https://ha.test/api/camera_proxy/camera.garden?token=x";

const source = (position: number): string => `blob:${T0 + position * STEP}`;

function hass(): HomeAssistant {
  return {
    states: {
      "camera.garden": {
        entity_id: "camera.garden",
        state: "idle",
        attributes: { entity_picture: LIVE },
      },
      "sensor.t": { entity_id: "sensor.t", state: "4", attributes: {} },
    },
    locale: { language: "en" },
    config: { time_zone: "Europe/Vienna" },
    callWS: (msg: { type: string }) =>
      Promise.resolve(
        msg.type === WS_INDEX
          ? served
          : msg.type === "webcam_timelapse/card_version"
            ? { version: CARD_VERSION }
            : { luma: [] },
      ),
    fetchWithAuth: (path: string) => {
      fetched.push(path.slice(INDEX.base.length));
      const slot = Number(/(\d{9,})\.webp/.exec(path)![1]);
      return Promise.resolve(
        missing.has((slot - T0) / STEP)
          ? new Response(null, { status: 404 })
          : { ok: true, status: 200, blob: () => Promise.resolve({ slot }) },
      );
    },
  } as unknown as HomeAssistant;
}

const root = (el: Card): ShadowRoot => el.shadowRoot!;
const query = <T extends HTMLElement>(el: Card, selector: string): T | null =>
  root(el).querySelector<T>(selector);
const at = (el: Card): number =>
  Number(query<HTMLInputElement>(el, '.timeline input[type="range"]')!.value);
const half = (el: Card, side: string): string | undefined =>
  query<HTMLImageElement>(el, `img.half.${side}`)?.src;
/** The frame on the stage, under the held half. */
const shown = (el: Card): string | undefined =>
  [...root(el).querySelectorAll<HTMLImageElement>("img.layer")].find(
    (layer) => layer.style.zIndex === "2",
  )?.src;
const side = (el: Card, name: string): HTMLElement => query(el, `.side.${name}`)!;
const pressed = (el: Card): string[] =>
  [...root(el).querySelectorAll(".side")].map((b) => b.getAttribute("aria-pressed")!);
const divider = (el: Card): HTMLInputElement => query<HTMLInputElement>(el, ".compare input")!;

async function mount(config: Partial<WebcamTimelapseCardConfig> = {}): Promise<Card> {
  const el = document.createElement(CARD_TAG) as Card;
  el.setConfig({ type: `custom:${CARD_TAG}`, camera_entity: "camera.garden", ...config });
  el.hass = hass();
  document.body.appendChild(el);
  await vi.waitFor(() => expect(query(el, '.timeline input[type="range"]')).not.toBeNull());
  await el.updateComplete;
  return el;
}

async function press(el: Card, selector: string): Promise<void> {
  query(el, selector)!.click();
  await el.updateComplete;
  await el.updateComplete;
}

async function comparing(config: Partial<WebcamTimelapseCardConfig> = {}): Promise<Card> {
  const el = await mount(config);
  await press(el, ".compare-toggle");
  await vi.waitFor(() => expect(query(el, ".half")).not.toBeNull());
  return el;
}

function point(el: Card, type: string, x: number, pointerId = 1): void {
  const event = new PointerEvent(type, { clientX: x, pointerId, button: 0, bubbles: true });
  query(el, ".compare")!.dispatchEvent(event);
}

beforeEach(() => {
  document.body.innerHTML = "";
  served = INDEX;
  missing = new Set();
  fetched = [];
  vi.spyOn(URL, "createObjectURL").mockImplementation(
    (blob) => `blob:${(blob as unknown as { slot: number }).slot}`,
  );
  vi.spyOn(HTMLImageElement.prototype, "decode").mockResolvedValue(undefined);
  vi.spyOn(HTMLImageElement.prototype, "complete", "get").mockReturnValue(true);
  vi.spyOn(HTMLImageElement.prototype, "naturalWidth", "get").mockReturnValue(1024);
  vi.spyOn(HTMLImageElement.prototype, "naturalHeight", "get").mockReturnValue(768);
  vi.spyOn(HTMLImageElement.prototype, "currentSrc", "get").mockImplementation(function (
    this: HTMLImageElement,
  ) {
    return this.src;
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("before and after", () => {
  it("starts with the oldest day at the same clock time on the left", async () => {
    const el = await comparing();
    expect(half(el, "left")).toBe(source(72));
    expect(half(el, "right")).toBeUndefined();
    expect(pressed(el)).toEqual(["false", "true"]);
    expect(side(el, "left").textContent).toContain("11/28");
    expect(side(el, "right").textContent).toContain("12/02");
    // One stamp per side instead of the picture's own.
    expect(query(el, ".stamp")).toBeNull();
  });

  it("moves only the right side with the timeline", async () => {
    const el = await comparing();
    await press(el, ".day-step");
    expect(at(el)).toBe(3 * DAY + 72);
    expect(half(el, "left")).toBe(source(72));
    expect(side(el, "right").textContent).toContain("12/01");
  });

  it("changes sides without moving either picture", async () => {
    const el = await comparing();
    await press(el, ".side.left");
    await vi.waitFor(() => expect(half(el, "left")).toBeUndefined());

    expect(pressed(el)).toEqual(["true", "false"]);
    expect(at(el)).toBe(72);
    expect(half(el, "right")).toBe(source(COUNT - 1));
    expect(side(el, "left").textContent).toContain("11/28");
  });

  it("keeps the held frame when the oldest ones expire", async () => {
    const el = await comparing();
    served = { ...INDEX, t0: T0 + 2 * STEP };
    document.dispatchEvent(new Event("visibilitychange"));
    await vi.waitFor(() => expect(side(el, "right").textContent).toContain("12:20"));
    await press(el, ".side.left");
    await vi.waitFor(() => expect(pressed(el)).toEqual(["true", "false"]));
    expect(served.t0! + at(el) * STEP).toBe(T0 + 72 * STEP);
  });

  it("puts the newest day on the right when the oldest is on screen", async () => {
    const el = await mount();
    for (let i = 0; i < 4; i++) await press(el, ".day-step");
    expect(at(el)).toBe(72);
    await press(el, ".compare-toggle");
    await vi.waitFor(() => expect(half(el, "right")).toBe(source(COUNT - 1)));
    expect(pressed(el)).toEqual(["true", "false"]);
  });

  it("compares the pictures of one picture per day", async () => {
    const el = await comparing({ one_per_day: true, daily_time: "08:00" });
    expect(half(el, "left")).toBe(source(48));
    expect(at(el)).toBe(4 * DAY + 48);
  });

  it("takes the last picture when the oldest day has none near the time", async () => {
    // The first day starts at noon, four hours after the wanted picture.
    served = { ...INDEX, gaps: [[0, 72]] };
    const el = await comparing({ one_per_day: true, daily_time: "08:00" });
    expect(half(el, "left")).toBe(source(DAY + 48));

    await press(el, ".compare-toggle");
    for (let i = 0; i < 3; i++) await press(el, ".day-step");
    expect(at(el)).toBe(DAY + 48);
    await press(el, ".compare-toggle");
    await vi.waitFor(() => expect(half(el, "right")).toBe(source(4 * DAY + 48)));
  });

  it("shows the newest frame as stored, and the live picture again afterwards", async () => {
    const el = await mount();
    await vi.waitFor(() => expect(shown(el)).toBe(LIVE));
    expect(query(el, ".badge.live")).not.toBeNull();

    await press(el, ".compare-toggle");
    await vi.waitFor(() => expect(shown(el)).toBe(source(COUNT - 1)));
    expect(query(el, ".now")!.getAttribute("aria-pressed")).toBe("false");

    await press(el, ".compare-toggle");
    await vi.waitFor(() => expect(shown(el)).toBe(LIVE));
  });

  it("holds a sharp frame when opened during fast playback", async () => {
    served = { ...INDEX, sizes: [640, 1280], frame_size: [2560, 1440] };
    vi.spyOn(window, "devicePixelRatio", "get").mockReturnValue(2);
    const el = await mount({ speed: 32 });
    await press(el, ".play");
    fetched = [];
    await press(el, ".compare-toggle");
    await vi.waitFor(() => expect(half(el, "left") ?? half(el, "right")).toBeDefined());
    const held = Number((half(el, "left") ?? half(el, "right"))!.slice("blob:".length));
    expect(fetched).toContain(`${held}.webp?w=1280`);
    await press(el, ".play");
  });

  it("says so on the side whose frame does not load", async () => {
    missing = new Set([72]);
    const el = await comparing();
    expect(query(el, ".half.left.empty")!.textContent).not.toBe("");
  });

  it("puts the divider where the pointer goes, and back when the page scrolls", async () => {
    const el = await comparing();
    vi.spyOn(query(el, ".compare")!, "getBoundingClientRect").mockReturnValue({
      left: 0,
      width: 200,
    } as DOMRect);

    point(el, "pointerdown", 100);
    point(el, "pointermove", 60);
    await el.updateComplete;
    expect(divider(el).value).toBe("30");
    // A second finger does not take over.
    point(el, "pointermove", 180, 2);
    point(el, "pointercancel", 60);
    await el.updateComplete;
    expect(divider(el).value).toBe("50");

    point(el, "pointerdown", 150);
    point(el, "pointerup", 150);
    await el.updateComplete;
    expect(divider(el).value).toBe("75");
    expect(query(el, ".compare")!.style.getPropertyValue("--wtl-split")).toBe("75%");
  });

  it("moves the divider from the keyboard", async () => {
    const el = await comparing();
    divider(el).value = "20";
    divider(el).dispatchEvent(new Event("input"));
    await el.updateComplete;
    expect(divider(el).getAttribute("aria-valuetext")).toBe("20 %");
  });

  it("opens nothing on a tap, and gives way to the export panel", async () => {
    const el = await comparing();
    await press(el, ".compare");
    expect(document.body.querySelector('[role="dialog"]')).toBeNull();

    await press(el, ".export-toggle");
    expect(query(el, ".compare")).toBeNull();
    await press(el, ".compare-toggle");
    expect(query(el, ".export-panel")).toBeNull();
    expect(query(el, ".compare")).not.toBeNull();
  });

  it("hides the readings, and brings them back", async () => {
    const el = await comparing({ entities: [{ entity: "sensor.t" }] });
    expect(query(el, ".readout")).toBeNull();
    await press(el, ".compare-toggle");
    expect(query(el, ".compare")).toBeNull();
    expect(query(el, ".readout")).not.toBeNull();
  });

  it("has no button when switched off", async () => {
    const el = await mount({ show_compare: false });
    expect(query(el, ".compare-toggle")).toBeNull();
  });
});
