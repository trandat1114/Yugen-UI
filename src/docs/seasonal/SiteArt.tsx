import type { CSSProperties } from "react";
import { usePackDecor } from "./art/load";
import type { SeasonalEntry } from "./manifest";
import { pageArtAsset } from "./packs";
import { SeasonalPicture } from "./Picture";
import "./site.css";

/**
 * Seasonal art outside the home page (#518), one lazy chunk loaded only while a theme is active. Decoration only: no
 * text, hidden from assistive tech, gone in high contrast and forced colors (site.css).
 */

/** Page headers across the docs: the pack's object picture at the inline-end side, on wide screens. */
export function PageHeaderArt({ entry }: { entry: SeasonalEntry }) {
  const asset = pageArtAsset(entry);
  if (!asset) return null;
  return (
    <span aria-hidden className="yg-page-art" data-pack={entry.pack}>
      <SeasonalPicture assetKey={asset} className="yg-page-art__img" sizes="14rem" />
    </span>
  );
}

/** Every page: the pack's divider set on the footer rule, in the theme's colors. */
export function FooterOrnament({ entry }: { entry: SeasonalEntry }) {
  const Divider = usePackDecor(entry.pack)?.divider;
  if (!Divider) return null;
  const style = {
    "--palette-ink": entry.palette.ink,
    "--palette-accent": entry.palette.accent,
    "--palette-accent-alt": entry.palette.accentAlt,
  } as CSSProperties;
  return (
    <span aria-hidden className="yg-footer-ornament" style={style}>
      <Divider size={20} />
    </span>
  );
}
