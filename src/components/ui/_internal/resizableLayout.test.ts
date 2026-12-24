import { describe, expect, it } from "vitest";
import {
  adjustLayout,
  clampSize,
  initialLayout,
  isCollapsed,
  isPercent,
  resizePanel,
  sameLayout,
  toPercent,
  validateLayout,
  type PanelConstraints,
} from "./resizableLayout";

function panel(overrides: Partial<PanelConstraints> = {}): PanelConstraints {
  const minSize = overrides.minSize ?? 0;
  const collapsedSize = overrides.collapsedSize ?? 0;
  return {
    minSize,
    maxSize: 100,
    collapsible: false,
    collapsedSize,
    collapsedThreshold: (minSize - collapsedSize) / 2,
    disabled: false,
    ...overrides,
  };
}

function close(actual: readonly number[], expected: number[]) {
  expect(actual).toHaveLength(expected.length);
  actual.forEach((size, i) => expect(size).toBeCloseTo(expected[i], 3));
}

describe("toPercent", () => {
  it("reads percentages without a measured group", () => {
    expect(toPercent("30%", 0)).toBe(30);
    expect(toPercent("25", 0)).toBe(25);
    expect(toPercent(" 12.5 % ", 0)).toBe(12.5);
    expect(toPercent(undefined, 500)).toBeUndefined();
    expect(toPercent("wide", 500)).toBeUndefined();
  });

  it("converts pixels, font and viewport units once the group has a size", () => {
    expect(toPercent(200, 0)).toBeUndefined();
    expect(toPercent(200, 800)).toBe(25);
    expect(toPercent("100px", 400)).toBe(25);
    document.documentElement.style.fontSize = "10px";
    expect(toPercent("4rem", 400)).toBe(10);
    const element = document.createElement("div");
    element.style.fontSize = "20px";
    document.body.append(element);
    expect(toPercent("2em", 400, element)).toBe(10);
    element.remove();
    document.documentElement.style.fontSize = "";
    expect(toPercent("10vw", window.innerWidth)).toBeCloseTo(10, 5);
    expect(toPercent("10vh", window.innerHeight)).toBeCloseTo(10, 5);
  });

  it("tells percentages apart from other sizes", () => {
    expect(isPercent("30%")).toBe(true);
    expect(isPercent("30")).toBe(true);
    expect(isPercent("30px")).toBe(false);
    expect(isPercent(30)).toBe(false);
    expect(isPercent(undefined)).toBe(false);
    expect(isPercent("auto")).toBe(false);
  });
});

describe("clampSize and validateLayout", () => {
  it("keeps sizes within the limits, collapsing when closer to the collapsed size", () => {
    const c = panel({ minSize: 20, maxSize: 60, collapsible: true });
    expect(clampSize(70, c)).toBe(60);
    expect(clampSize(15, c)).toBe(20);
    expect(clampSize(8, c)).toBe(0);
    expect(clampSize(5, panel({ minSize: 20 }))).toBe(20);
    expect(isCollapsed(0, c)).toBe(true);
    expect(isCollapsed(0, panel({ minSize: 20 }))).toBe(false);
  });

  it("spreads the difference so the layout adds up to 100", () => {
    close(validateLayout([30, 30], [panel(), panel()]), [70, 30]);
    close(validateLayout([80, 80], [panel({ minSize: 10 }), panel({ minSize: 10 })]), [20, 80]);
    // Disabled panels absorb last; collapsed panels stay collapsed.
    close(validateLayout([20, 20, 0], [panel({ disabled: true }), panel(), panel({ minSize: 10, collapsible: true })]), [20, 80, 0]);
    close(validateLayout([Number.NaN, 50], [panel(), panel()]), [50, 50]);
  });

  it("scales limits that cannot all hold", () => {
    close(validateLayout([60, 60], [panel({ minSize: 60 }), panel({ minSize: 60 })]), [50, 50]);
    close(validateLayout([0, 0], [panel({ maxSize: 0 }), panel({ maxSize: 0 })]), [50, 50]);
  });

  it("shares what is left between panels without a default", () => {
    close(initialLayout([30, undefined, undefined], [panel(), panel(), panel()]), [30, 35, 35]);
    close(initialLayout([undefined, undefined], [panel(), panel()]), [50, 50]);
    close(initialLayout([60, 60], [panel(), panel()]), [40, 60]);
  });
});

describe("adjustLayout", () => {
  const three = [panel({ minSize: 10 }), panel({ minSize: 10 }), panel({ minSize: 10 })];

  it("grows the panel on one side and takes from the other, nearest first", () => {
    close(adjustLayout([30, 40, 30], three, 0, 10, "pointer"), [40, 30, 30]);
    close(adjustLayout([30, 40, 30], three, 0, 45, "pointer"), [75, 10, 15]);
    close(adjustLayout([30, 40, 30], three, 1, -25, "pointer"), [30, 15, 55]);
    close(adjustLayout([30, 40, 30], three, 1, -40, "pointer"), [20, 10, 70]);
    close(adjustLayout([30, 40, 30], three, 0, 100, "keyboard"), [80, 10, 10]);
  });

  it("stops at the growing panel's maximum and ignores no-ops", () => {
    const capped = [panel({ maxSize: 50 }), panel()];
    close(adjustLayout([40, 60], capped, 0, 30, "pointer"), [50, 50]);
    const same = [40, 60];
    expect(adjustLayout(same, capped, 0, 0, "pointer")).toBe(same);
    expect(adjustLayout(same, capped, 1, 10, "pointer")).toBe(same);
    expect(adjustLayout([50, 50], capped, 0, 10, "pointer")).toEqual([50, 50]);
    expect(adjustLayout([10, 90], [panel({ minSize: 10 }), panel()], 0, -5, "pointer")).toEqual([10, 90]);
    expect(adjustLayout([40, 60], [panel({ disabled: true }), panel()], 0, 10, "pointer")).toEqual([40, 60]);
    // Disabled panels on the giving side are skipped.
    close(adjustLayout([30, 40, 30], [panel(), panel({ disabled: true }), panel()], 0, 10, "pointer"), [40, 40, 20]);
  });

  it("collapses on a drag only past the threshold", () => {
    const sidebar = [panel({ minSize: 20, collapsible: true }), panel()];
    close(adjustLayout([30, 70], sidebar, 0, -15, "pointer"), [20, 80]);
    close(adjustLayout([30, 70], sidebar, 0, -21, "pointer"), [0, 100]);
    // Keyboard collapses as soon as the panel would go below its minimum.
    close(adjustLayout([22, 78], sidebar, 0, -5, "keyboard"), [0, 100]);
    // The imperative API collapses only when asked for the collapsed size.
    close(adjustLayout([30, 70], sidebar, 0, -20, "imperative"), [20, 80]);
    close(adjustLayout([30, 70], sidebar, 0, -30, "imperative"), [0, 100]);
  });

  it("does not collapse when the other side cannot take the space", () => {
    const tight = [panel({ minSize: 20, collapsible: true }), panel({ maxSize: 75 })];
    close(adjustLayout([30, 70], tight, 0, -25, "keyboard"), [25, 75]);
  });

  it("opens a collapsed panel at its minimum, on a drag only past the threshold", () => {
    const sidebar = [panel({ minSize: 20, collapsible: true }), panel()];
    expect(adjustLayout([0, 100], sidebar, 0, 5, "pointer")).toEqual([0, 100]);
    close(adjustLayout([0, 100], sidebar, 0, 12, "pointer"), [20, 80]);
    close(adjustLayout([0, 100], sidebar, 0, 5, "keyboard"), [20, 80]);
    close(adjustLayout([0, 100], sidebar, 0, 35, "pointer"), [35, 65]);
    // A collapsed panel on the giving side stays collapsed.
    const both = [panel(), panel({ minSize: 20, collapsible: true })];
    expect(adjustLayout([100, 0], both, 0, 10, "pointer")).toEqual([100, 0]);
    // It cannot open when the other side has less than its minimum to give.
    const full = [panel({ minSize: 20, collapsible: true }), panel({ minSize: 90 })];
    expect(adjustLayout([0, 100], full, 0, 30, "keyboard")).toEqual([0, 100]);
  });

  it("resizes one panel against its neighbour", () => {
    const two = [panel(), panel()];
    close(resizePanel([40, 60], two, 0, 25), [25, 75]);
    close(resizePanel([40, 60], two, 1, 70), [30, 70]);
    close(resizePanel([40, 60], two, 1, 50), [50, 50]);
    expect(resizePanel([100], [panel()], 0, 50)).toEqual([100]);
  });

  it("compares layouts loosely", () => {
    expect(sameLayout([25, 75], [25.0000001, 74.9999999])).toBe(true);
    expect(sameLayout([25, 75], [26, 74])).toBe(false);
    expect(sameLayout([25, 75], [25, 75, 0])).toBe(false);
  });
});
