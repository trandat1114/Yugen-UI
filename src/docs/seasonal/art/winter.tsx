import { ACCENT, ALT, INK, ROUND, Svg, type ArtProps, type PackDecor } from "./svg";

/**
 * Winter pack art (#518): flat, line-based, readable from 16 px. Snowflakes draw in `currentColor` (set `color` where
 * they are used); the rest use the palette roles from ./svg.
 */

/** Fern arms: a long ray with two pairs of side branches. */
export function SnowflakeFern(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <path
        {...ROUND}
        stroke="currentColor"
        strokeWidth={1.4}
        d="M12 12V2.6M9.9 4.3 12 6.4l2.1-2.1M10.5 7.6 12 9.1l1.5-1.5M12 12l8.14-4.7M17.62 6.33l-.77 2.87 2.87.77M15.06 8.5l-.55 2.05 2.05.55M12 12l8.14 4.7M19.72 14.03l-2.87.77.77 2.87M16.56 12.9l-2.05.55.55 2.05M12 12v9.4M14.1 19.7 12 17.6l-2.1 2.1M13.5 16.4 12 14.9l-1.5 1.5M12 12l-8.14 4.7M6.38 17.67l.77-2.87-2.87-.77M8.94 15.5l.55-2.05-2.05-.55M12 12 3.86 7.3M4.28 9.97l2.87-.77-.77-2.87M7.44 11.1l2.05-.55-.55-2.05"
      />
    </Svg>
  );
}

/** Stellar plate: a hexagon center and diamond tips. */
export function SnowflakePlate(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <path
        {...ROUND}
        stroke="currentColor"
        strokeWidth={1.3}
        d="M12 9.4 14.3 10.7 14.3 13.3 12 14.6 9.7 13.3 9.7 10.7ZM12 9.4V5.8M14.25 10.7l3.12-1.8M14.25 13.3l3.12 1.8M12 14.6v3.6M9.75 13.3l-3.12 1.8M9.75 10.7 6.63 8.9"
      />
      <path
        fill="currentColor"
        d="M12 1.6 13.6 3.8 12 6 10.4 3.8ZM21.01 6.8 19.9 9.29 17.2 9 18.3 6.51ZM21.01 17.2 18.3 17.49 17.2 15 19.9 14.71ZM12 22.4 10.4 20.2 12 18 13.6 20.2ZM2.99 17.2 4.1 14.71 6.8 15 5.7 17.49ZM2.99 6.8 5.7 6.51 6.8 9 4.1 9.29Z"
      />
    </Svg>
  );
}

/** Simple asterisk with round ends; the quietest of the three. */
export function SnowflakeDot(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <g {...ROUND} stroke="currentColor">
        <path strokeWidth={1.3} d="M12 5.2v13.6M17.89 8.6 6.11 15.4M17.89 15.4 6.11 8.6" />
        <path strokeWidth={3.2} d="M12 3.2h0M19.62 7.6h0M19.62 16.4h0M12 20.8h0M4.38 16.4h0M4.38 7.6h0M12 12h0" />
      </g>
    </Svg>
  );
}

/** A slender pine branch with a pair of berries at the base. 48 x 24. */
export function PineBranch(props: ArtProps) {
  return (
    <Svg width={48} height={24} {...props}>
      <path {...ROUND} stroke={INK} strokeWidth={1.3} d="M3 19C15 17 28 12 45 5" />
      <path
        {...ROUND}
        stroke={ACCENT}
        strokeWidth={1.2}
        d="M5.9 18.5l4.5 2.4M5.9 18.5l3.2-4M8.5 17.9l4.4 2.2M8.5 17.9l3-4M11.1 17.3l4.4 2.1M11.1 17.3l2.8-4M13.8 16.5l4.3 1.9M13.8 16.5l2.7-3.9M16.5 15.7l4.3 1.8M16.5 15.7l2.5-3.9M19.3 14.8l4.2 1.7M19.3 14.8l2.4-3.8M22.1 13.9l4.1 1.6M22.1 13.9l2.3-3.8M25.1 12.8l4 1.5M25.1 12.8l2.2-3.7M28.1 11.7l3.9 1.4M28.1 11.7l2.1-3.6M31.1 10.6l3.8 1.3M31.1 10.6l2-3.6M34.3 9.3l3.7 1.3M34.3 9.3l1.9-3.5M37.6 8l3.6 1.2M37.6 8l1.8-3.4M41 6.6l3.5 1.1M41 6.6l1.7-3.3"
      />
      <path {...ROUND} stroke={ALT} strokeWidth={3} d="M5.2 21.2h0M8.6 21.8h0" />
    </Svg>
  );
}

/** Five-point star with rounded tips and one small sparkle. */
export function WinterStar(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <path
        fill={ALT}
        stroke={ALT}
        strokeWidth={1.2}
        strokeLinejoin="round"
        d="M12 3.2 14.5 9.4 21.1 9.8 16 14.1 17.6 20.6 12 17 6.4 20.6 8 14.1 2.9 9.8 9.5 9.4Z"
      />
      <path fill={ACCENT} d="M20.4 1.2 21 2.9 22.7 3.5 21 4.1 20.4 5.8 19.8 4.1 18.1 3.5 19.8 2.9Z" />
    </Svg>
  );
}

/** Garland divider: three swags with ornaments, sprigs at the hang points. 120 x 24. */
export function GarlandDivider(props: ArtProps) {
  return (
    <Svg width={120} height={24} {...props}>
      <path {...ROUND} stroke={ACCENT} strokeWidth={1.6} d="M4 7Q22.7 19 41.3 7T78.7 7 116 7M38.3 4.8l3 2.2 3-2.2M75.7 4.8l3 2.2 3-2.2M4 7h0M116 7h0" />
      <path {...ROUND} stroke={INK} strokeWidth={1} d="M22.7 13v2.2M60 13v2.2M97.3 13v2.2" />
      <path {...ROUND} stroke={ALT} strokeWidth={5.2} d="M22.7 17.6h0M60 17.6h0M97.3 17.6h0" />
      <path {...ROUND} stroke={ALT} strokeWidth={2.8} d="M41.3 7.4h0M78.7 7.4h0" />
    </Svg>
  );
}

/**
 * Gift-wrap tile, 24 x 24 and seamless: two small stars and two dots. For a CSS background use `.yg-pattern-giftwrap`
 * in ./patterns.css (the same shape as a mask, colored by the palette).
 */
export function GiftWrapTile(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <path {...ROUND} stroke={ACCENT} strokeWidth={1.2} d="M6 3.4v5.2M3.4 6h5.2M4.4 4.4l3.2 3.2m0-3.2-3.2 3.2M18 15.4v5.2M15.4 18h5.2M16.4 16.4l3.2 3.2m0-3.2-3.2 3.2" />
      <path {...ROUND} stroke={ALT} strokeWidth={2.6} d="M18 6h0M6 18h0" />
    </Svg>
  );
}

export const WINTER_ART = { SnowflakeFern, SnowflakePlate, SnowflakeDot, PineBranch, WinterStar, GarlandDivider, GiftWrapTile } as const;

export const DECOR: PackDecor = { divider: GarlandDivider, marks: [SnowflakeFern, SnowflakePlate, SnowflakeDot] };
