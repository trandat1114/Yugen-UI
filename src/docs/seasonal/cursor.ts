import type { SeasonalEntry, SeasonalPack } from "./manifest";

/**
 * Seasonal mouse cursors (#518): the arrow and the hand drawn in the theme's colors with the pack's mark. Only those two
 * change, and the page still decides which one shows: an element whose cursor is `default` gets the arrow, `pointer`
 * the hand, `auto` the arrow unless it holds text or takes input. Text, resize, grab, not-allowed and the rest stay
 * native. Mouse only, Sakura brand only, off in high contrast, forced colors and `prefers-contrast: more`.
 */

type Palette = SeasonalEntry["palette"];
export type CursorKind = "arrow" | "hand";

export const CURSOR_ATTR = "data-yg-cursor";
const STYLE_ID = "yugen-seasonal-cursor";
const HEX = /^#[0-9a-f]{6}$/i;

/** Hotspots in CSS px: the arrow's tip and the hand's fingertip. */
const HOTSPOT: Record<CursorKind, string> = { arrow: "5 4", hand: "12 3" };
const FALLBACK: Record<CursorKind, string> = { arrow: "default", hand: "pointer" };

/** Rounded shapes with a thick light outline and a soft shadow, like the Windows 11 cursors readers already know. */
const ARROW = "M5 5.6C5 4.2 6.5 3.6 7.5 4.5l12.9 11.1c1 .9.5 2.4-.8 2.5-4.4.3-7 1.5-9.7 5.5l-1.8 1.8c-.9 1.2-3.1.7-3.1-.9z";
const HAND =
  "M10 5.6a2.3 2.3 0 0 1 4.6 0v6l5.9.3c2.3.1 4 1.9 4 4.2V21c0 3.4-2.6 6-6 6h-3.3c-2.2 0-3.8-1-5-2.5l-3.8-4.9c-.8-1-.6-2.4.4-3 .9-.6 2.1-.4 2.8.4l.4.5z";
const SHADOW = '<filter id="s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dy=".8" stdDeviation=".9" flood-opacity=".4"/></filter>';

/**
 * The pack's mark as SVG markup, about 10 units across, centred on (x, y). Shared by the cursors, the favicon badge and
 * the click effect.
 */
export function packMarkSvg(pack: SeasonalPack, palette: Palette, x: number, y: number) {
  const { ink, accent, accentAlt } = palette;
  const at = `transform="translate(${x} ${y})"`;
  if (pack === "winter") {
    const spokes = "M0-4.6V4.6M-4 -2.3 4 2.3M-4 2.3 4-2.3";
    return `<g ${at} fill="none" stroke-linecap="round"><path d="${spokes}" stroke="${accent}" stroke-width="3.2"/><path d="${spokes}" stroke="#fff" stroke-width="1.3"/></g>`;
  }
  if (pack === "tet") {
    const petals = [0, 72, 144, 216, 288]
      .map((deg) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        return `<circle cx="${(2.4 * Math.cos(rad)).toFixed(2)}" cy="${(2.4 * Math.sin(rad)).toFixed(2)}" r="2"/>`;
      })
      .join("");
    return `<g ${at}><g fill="${accentAlt}" stroke="${ink}" stroke-width=".8">${petals}</g><circle r="1.1" fill="${accent}"/></g>`;
  }
  if (pack === "halloween") {
    return `<g ${at} stroke="${ink}" stroke-width=".8"><path d="M-.3-3.2c.2-1 .8-1.6 1.6-1.8" fill="none" stroke-width="1.2" stroke-linecap="round"/><ellipse rx="4.6" ry="3.6" cy=".6" fill="#ef8a2e"/><path d="M-1.5-2.6c-.6 1-.6 5.4 0 6.4M1.5-2.6c.6 1 .6 5.4 0 6.4" fill="none" stroke-width=".6"/></g>`;
  }
  const star = "M0-4.8 1.4-1.6 4.7-1.5 2.2.7 3 4 0 2.2-3 4-2.2.7-4.7-1.5-1.4-1.6z";
  return `<g ${at}><path d="${star}" fill="${accentAlt}" stroke="${accent}" stroke-width=".9" stroke-linejoin="round"/><path d="M0 4.2V6.4" stroke="${accent}" stroke-width="1" stroke-linecap="round"/></g>`;
}

/** The two cursors as 32 px SVG documents. */
export function cursorSvgs(pack: SeasonalPack, palette: Palette): Record<CursorKind, string> | null {
  if (![palette.ink, palette.accent, palette.accentAlt].every((hex) => HEX.test(hex))) return null;
  const svg = (body: string) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><defs>${SHADOW}</defs>${body}</svg>`;
  const { accent } = palette;
  return {
    arrow: svg(
      `<path d="${ARROW}" fill="${accent}" stroke="#fff" stroke-width="2" stroke-linejoin="round" filter="url(#s)"/>${packMarkSvg(pack, palette, 25, 25)}`,
    ),
    hand: svg(
      `<path d="${HAND}" fill="${accent}" stroke="#fff" stroke-width="2" stroke-linejoin="round" filter="url(#s)"/><path d="M10 17.6l2.6 3" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>${packMarkSvg(pack, palette, 26.5, 26.5)}`,
    ),
  };
}

/** The rules for marked elements; empty when the palette is not plain hex colors. */
export function seasonalCursorCss(pack: SeasonalPack, palette: Palette) {
  const svgs = cursorSvgs(pack, palette);
  if (!svgs) return "";
  const scope = 'html[data-brand="sakura"][data-seasonal-theme]:not([data-theme="high-contrast"])';
  const rules = (Object.keys(svgs) as CursorKind[])
    .map(
      (kind) =>
        `${scope} [${CURSOR_ATTR}="${kind}"]{cursor:url("data:image/svg+xml,${encodeURIComponent(svgs[kind])}") ${HOTSPOT[kind]},${FALLBACK[kind]}!important}`,
    )
    .join("");
  return `@media (hover:hover) and (pointer:fine) and (forced-colors:none) and (not (prefers-contrast:more)){${rules}}`;
}

const TYPING = 'input:not([type="button"],[type="submit"],[type="reset"],[type="checkbox"],[type="radio"],[type="range"],[type="color"],[type="file"],[type="image"]),textarea';
const CONTROLS = 'button,select,summary,[role="button"]';

/** Which seasonal cursor an element would get, from the cursor the page gives it; null keeps the native one. */
export function cursorKind(element: Element, cursor: string, userSelect = ""): CursorKind | null {
  if (cursor === "pointer") return "hand";
  if (cursor === "default") return "arrow";
  if (cursor !== "auto" && cursor !== "") return null;
  if ((element as HTMLElement).isContentEditable || element.matches(TYPING)) return null;
  if (userSelect === "none" || element.matches(CONTROLS)) return "arrow";
  for (const node of element.childNodes) {
    if (node.nodeType === 3 && node.textContent?.trim()) return null;
  }
  return "arrow";
}

/**
 * Installs the cursors for one theme: the style rules and a pointerover listener that marks the element under the mouse.
 * The previous mark is cleared before reading the next element's cursor, since cursor is inherited. Returns the cleanup.
 */
export function startSeasonalCursor(doc: Document, pack: SeasonalPack, palette: Palette): () => void {
  const css = seasonalCursorCss(pack, palette);
  if (!css) return () => {};
  const style = doc.createElement("style");
  style.id = STYLE_ID;
  style.textContent = css;
  doc.head.append(style);

  let marked: Element | null = null;
  const unmark = () => {
    marked?.removeAttribute(CURSOR_ATTR);
    marked = null;
  };
  const onOver = (event: Event) => {
    const type = (event as PointerEvent).pointerType;
    if (type && type !== "mouse") return;
    const target = event.target;
    if (target === marked) return;
    unmark();
    if (!(target instanceof Element)) return;
    const computed = doc.defaultView?.getComputedStyle(target);
    const kind = cursorKind(target, computed?.cursor ?? "", computed?.userSelect ?? "");
    if (!kind) return;
    target.setAttribute(CURSOR_ATTR, kind);
    marked = target;
  };
  doc.addEventListener("pointerover", onOver, { capture: true, passive: true });
  return () => {
    doc.removeEventListener("pointerover", onOver, { capture: true });
    unmark();
    style.remove();
  };
}
