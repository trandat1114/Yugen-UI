import { ACCENT, ALT, INK, ROUND, Svg, type ArtProps, type PackDecor } from "./svg";

/**
 * Halloween pack art (#520): friendly, not scary. A smiling pumpkin, a pale moon, a small bat and a thin web. Pumpkin
 * orange = accent, dusk purple = accent-alt, faces and stems = ink.
 */

const RIB = `color-mix(in oklab, ${ACCENT} 60%, ${INK})`;
const MOON = `color-mix(in oklab, ${ACCENT} 30%, white)`;
const MOON_PATH = "M11.01 3.56A8.5 8.5 0 1 0 19.77 15.44 7.4 7.4 0 1 1 11.01 3.56Z";
const BAT_PATH =
  "M12 10 12.8 8.4 13.4 10.2Q17.4 7.4 21.6 8.6 20.3 10 20.2 12.2 18.6 11.2 17.2 12.7 15.6 12 14.3 13.8 13.2 13.6 12 16 10.8 13.6 9.7 13.8 8.4 12 6.8 12.7 5.4 11.2 3.8 12.2 3.7 10 2.4 8.6 6.6 7.4 10.6 10.2L11.2 8.4Z";

/** Pumpkin in a 24 x 24 box: three lobes, ribs, stem, leaf and a closed-eye smile. */
function PumpkinShape({ transform }: { transform?: string }) {
  return (
    <g transform={transform}>
      <g fill={ACCENT}>
        <ellipse cx={8.4} cy={14.6} rx={5.2} ry={5.9} />
        <ellipse cx={15.6} cy={14.6} rx={5.2} ry={5.9} />
        <ellipse cx={12} cy={14.4} rx={4.3} ry={6.2} />
      </g>
      <path {...ROUND} stroke={RIB} strokeWidth={0.8} d="M9.4 9.2c-1.5 2-1.7 8.6 0 10.8M14.6 9.2c1.5 2 1.7 8.6 0 10.8" />
      <path {...ROUND} stroke={INK} strokeWidth={1.6} d="M12 8.6c0-1.9.4-3.2 1.7-4.4" />
      <path fill={ALT} d="M13.4 6.8c1.3-2.2 3.9-2.8 5.7-2-.9 2.2-3.4 3.1-5.7 2Z" />
      <path {...ROUND} stroke={INK} strokeWidth={0.9} d="M8.8 13.4q.9-.9 1.8 0M13.4 13.4q.9-.9 1.8 0M9.8 16.2q2.2 1.8 4.4 0" />
    </g>
  );
}

export function Pumpkin(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <PumpkinShape />
    </Svg>
  );
}

/** A pale crescent moon with two small sparkles. */
export function CrescentMoon(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <path fill={MOON} stroke={ACCENT} strokeWidth={0.8} strokeLinejoin="round" d={MOON_PATH} />
      <path fill={ALT} d="M18.6 2.4 19 3.6 20.2 4 19 4.4 18.6 5.6 18.2 4.4 17 4 18.2 3.6ZM21.4 8.2l.3.8.8.3-.8.3-.3.8-.3-.8-.8-.3.8-.3Z" />
    </Svg>
  );
}

/** A small bat: pointed ears, scalloped wings. */
export function Bat(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <path fill={ALT} d={BAT_PATH} />
    </Svg>
  );
}

/** A thin web: eight spokes and three sagging rings. */
export function SpiderWeb(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <path
        {...ROUND}
        stroke={INK}
        strokeWidth={0.7}
        d="M12 12V1.4M12 12l7.5-7.5M12 12h10.6M12 12l7.5 7.5M12 12v10.6M12 12l-7.5 7.5M12 12H1.4M12 12 4.5 4.5M12 8.6Q13.04 9.49 14.4 9.6 14.51 10.96 15.4 12 14.51 13.04 14.4 14.4 13.04 14.51 12 15.4 10.96 14.51 9.6 14.4 9.49 13.04 8.6 12 9.49 10.96 9.6 9.6 10.96 9.49 12 8.6M12 5.4Q14.02 7.12 16.67 7.33 16.88 9.98 18.6 12 16.88 14.02 16.67 16.67 14.02 16.88 12 18.6 9.98 16.88 7.33 16.67 7.12 14.02 5.4 12 7.12 9.98 7.33 7.33 9.98 7.12 12 5.4M12 2.4Q14.94 4.9 18.79 5.21 19.1 9.06 21.6 12 19.1 14.94 18.79 18.79 14.94 19.1 12 21.6 9.06 19.1 5.21 18.79 4.9 14.94 2.4 12 4.9 9.06 5.21 5.21 9.06 4.9 12 2.4"
      />
    </Svg>
  );
}

/** Divider: fog wisps on both sides of a small pumpkin. 120 x 24. */
export function HalloweenDivider(props: ArtProps) {
  return (
    <Svg width={120} height={24} {...props}>
      <path {...ROUND} stroke={ALT} strokeWidth={1.3} d="M6 14c5-3 9 1 14-1s9-3 14 0 8 2 11 0M114 14c-5-3-9 1-14-1s-9-3-14 0-8 2-11 0" />
      <path strokeLinecap="round" stroke={ACCENT} strokeWidth={2.4} d="M48.5 12h0M71.5 12h0" />
      <PumpkinShape transform="translate(52.6 4.2) scale(.62)" />
    </Svg>
  );
}

/** A friendly ghost with a wavy hem. */
export function Ghost(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <path
        fill={`color-mix(in oklab, ${ALT} 8%, white)`}
        stroke={ALT}
        strokeWidth={1.1}
        strokeLinejoin="round"
        d="M5.6 21.4V11a6.4 6.4 0 0 1 12.8 0v10.4l-2.13-1.6-2.14 1.6-2.13-1.6-2.13 1.6-2.14-1.6Z"
      />
      <path {...ROUND} stroke={INK} strokeWidth={1.9} d="M9.8 10.9v1M14.2 10.9v1" />
      <path {...ROUND} stroke={INK} strokeWidth={0.9} d="M11 14.6q1 .9 2 0" />
      <path {...ROUND} stroke={ACCENT} strokeOpacity={0.45} strokeWidth={1.6} d="M7.9 13.6h1M15.1 13.6h1" />
    </Svg>
  );
}

/** A wrapped sweet: striped round candy, twisted ends. */
export function Candy(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <path fill={ALT} stroke={ALT} strokeLinejoin="round" d="M8 12 2.6 8.4v7.2ZM16 12l5.4-3.6v7.2Z" />
      <circle cx={12} cy={12} r={4.8} fill={ACCENT} />
      <path {...ROUND} stroke={`color-mix(in oklab, ${ACCENT} 35%, white)`} strokeWidth={1.1} d="M10.2 7.8 13.8 16.2M13.2 7.7l2.7 6.2M8.1 10.1l2.7 6.2" />
    </Svg>
  );
}

/** Crest, 48 x 48: a pale crescent behind a pumpkin, one bat crossing. */
export function MoonPumpkin(props: ArtProps) {
  return (
    <Svg width={48} height={48} {...props}>
      <path fill={MOON} stroke={ACCENT} strokeWidth={0.6} strokeLinejoin="round" transform="translate(1 -1) scale(1.6)" d={MOON_PATH} />
      <path fill={ALT} d="M37.4 20.4l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6ZM6 33l.4 1.1 1.1.4-1.1.4-.4 1.1-.4-1.1-1.1-.4 1.1-.4Z" />
      <path fill={ALT} transform="translate(25 -2) scale(.85)" d={BAT_PATH} />
      <PumpkinShape transform="translate(17.6 17.2) scale(1.25)" />
    </Svg>
  );
}

export const HALLOWEEN_ART = { Pumpkin, CrescentMoon, Bat, SpiderWeb, HalloweenDivider, Ghost, Candy, MoonPumpkin } as const;

export const DECOR: PackDecor = { divider: HalloweenDivider, crest: MoonPumpkin, marks: [Bat, Ghost, Candy, Pumpkin] };
