import { PACK_ALLOWLIST, type SeasonalEntry, type SeasonalLocale, type SeasonalPack } from "./manifest";

/**
 * What each pack ships with the docs build (#518): a greeting and artwork. The manifest picks among these and may
 * override the greeting; it never supplies URLs, markup or styles. Adding a pack = an entry here, its keys in
 * manifest.ts › PACK_ALLOWLIST, its assets under public/seasonal/, and the same pack in the analytics schema.
 */

type Localized = Record<SeasonalLocale, string>;

export interface SeasonalPackContent {
  title: Localized;
}

/**
 * Hero artwork comes in two widths, object artwork in one, the community banners (3:1 paintings, cut to a 4:1 band),
 * the support and 404 pictures in two.
 * Sizes from public/seasonal/*.webp.
 */
export const SEASONAL_ASSETS: Record<string, { widths: readonly number[]; ratio: number }> = {
  "winter-christmas": { widths: [720, 1280], ratio: 2 },
  "tet-nam-bo": { widths: [720, 1280], ratio: 2 },
  "winter-christmas-tree": { widths: [640], ratio: 350 / 640 },
  "winter-christmas-gifts": { widths: [640], ratio: 640 / 415 },
  "tet-lucky-envelopes": { widths: [640], ratio: 640 / 531 },
  "tet-mai-sprig": { widths: [640], ratio: 640 / 416 },
  halloween: { widths: [720, 1280], ratio: 2 },
  "halloween-pumpkins": { widths: [640], ratio: 640 / 419 },
  "halloween-moon-bats": { widths: [640], ratio: 640 / 257 },
  "mid-autumn": { widths: [720, 1280], ratio: 2 },
  "mid-autumn-lanterns": { widths: [640], ratio: 553 / 640 },
  "mid-autumn-moon-cloud": { widths: [640], ratio: 640 / 429 },
  "winter-christmas-community": { widths: [800, 1600], ratio: 3 },
  "tet-nam-bo-community": { widths: [800, 1600], ratio: 3 },
  "halloween-community": { widths: [800, 1600], ratio: 3 },
  "mid-autumn-community": { widths: [800, 1600], ratio: 3 },
  "winter-christmas-support": { widths: [320, 640], ratio: 640 / 451 },
  "tet-nam-bo-support": { widths: [320, 640], ratio: 640 / 654 },
  "halloween-support": { widths: [320, 640], ratio: 640 / 578 },
  "mid-autumn-support": { widths: [320, 640], ratio: 640 / 621 },
  "winter-christmas-notfound": { widths: [320, 640], ratio: 640 / 524 },
  "tet-nam-bo-notfound": { widths: [320, 640], ratio: 640 / 568 },
  "halloween-notfound": { widths: [320, 640], ratio: 640 / 626 },
  "mid-autumn-notfound": { widths: [320, 640], ratio: 640 / 636 },
};

export function seasonalAssetSources(key: string) {
  const asset = SEASONAL_ASSETS[key];
  if (!asset) return null;
  const url = (width: number) => `${import.meta.env.BASE_URL}seasonal/${key}-${width}.webp`;
  return {
    src: url(asset.widths[asset.widths.length - 1]),
    srcSet: asset.widths.length > 1 ? asset.widths.map((width) => `${url(width)} ${width}w`).join(", ") : undefined,
    ratio: asset.ratio,
  };
}

/**
 * The object picture shown in the page headers across the docs: the pack's other object picture, so the home section
 * (manifest `supportingAsset`) and the other pages do not repeat the same one.
 */
export function pageArtAsset(entry: Pick<SeasonalEntry, "pack" | "supportingAsset">) {
  const objects = PACK_ALLOWLIST[entry.pack].assets.filter((key) => SEASONAL_ASSETS[key]?.widths.length === 1);
  return objects.find((key) => key !== entry.supportingAsset) ?? objects[0] ?? null;
}

/** The support page's picture: a small sharing scene per pack, made for that spot (#543), on a transparent background. */
const SUPPORT_ASSET: Record<SeasonalEntry["pack"], string> = {
  winter: "winter-christmas-support",
  tet: "tet-nam-bo-support",
  halloween: "halloween-support",
  "mid-autumn": "mid-autumn-support",
};

export function supportArtAsset(entry: Pick<SeasonalEntry, "pack">) {
  return SUPPORT_ASSET[entry.pack];
}

/** The 404 page's picture: a small lost-path scene per pack (#546), on a transparent background. */
const NOTFOUND_ASSET: Record<SeasonalEntry["pack"], string> = {
  winter: "winter-christmas-notfound",
  tet: "tet-nam-bo-notfound",
  halloween: "halloween-notfound",
  "mid-autumn": "mid-autumn-notfound",
};

export function notFoundArtAsset(entry: Pick<SeasonalEntry, "pack">) {
  return NOTFOUND_ASSET[entry.pack];
}

/**
 * The community page's band: a full-bleed 3:1 painting per pack (#538), cut to about 4:1 by the band. The hero scenes
 * are corner frames and lose their subject when cropped to a band.
 */
const COMMUNITY_ASSET: Record<SeasonalEntry["pack"], string> = {
  winter: "winter-christmas-community",
  tet: "tet-nam-bo-community",
  halloween: "halloween-community",
  "mid-autumn": "mid-autumn-community",
};

export function communityArtAsset(entry: Pick<SeasonalEntry, "pack">) {
  return COMMUNITY_ASSET[entry.pack];
}

export const SEASONAL_CONTENT: Record<SeasonalPack, SeasonalPackContent> = {
  winter: { title: { en: "Happy holidays from Yugen UI", vi: "Yugen UI chúc mùa lễ an lành" } },
  tet: { title: { en: "Happy Lunar New Year", vi: "Chúc mừng năm mới" } },
  halloween: { title: { en: "Happy Halloween", vi: "Halloween vui vẻ" } },
  "mid-autumn": { title: { en: "Happy Mid-Autumn Festival", vi: "Trung thu an vui" } },
};
