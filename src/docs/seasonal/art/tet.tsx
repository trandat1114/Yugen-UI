import { ACCENT, ALT, INK, ROUND, Svg, type ArtProps, type PackDecor } from "./svg";

/**
 * Tết pack art (#518): yellow mai of Southern Vietnam (always five petals, a clear red center) with lacquer red. Flat
 * shapes, no text and no characters on the envelope. Gold = accent-alt, red = accent, branches = ink.
 */

/** Petal edge: the gold leaning toward the red, so petals stay visible on a cream surface. */
const EDGE = `color-mix(in oklab, ${ALT} 70%, ${ACCENT})`;

const PETALS =
  "M12 10.8C8.1 9.6 7.7 1.8 12 1.4 16.3 1.8 15.9 9.6 12 10.8ZM13.1 11.6C13.1 7.5 20.4 4.8 22.1 8.7 23 12.9 15.5 15 13.1 11.6ZM12.7 13C16.6 11.7 21.5 17.7 18.2 20.6 14.5 22.8 10.3 16.2 12.7 13ZM11.3 13C13.7 16.2 9.5 22.8 5.8 20.6 2.5 17.7 7.4 11.7 11.3 13ZM10.9 11.6C8.5 15 1 12.9 1.9 8.7 3.6 4.8 10.9 7.5 10.9 11.6Z";

/** Gold fill and edge; set once on a group when a drawing has several flowers and buds (see MaiSprig). */
const GOLD = { fill: ALT, stroke: EDGE, strokeWidth: 0.7, strokeLinejoin: "round" } as const;

interface PartProps {
  transform?: string;
  /** false: take the gold fill and edge from a parent group. */
  gold?: boolean;
}

/**
 * One mai flower in a 24 x 24 box centered on 12,12; `transform` places it inside a larger drawing. `stamens` adds the
 * five filaments, worth it from about 32 px.
 */
export function Blossom({ transform, gold = true, stamens = true, center = true }: PartProps & { stamens?: boolean; center?: boolean }) {
  return (
    <g transform={transform}>
      <path {...(gold ? GOLD : {})} d={PETALS} />
      {stamens && (
        <path
          {...ROUND}
          stroke={ACCENT}
          strokeWidth={0.8}
          d="M13.41 10.06l1.35-1.86M14.28 12.74l2.19.71M12 14.4v2.3M9.72 12.74l-2.19.71M10.59 10.06 9.24 8.2"
        />
      )}
      {stamens && <path {...ROUND} stroke={ACCENT} strokeWidth={1.6} d="M15.06 7.79h0M16.95 13.61h0M12 17.2h0M7.05 13.61h0M8.94 7.79h0" />}
      {center && <circle cx={12} cy={12} r={2.4} fill={ACCENT} stroke="none" />}
    </g>
  );
}

/** A teardrop bud in its cup, pointing up; same 24 x 24 box. */
function Bud({ transform, gold = true }: PartProps) {
  return (
    <g transform={transform}>
      <path {...(gold ? GOLD : {})} d="M12 3C15 6 15.7 8.6 15.1 10.5 14.5 12.3 9.5 12.3 8.9 10.5 8.3 8.6 9 6 12 3Z" />
      <path fill={INK} stroke="none" d="M8.6 10.4C9.4 14 14.6 14 15.4 10.4 13.6 11.8 10.4 11.8 8.6 10.4Z" />
    </g>
  );
}

/** Five-petal mai blossom with a red center and stamens. */
export function MaiBlossom(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <Blossom />
    </Svg>
  );
}

/** A bud on a short twig, with a smaller bud beside it. */
export function MaiBud(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <path {...ROUND} stroke={INK} strokeWidth={1.3} d="M3.5 21.5C7 18.5 9.5 16 12.6 12.6M8.6 17.2 6.2 12.8" />
      <Bud transform="rotate(40 13.4 12) translate(1.4 .4)" />
      <Bud transform="translate(0 6.2) rotate(-24 6.6 8) scale(.6) translate(-.8 -1.4)" />
    </Svg>
  );
}

/** A short mai branch: two open flowers and two buds. 48 x 24. */
export function MaiSprig(props: ArtProps) {
  return (
    <Svg width={48} height={24} {...props}>
      <path fill="none" strokeLinecap="round" stroke={INK} strokeWidth={1.4} d="M2 21.5C10 20 17 17 23.5 12.5S36 4.5 45.5 3.5M15 17.8 17.6 22M31.4 7.4 30 2.6" />
      <g {...GOLD}>
        <Blossom transform="translate(13.6 1.6) scale(.62)" gold={false} stamens={false} center={false} />
        <Blossom transform="translate(32.2 -.6) scale(.5)" gold={false} stamens={false} center={false} />
        <Bud transform="translate(39.6 -3.2) rotate(70 12 12) scale(.44)" gold={false} />
        <Bud transform="translate(23.8 -3.4) rotate(-14 12 12) scale(.4)" gold={false} />
      </g>
      {/* Both flower centers as round dots: one element instead of two scaled circles. */}
      <path strokeLinecap="round" stroke={ACCENT} strokeWidth={2.7} d="M21 9h0M38.2 5.4h0" />
    </Svg>
  );
}

/** Lucky envelope (lì xì): red body, gold flap and seal, no lettering. */
export function LuckyEnvelope(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <rect x={5.5} y={2.5} width={13} height={19} rx={1.6} fill={ACCENT} />
      <path {...ROUND} stroke={ALT} strokeWidth={1.2} d="M5.8 7.2 12 11.6l6.2-4.4M8.5 18.4h7" />
      <circle cx={12} cy={11.6} r={2.7} fill={ALT} />
      <path fill={ACCENT} d="M12 10 13.6 11.6 12 13.2 10.4 11.6Z" />
    </Svg>
  );
}

/** Divider: a mai in a lozenge, lines ending in key (fret) hooks. 120 x 24. */
export function TetDivider(props: ArtProps) {
  return (
    <Svg width={120} height={24} {...props}>
      <path {...ROUND} stroke={ACCENT} strokeWidth={1.3} d="M51.5 12H8V7H3v10h3.5v-6.5M68.5 12H112V7h5v10h-3.5v-6.5M60 3.5 68.5 12 60 20.5 51.5 12Z" />
      <path fill={ALT} d="M38 9.8 40.2 12 38 14.2 35.8 12ZM82 9.8 84.2 12 82 14.2 79.8 12Z" />
      <Blossom transform="translate(54.6 6.6) scale(.45)" stamens={false} />
    </Svg>
  );
}

/**
 * Pattern tile, 24 x 24 and seamless: four-petal flowers on a half-drop grid. For a CSS background use
 * `.yg-pattern-tet` in ./patterns.css.
 */
export function TetTile(props: ArtProps) {
  // Each flower = four round petals, drawn as thick zero-length strokes; corner flowers continue in the next tile.
  const petals = [
    [12, 12],
    [0, 0],
    [24, 0],
    [0, 24],
    [24, 24],
  ]
    .map(([x, y]) => `M${x} ${y - 2.4}h0M${x + 2.4} ${y}h0M${x} ${y + 2.4}h0M${x - 2.4} ${y}h0`)
    .join("");
  return (
    <Svg width={24} height={24} {...props}>
      <path {...ROUND} stroke={ACCENT} strokeWidth={3.4} d={petals} />
      <path {...ROUND} stroke={ALT} strokeWidth={2} d="M12 12h0M0 0h0M24 0h0M0 24h0M24 24h0M12 0h0M0 12h0M24 12h0M12 24h0" />
    </Svg>
  );
}

/** Firework burst: twelve rays, gold sparks at the long ones. */
export function Firework(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <path
        {...ROUND}
        stroke={ACCENT}
        strokeWidth={1.3}
        d="M15 12h6M14.6 13.5l3.46 2M13.5 14.6l3 5.19M12 15v4M10.5 14.6l-3 5.19M9.4 13.5l-3.46 2M9 12H3M9.4 10.5l-3.46-2M10.5 9.4l-3-5.19M12 9V5M13.5 9.4l3-5.19M14.6 10.5l3.46-2"
      />
      <path {...ROUND} stroke={ALT} strokeWidth={2.2} d="M22.6 12h0M17.3 21.18h0M6.7 21.18h0M1.4 12h0M6.7 2.82h0M17.3 2.82h0M12 12h0" />
    </Svg>
  );
}

/** Crest, 48 x 48: a mai branch rising to the right, one open flower in front, one beside it and two buds. */
export function MaiBranch(props: ArtProps) {
  return (
    <Svg width={48} height={48} {...props}>
      <path fill="none" strokeLinecap="round" stroke={INK} strokeWidth={1.8} d="M3 46C11 39 17 32 23 25S35 11 45 4M14.5 35.6 8.6 33.4M33 14.4l5.4 2.6M36.4 12 37 5.4" />
      <Blossom transform="translate(23 25) scale(.84) translate(-12 -12)" />
      <g {...GOLD}>
        <Blossom transform="translate(9 33) scale(.52) translate(-12 -12)" gold={false} stamens={false} center={false} />
        <Bud transform="translate(38.4 17) rotate(105) scale(.5) translate(-12 -12)" gold={false} />
        <Bud transform="translate(37 5.4) rotate(15) scale(.46) translate(-12 -12)" gold={false} />
      </g>
      <path strokeLinecap="round" stroke={ACCENT} strokeWidth={2.6} d="M9 33h0" />
    </Svg>
  );
}

export const TET_ART = { MaiBlossom, MaiBud, MaiSprig, LuckyEnvelope, TetDivider, TetTile, Firework, MaiBranch } as const;

export const DECOR: PackDecor = { divider: TetDivider, sprite: MaiBlossom, crest: MaiBranch, marks: [MaiBlossom, LuckyEnvelope, Firework, MaiBud] };
