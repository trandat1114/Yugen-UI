import { useEffect, type CSSProperties } from "react";
import { usePackDecor } from "./art/load";
import type { SeasonalEntry } from "./manifest";
import { communityArtAsset, notFoundArtAsset, pageArtAsset, supportArtAsset } from "./packs";
import { startClickBurst } from "./burst";
import { startSeasonalCursor } from "./cursor";
import { startSeasonalFavicon } from "./favicon";
import { SeasonalPicture } from "./Picture";
import "./site.css";

/**
 * Seasonal art across the site (#518), one lazy chunk loaded only while a theme is active. Decoration only: no text,
 * hidden from assistive tech, gone in high contrast (site.css).
 */

/** The theme's colors for the SVG art; site.css › .yg-season-palette maps them to the art's roles, lifted in dark. */
function paletteStyle(entry: SeasonalEntry) {
  return {
    "--palette-surface": entry.palette.surface,
    "--palette-ink": entry.palette.ink,
    "--palette-accent": entry.palette.accent,
    "--palette-accent-alt": entry.palette.accentAlt,
  } as CSSProperties;
}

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

/** Community page header: the pack's banner as a band above the title. */
export function PageSceneArt({ entry }: { entry: SeasonalEntry }) {
  const asset = communityArtAsset(entry);
  return (
    <span aria-hidden className="yg-page-scene" data-pack={entry.pack} style={paletteStyle(entry)}>
      <SeasonalPicture assetKey={asset} className="yg-page-scene__img" sizes="(min-width: 64rem) 60rem, 100vw" />
    </span>
  );
}

/**
 * Every page, renders nothing: the favicon badge (favicon.ts), the mouse cursors (cursor.ts) and the click effect
 * (burst.ts). The dashboard can turn the last two off per theme (`decor`, #537).
 */
export function SeasonalPageEffects({ entry }: { entry: SeasonalEntry }) {
  const { pack } = entry;
  const { surface, ink, accent, accentAlt } = entry.palette;
  const cursor = entry.decor?.cursor !== false;
  const clickBurst = entry.decor?.clickBurst !== false;
  useEffect(() => {
    const palette = { surface, ink, accent, accentAlt };
    const stops = [startSeasonalFavicon(document, pack, palette)];
    if (cursor) stops.push(startSeasonalCursor(document, pack, palette));
    if (clickBurst) stops.push(startClickBurst(document, pack, palette));
    return () => {
      for (const stop of stops) stop();
    };
  }, [pack, surface, ink, accent, accentAlt, cursor, clickBurst]);
  return null;
}

/** 404 page (#546): the pack's lost-path picture above the 404 code; NotFoundPage keeps the room for it. */
export function NotFoundArt({ entry }: { entry: SeasonalEntry }) {
  return (
    <span aria-hidden className="yg-notfound-art" data-pack={entry.pack}>
      <SeasonalPicture assetKey={notFoundArtAsset(entry)} className="yg-notfound-art__img" sizes="13rem" />
    </span>
  );
}

/** Every page: the pack's divider set on the footer rule, in the theme's colors. */
export function FooterOrnament({ entry }: { entry: SeasonalEntry }) {
  const Divider = usePackDecor(entry.pack)?.divider;
  if (!Divider) return null;
  return (
    <span aria-hidden className="yg-footer-ornament yg-season-palette" style={paletteStyle(entry)}>
      <Divider size={20} />
    </span>
  );
}

/**
 * Home hero, inside the 幽玄 SVG (user units, see HeroArt): the pack's crest where the sakura blooms and its first mark
 * in the seal. hero.css hides the sakura and its seal while a theme is on.
 */
export function HeroSeasonArt({ entry }: { entry: SeasonalEntry }) {
  const decor = usePackDecor(entry.pack);
  if (!decor) return null;
  const { crest: Crest, marks } = decor;
  const Seal = marks[0];
  return (
    <g className="yg-season-hero yg-season-palette" style={paletteStyle(entry)} data-pack={entry.pack}>
      <foreignObject x={500} y={-540} width={1150} height={1150} className="yg-season-crest">
        <div style={{ height: "100%" }}>
          <Crest size="100%" />
        </div>
      </foreignObject>
      <g className="yg-season-seal">
        <rect x={1040} y={1640} width={250} height={250} rx={14} fill="none" strokeWidth={16} stroke="currentColor" />
        <foreignObject x={1072} y={1672} width={186} height={186}>
          <div style={{ height: "100%" }}>
            <Seal size="100%" />
          </div>
        </foreignObject>
      </g>
    </g>
  );
}

/** Support page header: the pack's picture in place of the coffee cup. */
export function SupportPicture({ entry, className }: { entry: SeasonalEntry; className: string }) {
  return <SeasonalPicture assetKey={supportArtAsset(entry)} className={className} sizes="10rem" />;
}

/** Where the marks sit on the GitHub Sponsors panel: the sakura blossoms' places, plus one at the top end. */
const MARK_PLACES = [
  "-top-3 -left-3 size-16 -rotate-12 opacity-80",
  "top-6 right-6 size-8 rotate-12 opacity-60",
  "bottom-6 left-6 size-7 rotate-6 opacity-60",
  "-right-5 -bottom-5 size-20 rotate-12 opacity-70 sm:-right-6 sm:-bottom-6 sm:size-32",
];

/** Support page: the pack's marks on the GitHub Sponsors panel. */
export function SupportMarks({ entry }: { entry: SeasonalEntry }) {
  const marks = usePackDecor(entry.pack)?.marks;
  if (!marks) return null;
  return (
    <span aria-hidden className="yg-support-marks yg-season-palette" style={{ ...paletteStyle(entry), color: "var(--seasonal-accent)" }} data-pack={entry.pack}>
      {MARK_PLACES.map((place, index) => {
        const Mark = marks[index % marks.length];
        return (
          <span key={place} className={place}>
            <Mark size="100%" />
          </span>
        );
      })}
    </span>
  );
}
