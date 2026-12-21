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

/** Pine wreath, 48 x 48: two rings of needles swept one way, four berry clusters and a ribbon bow. */
export function Wreath(props: ArtProps) {
  return (
    <Svg width={48} height={48} {...props}>
      <path
        {...ROUND}
        stroke={ACCENT}
        strokeWidth={1.6}
        d="M36 24l6.08 7.3M35.59 27.11l3.98 8.63M34.39 30l1.61 9.37M32.49 32.49l-.87 9.46M30 34.39l-3.29 8.92M27.11 35.59l-5.48 7.76M24 36l-7.3 6.08M20.89 35.59l-8.63 3.98M18 34.39l-9.37 1.61M15.51 32.49l-9.46-.87M13.61 30l-8.92-3.29M12.41 27.11l-7.76-5.48M12 24l-6.08-7.3M12.41 20.89l-3.98-8.63M13.61 18l-1.61-9.37M15.51 15.51l.87-9.46M18 13.61l3.29-8.92M20.89 12.41l5.48-7.76M24 12l7.3-6.08M27.11 12.41l8.63-3.98M30 13.61l9.37-1.61M32.49 15.51l9.46.87M34.39 18l8.92 3.29M35.59 20.89l7.76 5.48"
      />
      <path
        {...ROUND}
        stroke={`color-mix(in oklab, ${ACCENT} 62%, white)`}
        strokeWidth={1.2}
        d="M36.89 25.7l2.78 7.17M36.01 28.97l.83 7.64M34.31 31.91l-1.18 7.6M31.91 34.31l-3.1 7.03M28.97 36.01l-4.82 5.99M25.7 36.89l-6.2 4.54M22.3 36.89l-7.17 2.78M19.03 36.01l-7.64.83M16.09 34.31l-7.6-1.18M13.69 31.91l-7.03-3.1M11.99 28.97l-5.99-4.82M11.11 25.7l-4.54-6.2M11.11 22.3l-2.78-7.17M11.99 19.03l-.83-7.64M13.69 16.09l1.18-7.6M16.09 13.69l3.1-7.03M19.03 11.99l4.82-5.99M22.3 11.11l6.2-4.54M25.7 11.11l7.17-2.78M28.97 11.99l7.64-.83M31.91 13.69l7.6 1.18M34.31 16.09l7.03 3.1M36.01 19.03l5.99 4.82M36.89 22.3l4.54 6.2"
      />
      <path {...ROUND} stroke={ALT} strokeWidth={3} d="M10.98 13.07h0M12.19 12.49h0M10.61 11.16h0M37.02 13.07h0M37.39 14.36h0M38.97 13.04h0M39.97 29.81h0M39.04 30.78h0M40.97 31.48h0M8.03 29.81h0M8.12 28.48h0M6.19 29.18h0" />
      <path
        fill={ALT}
        stroke={ALT}
        strokeLinejoin="round"
        d="M24 40.6C20.6 37 15.6 36.4 15.8 39.4S20.6 42.4 24 40.6C27.4 42.4 32.4 42.4 32.2 39.4S27.4 37 24 40.6ZM22.6 41.2 19.4 46.6 21.8 46 22.8 47.6 24 41.6 25.2 47.6 26.2 46 28.6 46.6 25.4 41.2Z"
      />
      <circle cx={24} cy={40.6} r={1.9} fill={`color-mix(in oklab, ${ALT} 70%, ${INK})`} />
    </Svg>
  );
}

/** Glass bauble: round body with two wavy bands, a cap and a loop. */
export function Bauble(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <circle cx={12} cy={3.2} r={1.5} fill="none" stroke={INK} strokeWidth={1} />
      <circle cx={12} cy={14.4} r={7.6} fill={ALT} />
      <path
        {...ROUND}
        stroke={`color-mix(in oklab, ${ALT} 35%, white)`}
        strokeWidth={1.3}
        d="M4.6 13.4q1.85-2 3.7 0t3.7 0 3.7 0 3.7 0M4.9 16.6q1.78 1.8 3.55 0t3.55 0 3.55 0 3.55 0"
      />
      <path {...ROUND} stroke="white" strokeOpacity={0.7} strokeWidth={1.2} d="M7.6 10.4a5.4 5.4 0 0 1 2.4-2" />
      <rect x={9.6} y={4.6} width={4.8} height={3} rx={0.6} fill={INK} />
    </Svg>
  );
}

export const WINTER_ART = { SnowflakeFern, SnowflakePlate, SnowflakeDot, PineBranch, WinterStar, GarlandDivider, GiftWrapTile, Wreath, Bauble } as const;

export const DECOR: PackDecor = { divider: GarlandDivider, crest: Wreath, marks: [SnowflakeFern, Bauble, WinterStar, SnowflakePlate] };
