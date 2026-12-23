"use client";

/**
 * Layout math for Resizable (#356 phase B): sizes are percentages of the space the panels share
 * (the group minus its dividers), in DOM order. Pure functions, no DOM except `toPercent` for font / viewport units.
 */

/** A number is pixels; a string is a percentage ("30%" or "30") or carries a unit: px, rem, em, vh, vw. */
export type SizeInput = number | string;

export interface PanelConstraints {
  minSize: number;
  maxSize: number;
  collapsible: boolean;
  collapsedSize: number;
  /** How far past `minSize` (or `collapsedSize`) a drag goes before the panel collapses (or expands). */
  collapsedThreshold: number;
  disabled: boolean;
}

export type Trigger = "pointer" | "keyboard" | "imperative";

const EPSILON = 0.001;

export const near = (a: number, b: number) => Math.abs(a - b) < EPSILON;

const SIZE = /^(-?(?:\d+(?:\.\d+)?|\.\d+)) *(%|px|rem|em|vh|vw)?$/;

/**
 * Converts a size to a percentage of `available` pixels. Returns undefined while a pixel-based size cannot be
 * converted yet (before the group is measured, or on the server).
 */
export function toPercent(value: SizeInput | undefined, available: number, element?: Element | null): number | undefined {
  if (value === undefined) return undefined;
  let px: number;
  if (typeof value === "number") px = value;
  else {
    const match = SIZE.exec(value.trim());
    if (!match) return undefined;
    const amount = Number(match[1]);
    const unit = match[2] ?? "%";
    if (unit === "%") return amount;
    if (unit === "px") px = amount;
    else {
      if (typeof window === "undefined") return undefined;
      if (unit === "vh") px = (amount * window.innerHeight) / 100;
      else if (unit === "vw") px = (amount * window.innerWidth) / 100;
      else {
        const source = unit === "rem" ? document.documentElement : (element ?? document.documentElement);
        px = amount * (parseFloat(getComputedStyle(source).fontSize) || 16);
      }
    }
  }
  return available > 0 ? (px / available) * 100 : undefined;
}

/** True when the size is a percentage, so it can be laid out before the group is measured. */
export function isPercent(value: SizeInput | undefined) {
  if (value === undefined || typeof value === "number") return false;
  const match = SIZE.exec(value.trim());
  return match !== null && (match[2] ?? "%") === "%";
}

export function isCollapsed(size: number, c: PanelConstraints) {
  return c.collapsible && near(size, c.collapsedSize) && c.collapsedSize < c.minSize;
}

/** Brings one size within the panel's limits; a collapsible panel below its minimum collapses when closer to that. */
export function clampSize(size: number, c: PanelConstraints) {
  if (c.collapsible && size < c.minSize - EPSILON) {
    return size <= (c.collapsedSize + c.minSize) / 2 ? c.collapsedSize : c.minSize;
  }
  return Math.min(c.maxSize, Math.max(c.minSize, size));
}

/** Clamps every size, then spreads what is left over (or missing) so the layout adds up to 100. */
export function validateLayout(sizes: readonly number[], constraints: readonly PanelConstraints[]): number[] {
  const next = sizes.map((size, i) => clampSize(Number.isFinite(size) ? size : 0, constraints[i]));
  let rest = 100 - next.reduce((sum, size) => sum + size, 0);
  // Enabled panels absorb the difference first, then disabled ones; collapsed panels stay collapsed.
  const order = next.map((_, i) => i).sort((a, b) => Number(constraints[a].disabled) - Number(constraints[b].disabled));
  for (const i of order) {
    if (Math.abs(rest) < EPSILON) break;
    const c = constraints[i];
    if (isCollapsed(next[i], c)) continue;
    const target = Math.min(c.maxSize, Math.max(c.minSize, next[i] + rest));
    rest -= target - next[i];
    next[i] = target;
  }
  if (Math.abs(rest) >= EPSILON) {
    // Limits that cannot all hold (minimums above 100, maximums below it): scale instead of leaving a gap.
    const total = next.reduce((sum, size) => sum + size, 0);
    return total > 0 ? next.map((size) => (size / total) * 100) : next.map(() => 100 / next.length);
  }
  return next;
}

/** Sizes from the panels' defaults: panels without one share what is left. */
export function initialLayout(defaults: readonly (number | undefined)[], constraints: readonly PanelConstraints[]) {
  const known = defaults.reduce<number>((sum, size) => sum + (size ?? 0), 0);
  const unknown = defaults.filter((size) => size === undefined).length;
  const share = unknown > 0 ? Math.max(0, 100 - known) / unknown : 0;
  return validateLayout(
    defaults.map((size) => size ?? share),
    constraints,
  );
}

function tryAdjust(
  initial: readonly number[],
  constraints: readonly PanelConstraints[],
  pivot: number,
  delta: number,
  trigger: Trigger,
  allowCollapse: boolean,
): number[] | null {
  const next = initial.slice();
  const growIndex = delta > 0 ? pivot : pivot + 1;
  const grow = constraints[growIndex];
  if (!grow || grow.disabled) return null;
  let amount = Math.abs(delta);

  // A collapsed panel opens to its minimum at once, and on a drag only past the threshold.
  const growSize = initial[growIndex];
  if (isCollapsed(growSize, grow)) {
    if (trigger === "pointer" && amount < grow.collapsedThreshold - EPSILON) return null;
    amount = Math.max(amount, grow.minSize - growSize);
  }
  amount = Math.min(amount, grow.maxSize - growSize);
  if (amount < EPSILON) return null;

  const step = delta > 0 ? 1 : -1;
  let rest = amount;
  let given = 0;
  for (let i = delta > 0 ? pivot + 1 : pivot; i >= 0 && i < initial.length && rest > EPSILON; i += step) {
    const c = constraints[i];
    if (c.disabled) continue;
    const size = next[i];
    let give: number;
    if (isCollapsed(size, c)) give = 0;
    else if (c.collapsible && allowCollapse && size - rest < c.minSize - EPSILON) {
      const requested = size - rest;
      const collapse =
        trigger === "pointer"
          ? c.minSize - requested >= c.collapsedThreshold - EPSILON
          : trigger === "keyboard" || requested <= c.collapsedSize + EPSILON;
      give = collapse ? size - c.collapsedSize : Math.max(0, size - c.minSize);
    } else give = Math.min(rest, Math.max(0, size - c.minSize));
    next[i] = size - give;
    rest -= give;
    given += give;
  }
  if (given < EPSILON) return null;
  // A collapse can free more than was asked; the growing panel takes all of it or the collapse does not happen.
  if (given > grow.maxSize - growSize + EPSILON) return null;
  const grown = growSize + given;
  if (isCollapsed(growSize, grow) && grown < grow.minSize - EPSILON) return null;
  next[growIndex] = grown;
  return next;
}

/**
 * Moves the divider after panel `pivot` by `delta` percent: positive grows the panel before it.
 * The panel on the growing side takes the space; panels on the other side give it, nearest first.
 * Returns `initial` when nothing can move.
 */
export function adjustLayout(
  initial: readonly number[],
  constraints: readonly PanelConstraints[],
  pivot: number,
  delta: number,
  trigger: Trigger,
): readonly number[] {
  if (Math.abs(delta) < EPSILON || pivot < 0 || pivot >= initial.length - 1) return initial;
  return tryAdjust(initial, constraints, pivot, delta, trigger, true) ?? tryAdjust(initial, constraints, pivot, delta, trigger, false) ?? initial;
}

/** Sets one panel's size: the neighbour after it (or before the last panel) gives or takes the difference. */
export function resizePanel(
  initial: readonly number[],
  constraints: readonly PanelConstraints[],
  index: number,
  size: number,
): readonly number[] {
  const delta = size - initial[index];
  if (initial.length < 2) return initial;
  return index < initial.length - 1
    ? adjustLayout(initial, constraints, index, delta, "imperative")
    : adjustLayout(initial, constraints, index - 1, -delta, "imperative");
}

export function sameLayout(a: readonly number[], b: readonly number[]) {
  return a.length === b.length && a.every((size, i) => near(size, b[i]));
}
