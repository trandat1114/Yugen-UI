import type { CSSProperties } from "react";
import { usePackDecor } from "./art/load";
import type { SeasonalEntry } from "./manifest";
import "./effects.css";

/** Sprite positions (percent of the hero) and sizes; intensity picks how many are shown. */
const BLOSSOMS = [
  { x: 92, y: 10, size: 30, rotate: 12 },
  { x: 84, y: 22, size: 20, rotate: -20 },
  { x: 4, y: 78, size: 26, rotate: 30 },
  { x: 96, y: 34, size: 16, rotate: 48 },
  { x: 10, y: 90, size: 18, rotate: -8 },
  { x: 76, y: 8, size: 14, rotate: 70 },
  { x: 2, y: 64, size: 14, rotate: 18 },
] as const;
/** Lanterns hang from the top edge of the hero, mostly on the side away from the title. */
const LANTERNS = [
  { x: 90, y: 0, size: 48, rotate: 0 },
  { x: 81, y: 0, size: 32, rotate: -4 },
  { x: 97, y: 0, size: 28, rotate: 5 },
  { x: 73, y: 0, size: 24, rotate: 3 },
  { x: 4, y: 0, size: 28, rotate: -3 },
] as const;
const COUNT = {
  blossom: { low: 3, medium: 5, high: 7 },
  lanterns: { low: 2, medium: 3, high: 5 },
} as const;

/**
 * One decorative layer in the hero. Snow (Winter) and fog (Halloween) are CSS gradients moved by transform, with no
 * element per flake or wisp. Tết blossoms and Mid-Autumn lanterns are a few SVG sprites from the pack's art chunk
 * that appear once and then stay still. `replay` remounts the layer so the dashboard preview can show it again.
 */
export default function SeasonalHeroEffect({ entry, reduce, replay }: { entry: SeasonalEntry; reduce: boolean; replay: number }) {
  const { kind, intensity } = entry.effect;
  const sprites = kind === "blossom" ? BLOSSOMS : kind === "lanterns" ? LANTERNS : null;
  const Sprite = usePackDecor(entry.pack)?.sprite;
  const style = { "--palette-accent": entry.palette.accent, "--palette-accent-alt": entry.palette.accentAlt } as CSSProperties;
  return (
    <div key={replay} aria-hidden className="yg-season-effect" data-effect={kind} data-intensity={intensity} data-reduce={reduce ? "" : undefined} style={style}>
      {sprites &&
        Sprite &&
        sprites.slice(0, COUNT[kind as keyof typeof COUNT][intensity]).map((sprite, index) => (
          <span
            key={index}
            className="yg-sprite"
            style={{ insetInlineStart: `${sprite.x}%`, top: `${sprite.y}%`, "--r": `${sprite.rotate}deg`, "--i": index } as CSSProperties}
          >
            <Sprite size={sprite.size} />
          </span>
        ))}
    </div>
  );
}
