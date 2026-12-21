import type { ComponentType, ReactNode } from "react";

/**
 * Shared frame for the seasonal SVG art (#518). Colors come from the theme palette that SeasonalChapter and
 * SeasonalHeroEffect set as CSS variables; outside a theme every role falls back to `currentColor`, so an asset is
 * still one clean color. Inline SVG on purpose: an <img src="*.svg"> cannot read CSS variables. Shapes with rotational
 * symmetry are written out as one path (precomputed, rounded to 0.01) to keep the markup small.
 */

export interface ArtProps {
  /** Block size in px (or any CSS length); the width follows the viewBox. Default 24. */
  size?: number | string;
  className?: string;
}

/** Palette roles. No hex values: the fallback is the surrounding text color. */
export const INK = "var(--seasonal-ink, currentColor)";
export const ACCENT = "var(--seasonal-accent, currentColor)";
export const ALT = "var(--seasonal-accent-alt, currentColor)";

export function Svg({ width, height, size = 24, className, children }: ArtProps & { width: number; height: number; children: ReactNode }) {
  const blockSize = typeof size === "number" ? `${size}px` : size;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      style={{ height: blockSize, width: "auto", aspectRatio: `${width} / ${height}` }}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/** Stroke defaults for line art; a zero-length segment (`M x y h0`) then draws a round dot. */
export const ROUND = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** What a pack's art module gives the site. */
export interface PackDecor {
  /** Under the home greeting and on the footer rule. */
  divider: ComponentType<ArtProps>;
  /** The hero effect's sprite, for packs whose effect uses one. */
  sprite?: ComponentType<ArtProps>;
  /** The large drawing that takes the sakura's place on the home hero (48 x 48). */
  crest: ComponentType<ArtProps>;
  /** Small square pieces: the first fills the hero seal, all of them dress the support panel. */
  marks: readonly [ComponentType<ArtProps>, ...ComponentType<ArtProps>[]];
}
