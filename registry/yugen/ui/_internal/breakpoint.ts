"use client";

/**
 * Mốc độ rộng dùng chung cho `breakpoint` của AppShell (container query), Sheet và NotificationCenter (media query).
 * Cùng tên với container query của Tailwind (`@lg` … `@5xl`). Chỉ dùng nội bộ — không export qua barrel.
 */
export type BreakpointToken = "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl";

/** Giá trị rem của từng mốc: lg 32 · xl 36 · 2xl 42 · 3xl 48 (768px) · 4xl 56 · 5xl 64. */
export const BREAKPOINT_REM: Record<BreakpointToken, number> = { lg: 32, xl: 36, "2xl": 42, "3xl": 48, "4xl": 56, "5xl": 64 };

/** Media query "rộng ít nhất bằng mốc". */
export function minWidthQuery(breakpoint: BreakpointToken): string {
  return `(min-width: ${BREAKPOINT_REM[breakpoint]}rem)`;
}
