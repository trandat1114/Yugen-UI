import { ACCENT, ALT, INK, ROUND, Svg, type ArtProps, type PackDecor } from "./svg";

/**
 * Mid-Autumn pack art (#520): the star lantern (đèn ông sao), the full moon, a paper cloud and the moon rabbit, flat and
 * without text. Lantern red = accent, moon gold = accent-alt, rabbit and strings = ink.
 */

const CRATER = `color-mix(in oklab, ${ALT} 70%, ${ACCENT})`;

/** Star lantern in a 24 x 24 box: red star, gold bamboo frame and tassels, hanging from a string. */
function LanternShape({ transform }: { transform?: string }) {
  return (
    <g transform={transform}>
      <path {...ROUND} stroke={INK} strokeWidth={0.9} d="M12 4.8V.8" />
      <path fill={ACCENT} stroke={ACCENT} strokeWidth={0.8} strokeLinejoin="round" d="M12 4.8 14.17 10.41 20.18 10.74 15.52 14.54 17.05 20.36 12 17.1 6.95 20.36 8.48 14.54 3.82 10.74 9.83 10.41Z" />
      <path
        {...ROUND}
        stroke={ALT}
        strokeWidth={0.7}
        d="M12 13.4V4.8M12 13.4l8.18-2.66M12 13.4l5.05 6.96M12 13.4l-5.05 6.96M12 13.4 3.82 10.74"
      />
      <path {...ROUND} stroke={ALT} strokeWidth={1.2} d="M17.05 20.4v2.6M6.95 20.4v2.6" />
      <circle cx={12} cy={13.4} r={1.5} fill={ALT} />
    </g>
  );
}

export function StarLantern(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <LanternShape />
    </Svg>
  );
}

/** Full moon with soft craters and one sparkle. */
export function FullMoon(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <circle cx={11.4} cy={12.6} r={8.6} fill={ALT} />
      <g fill={CRATER}>
        <circle cx={8.6} cy={10.2} r={1.6} />
        <circle cx={14} cy={14.8} r={2.2} />
        <circle cx={10.2} cy={16.2} r={1} />
      </g>
      <path fill={ACCENT} d="M20.6 1.4 21.1 2.9 22.6 3.4 21.1 3.9 20.6 5.4 20.1 3.9 18.6 3.4 20.1 2.9Z" />
    </Svg>
  );
}

/** Paper cloud: four bumps on a flat base, with two curls. 40 x 24. */
export function PaperCloud(props: ArtProps) {
  return (
    <Svg width={40} height={24} {...props}>
      <path
        fill={`color-mix(in oklab, ${ALT} 22%, white)`}
        stroke={ACCENT}
        strokeWidth={1.2}
        strokeLinejoin="round"
        d="M7.44 18.4A4.2 4.2 0 0 1 10.81 10.71 6.2 6.2 0 0 1 22.64 8.42 5.4 5.4 0 0 1 31.89 11.84 3.8 3.8 0 0 1 34.5 18.4Z"
      />
      <path {...ROUND} stroke={ACCENT} strokeWidth={1.1} d="M14.4 15.2a2.6 2.6 0 1 1 4.4 1.8M26.6 15.6a2 2 0 1 1 3.4 1.4M2 21h36" />
    </Svg>
  );
}

/** The moon rabbit, sitting: one ink silhouette with a gold eye. */
function RabbitShape({ transform }: { transform?: string }) {
  return (
    <g transform={transform}>
      <g fill={INK}>
        <ellipse cx={10.6} cy={16} rx={6.2} ry={4.6} />
        <circle cx={16.4} cy={10.8} r={3.3} />
        <ellipse cx={15.2} cy={5.4} rx={1.15} ry={3.5} transform="rotate(-14 15.2 5.4)" />
        <ellipse cx={17.6} cy={5.8} rx={1.1} ry={3.3} transform="rotate(16 17.6 5.8)" />
        <circle cx={4.6} cy={15} r={1.7} />
        <ellipse cx={14.4} cy={20.3} rx={2.6} ry={1.1} />
      </g>
      <circle cx={17.6} cy={10.2} r={0.75} fill={ALT} />
    </g>
  );
}

export function MoonRabbit(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <RabbitShape />
    </Svg>
  );
}

/** Divider: a full moon in a thin ring, lines ending in cloud curls. 120 x 24. */
export function MidAutumnDivider(props: ArtProps) {
  return (
    <Svg width={120} height={24} {...props}>
      <path
        {...ROUND}
        stroke={ACCENT}
        strokeWidth={1.2}
        d="M50.6 12H10.4M10.4 12a2.6 2.6 0 1 1 2.6 2.6M69.4 12h40.2M109.6 12a2.6 2.6 0 1 0-2.6 2.6"
      />
      <circle cx={60} cy={12} r={8.6} fill="none" stroke={ACCENT} strokeWidth={0.9} />
      <circle cx={60} cy={12} r={6} fill={ALT} />
      <path fill={ALT} d="M36 10 38 12 36 14 34 12ZM84 10 86 12 84 14 82 12Z" />
    </Svg>
  );
}

/** Mooncake: scalloped rim, a ring and a four-petal stamp. */
export function Mooncake(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <path
        fill={ALT}
        stroke={CRATER}
        strokeWidth={0.8}
        strokeLinejoin="round"
        d="M12 3.6a2.39 2.39 0 0 1 4.2 1.13 2.39 2.39 0 0 1 3.07 3.07A2.39 2.39 0 0 1 20.4 12a2.39 2.39 0 0 1-1.13 4.2 2.39 2.39 0 0 1-3.07 3.07A2.39 2.39 0 0 1 12 20.4a2.39 2.39 0 0 1-4.2-1.13 2.39 2.39 0 0 1-3.07-3.07A2.39 2.39 0 0 1 3.6 12a2.39 2.39 0 0 1 1.13-4.2A2.39 2.39 0 0 1 7.8 4.73 2.39 2.39 0 0 1 12 3.6Z"
      />
      <path
        fill="none"
        stroke={CRATER}
        strokeWidth={0.8}
        d="M17.6 12a5.6 5.6 0 1 1-11.2 0 5.6 5.6 0 1 1 11.2 0M12 8.4a2.4 2.4 0 0 1 3.6 3.6 2.4 2.4 0 0 1-3.6 3.6 2.4 2.4 0 0 1-3.6-3.6A2.4 2.4 0 0 1 12 8.4Z"
      />
      <circle cx={12} cy={12} r={1} fill={CRATER} />
    </Svg>
  );
}

/** Carp lantern (đèn cá chép): red body, gold fins and scales, hanging from a string. */
export function CarpLantern(props: ArtProps) {
  return (
    <Svg width={24} height={24} {...props}>
      <path {...ROUND} stroke={INK} strokeWidth={0.9} d="M12 8.4V1" />
      <path
        fill={ACCENT}
        stroke={ACCENT}
        strokeWidth={0.8}
        strokeLinejoin="round"
        d="M2.6 13C5 8.6 10.6 7.2 15 9.4l5.6-3.6-1 7.2 1 7.2-5.6-3.6C10.6 18.8 5 17.4 2.6 13Z"
      />
      <path fill={ALT} d="M7.6 9.4 9.4 6.4 11.4 8.4ZM10 16.8l1.4 2.6 1.6-2.2Z" />
      <path {...ROUND} stroke={ALT} strokeWidth={0.8} d="M9 11.2q1.3 1.8 0 3.6M11.6 10.8q1.4 2.2 0 4.4M14.2 11q1.2 2 0 4M17.4 9.4 18 13l-.6 3.6" />
      <circle cx={5.6} cy={12.2} r={0.9} fill={ALT} />
    </Svg>
  );
}

/** Crest, 48 x 48: the full moon, the rabbit sitting at its lower right and a star lantern hanging above it. */
export function MoonFestival(props: ArtProps) {
  return (
    <Svg width={48} height={48} {...props}>
      <circle cx={21} cy={21} r={17} fill={ALT} />
      <g fill={CRATER}>
        <circle cx={15} cy={13} r={2.6} />
        <circle cx={27} cy={17} r={1.8} />
        <circle cx={24} cy={9.5} r={1.4} />
      </g>
      <LanternShape transform="translate(27 -.4) scale(.82)" />
      <RabbitShape transform="translate(23 22) scale(1.05)" />
    </Svg>
  );
}

export const MID_AUTUMN_ART = { StarLantern, FullMoon, PaperCloud, MoonRabbit, MidAutumnDivider, Mooncake, CarpLantern, MoonFestival } as const;

export const DECOR: PackDecor = { divider: MidAutumnDivider, sprite: StarLantern, crest: MoonFestival, marks: [StarLantern, Mooncake, CarpLantern, FullMoon] };
