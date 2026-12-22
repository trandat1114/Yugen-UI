import { packMarkSvg } from "./cursor";
import type { SeasonalEntry, SeasonalPack } from "./manifest";

/**
 * Seasonal favicon (#534): the site's own icon with the pack's mark on a small badge in the corner. Built from the
 * served favicon.svg (48 x 48), so the mark follows the theme and the icon itself never forks.
 */

type Palette = SeasonalEntry["palette"];

export function seasonalFavicon(original: string, pack: SeasonalPack, palette: Palette): string | null {
  const end = original.lastIndexOf("</svg>");
  if (end < 0 || !/viewBox="0 0 48 48"/.test(original)) return null;
  const badge =
    `<g><circle cx="37" cy="37" r="10.5" fill="#fff" stroke="${palette.accent}" stroke-width="1.5"/>` +
    `<g transform="translate(37 37) scale(1.45) translate(-37 -37)">${packMarkSvg(pack, palette, 37, 37)}</g></g>`;
  return original.slice(0, end) + badge + original.slice(end);
}

/** Swaps the page's SVG icon for the seasonal one; the cleanup puts the original back. */
export function startSeasonalFavicon(doc: Document, pack: SeasonalPack, palette: Palette, fetcher: typeof fetch = fetch): () => void {
  const link = doc.querySelector<HTMLLinkElement>('link[rel="icon"][type="image/svg+xml"]');
  const href = link?.getAttribute("href");
  if (!link || !href) return () => {};
  let cancelled = false;
  fetcher(link.href)
    .then((response) => (response.ok ? response.text() : null))
    .then((svg) => {
      const next = svg && !cancelled ? seasonalFavicon(svg, pack, palette) : null;
      if (next) link.setAttribute("href", `data:image/svg+xml,${encodeURIComponent(next)}`);
    })
    .catch(() => {});
  return () => {
    cancelled = true;
    link.setAttribute("href", href);
  };
}
