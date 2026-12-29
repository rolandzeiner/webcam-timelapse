// @vitest-environment happy-dom

/**
 * One picture per day: the button, the time, and everything that moves the
 * playhead keeping to those pictures.
 *
 * Which picture a day gets is days.test.ts's job; this checks that the card
 * goes by it.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";

import "./webcam-timelapse-card";
import { CARD_TAG, CARD_VERSION, WS_EXPORT_START, WS_INDEX } from "./const";
import type { FrameIndex } from "./frames";
import type { HomeAssistant, WebcamTimelapseCardConfig } from "./types";

type Card = HTMLElement & {
  hass: HomeAssistant;
  setConfig: (c: unknown) => void;
  updateComplete: Promise<unknown>;
};

const VIENNA = "Europe/Vienna";
const STEP = 600;
const DAY = 144;
/** 2026-11-28 00:00 Vienna. */
const T0 = Math.floor(Date.parse("2026-11-27T23:00:00Z") / 1000);
/** Five whole days and the first 18 hours of a sixth. */
const COUNT = 5 * DAY + 108;
const NOON = 72;

const INDEX: FrameIndex = {
  base: "/api/webcam_timelapse/frames/x/",
  ext: ".webp",
  step: STEP,
  t0: T0,
  count: COUNT,
  // 2026-11-30 has frames until 09:00 only.
  gaps: [[2 * DAY + 54, DAY - 54]],
  retention_days: 14,
  online: true,
  newest_slot: T0 + (COUNT - 1) * STEP,
};

let served: FrameIndex = INDEX;
let calls: ReturnType<typeof vi.fn>;

function hass(): HomeAssistant {
  calls = vi.fn((msg: { type: string }) =>
    Promise.resolve(
      msg.type === WS_INDEX
        ? served
        : msg.type === "webcam_timelapse/card_version"
          ? { version: CARD_VERSION }
          : msg.type === WS_EXPORT_START
            ? { state: "running", done: 0, total: 1 }
            : { luma: [] },
    ),
  );
  return {
    states: { "camera.garden": { entity_id: "camera.garden", state: "idle", attributes: {} } },
    locale: { language: "en" },
    config: { time_zone: VIENNA },
    callWS: calls,
    fetchWithAuth: () => Promise.resolve(new Response(new Blob(["webp"]))),
  } as unknown as HomeAssistant;
}

const root = (el: Card): ShadowRoot => el.shadowRoot!;
const scrubber = (el: Card): HTMLInputElement =>
  root(el).querySelector<HTMLInputElement>('.timeline input[type="range"]')!;
const at = (el: Card): number => Number(scrubber(el).value);
const button = (el: Card, selector: string): HTMLElement & { disabled: boolean } =>
  root(el).querySelector<HTMLElement & { disabled: boolean }>(selector)!;
const speed = (el: Card): string => button(el, ".speed").textContent.trim();
const timePicker = (el: Card): HTMLInputElement | null =>
  root(el).querySelector<HTMLInputElement>('input[type="time"]');

async function settled(el: Card): Promise<void> {
  await el.updateComplete;
  await el.updateComplete;
}

async function mount(config: Partial<WebcamTimelapseCardConfig> = {}): Promise<Card> {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:frame");
  const el = document.createElement(CARD_TAG) as Card;
  el.setConfig({ type: `custom:${CARD_TAG}`, camera_entity: "camera.garden", ...config });
  el.hass = hass();
  document.body.appendChild(el);
  await vi.waitFor(() => expect(scrubber(el)).not.toBeNull());
  await settled(el);
  return el;
}

async function press(el: Card, selector: string): Promise<void> {
  button(el, selector).click();
  await settled(el);
}

/** Drag the thumb to a position, the way the browser reports it. */
async function drag(el: Card, position: number): Promise<void> {
  const input = scrubber(el);
  input.value = String(position);
  input.dispatchEvent(new Event("input"));
  await settled(el);
}

beforeEach(() => {
  document.body.innerHTML = "";
  served = INDEX;
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("one picture per day", () => {
  it("is off until its button is pressed, then covers the whole archive", async () => {
    const el = await mount();
    expect(button(el, ".daily").getAttribute("aria-pressed")).toBe("false");
    expect(timePicker(el)).toBeNull();
    expect(at(el)).toBe(COUNT - 1);

    await press(el, ".daily");

    expect(button(el, ".daily").getAttribute("aria-pressed")).toBe("true");
    expect(timePicker(el)!.value).toBe("12:00");
    // The noon picture of the day that was on screen.
    expect(at(el)).toBe(5 * DAY + NOON);
    expect([scrubber(el).min, scrubber(el).max]).toEqual(["0", String(COUNT - 1)]);
  });

  it("steps from day to day and passes over one without a picture near the time", async () => {
    const el = await mount({ one_per_day: true });
    expect(at(el)).toBe(5 * DAY + NOON);

    const seen: number[] = [];
    for (let i = 0; i < 4; i++) {
      await press(el, ".timerow .step");
      seen.push(at(el));
    }

    // The 30th's last frame is from 08:50, three hours off.
    expect(seen).toEqual([4 * DAY + NOON, 3 * DAY + NOON, DAY + NOON, NOON]);
    expect(button(el, ".day-step").disabled).toBe(true);
  });

  it("keeps the thumb and the arrow keys on those pictures", async () => {
    const el = await mount({ one_per_day: true });

    await drag(el, 3 * DAY + 10);
    expect(at(el)).toBe(3 * DAY + NOON);
    // Still the same day: nothing to redraw, and the thumb goes back anyway.
    await drag(el, 3 * DAY + 20);
    expect(at(el)).toBe(3 * DAY + NOON);

    const key = new KeyboardEvent("keydown", { key: "ArrowRight", cancelable: true });
    scrubber(el).dispatchEvent(key);
    await settled(el);
    expect(key.defaultPrevented).toBe(true);
    expect(at(el)).toBe(4 * DAY + NOON);
  });

  it("moves to the same day's picture when the time changes", async () => {
    const el = await mount({ one_per_day: true, daily_time: "15:00" });
    expect(at(el)).toBe(5 * DAY + 90);

    const input = timePicker(el)!;
    input.value = "00:30";
    input.dispatchEvent(new Event("change"));
    await settled(el);
    expect(at(el)).toBe(5 * DAY + 3);

    input.value = "";
    input.dispatchEvent(new Event("change"));
    await settled(el);
    expect(input.value).toBe("00:30");
  });

  it("plays slower, and gives the speed back", async () => {
    const el = await mount({ speed: 32 });
    await press(el, ".daily");
    expect(speed(el)).toBe("4×");
    await press(el, ".daily");
    expect(speed(el)).toBe("32×");
  });

  it("is not live on the newest frame, which stands for its day", async () => {
    // The last frame, 17:50, is the picture of its day.
    const el = await mount({ daily_time: "17:50" });
    expect(root(el).querySelector(".badge.live")).not.toBeNull();
    await press(el, ".daily");
    expect(at(el)).toBe(COUNT - 1);
    expect(root(el).querySelector(".badge.live")).toBeNull();
    expect(button(el, ".now").getAttribute("aria-pressed")).toBe("false");
  });

  it.each([86_400, 43_200])(
    "covers the whole archive with a capture every %d seconds",
    async (step) => {
      served = { ...INDEX, step, count: 30, gaps: [], newest_slot: T0 + 29 * step };
      const el = await mount({ day_timeline: true });
      expect([scrubber(el).min, scrubber(el).max]).toEqual(["0", "29"]);
    },
  );

  it("leaves for the live picture", async () => {
    const el = await mount({ one_per_day: true });
    await press(el, ".now");
    expect(at(el)).toBe(COUNT - 1);
    expect(button(el, ".daily").getAttribute("aria-pressed")).toBe("false");
  });

  it("says so when no day has a picture near the time", async () => {
    served = { ...INDEX, count: 20, gaps: [], newest_slot: T0 + 19 * STEP };
    const el = await mount({ one_per_day: true });
    expect(root(el).querySelector('.daily-empty[role="status"]')!.textContent).toContain("12:00");
  });

  it("has its button and its time on the archive timeline too", async () => {
    const el = await mount({ day_timeline: false });
    await press(el, ".controls .daily");
    expect(root(el).querySelector('.daily-row input[type="time"]')).not.toBeNull();
    expect(at(el)).toBe(5 * DAY + NOON);
  });

  it("exports the same pictures", async () => {
    const el = await mount({ one_per_day: true });
    await press(el, ".export-toggle");
    expect(root(el).querySelector(".export-panel")!.textContent).toContain("12:00");
    await press(el, ".export-go");
    const request = calls.mock.calls
      .map((call) => call[0] as Record<string, unknown>)
      .find((message) => message.type === WS_EXPORT_START)!;
    expect(request).toMatchObject({ daily_time: "12:00", fps: 5 });
  });
});

describe("when the oldest frames expire", () => {
  it("keeps the playhead on the frame the viewer chose", async () => {
    const el = await mount();
    await press(el, ".day-step");
    const slot = T0 + at(el) * STEP;

    // Two frames gone at the front, two new ones at the end.
    served = { ...INDEX, t0: T0 + 2 * STEP, gaps: [[2 * DAY + 52, DAY - 54]] };
    document.dispatchEvent(new Event("visibilitychange"));
    await vi.waitFor(() => expect(Number(scrubber(el).min)).toBe(4 * DAY - 2));

    expect(served.t0! + at(el) * STEP).toBe(slot);
  });
});
