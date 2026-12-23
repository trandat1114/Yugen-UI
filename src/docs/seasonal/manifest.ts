/**
 * Seasonal theme manifest (#517, #519). Published from the private dashboard (yugen-analytics-api #45) and served by
 * the collector Worker at `GET /seasonal/manifest`; contract: yugen-analytics-api docs/api-contract.md.
 *
 * Reading is lenient where it is safe: unknown fields are ignored, an unknown effect becomes static, an unknown asset
 * is dropped, and an entry with an unknown pack, a bad color or a bad window is skipped. A manifest with another
 * schema version is ignored as a whole, so the site stays on Sakura.
 */

export const SEASONAL_SCHEMA = 1;
export const SEASONAL_PACKS = ["winter", "tet", "halloween", "mid-autumn"] as const;
export type SeasonalPack = (typeof SEASONAL_PACKS)[number];
export type SeasonalLocale = "en" | "vi";
export type SeasonalEffect = "snow" | "blossom" | "fog" | "lanterns" | "none";
export type SeasonalIntensity = "low" | "medium" | "high";
type Localized = Record<SeasonalLocale, string>;

/** Effects and artwork each pack ships with; the manifest can only pick from these. */
export const PACK_ALLOWLIST: Record<SeasonalPack, { effects: readonly SeasonalEffect[]; assets: readonly string[] }> = {
  winter: { effects: ["snow", "none"], assets: ["winter-christmas", "winter-christmas-tree", "winter-christmas-gifts"] },
  tet: { effects: ["blossom", "none"], assets: ["tet-nam-bo", "tet-lucky-envelopes", "tet-mai-sprig"] },
  halloween: { effects: ["fog", "none"], assets: ["halloween", "halloween-pumpkins", "halloween-moon-bats"] },
  "mid-autumn": { effects: ["lanterns", "none"], assets: ["mid-autumn", "mid-autumn-lanterns", "mid-autumn-moon-cloud"] },
};

export interface SeasonalPalette {
  surface: string;
  ink: string;
  accent: string;
  accentAlt: string;
}

export interface SeasonalEntry {
  id: string;
  pack: SeasonalPack;
  label: Localized;
  locales: SeasonalLocale[];
  palette: SeasonalPalette;
  brand: string | null;
  effect: { kind: SeasonalEffect; intensity: SeasonalIntensity };
  heroAsset: string | null;
  supportingAsset: string | null;
  copy: { title: Localized; body: Localized };
  /** Dashboard switches (#537); on unless the manifest turns them off. Optional so older manifests and fixtures fit. */
  decor?: { cursor: boolean; clickBurst: boolean };
  /** UTC milliseconds; previews have no window. */
  startsAt: number;
  endsAt: number;
}

export interface SeasonalManifest {
  version: number;
  themes: SeasonalEntry[];
}

const MAX_THEMES = 8;
const HEX = /^#[0-9a-f]{6}$/i;

const isRecord = (value: unknown): value is Record<string, unknown> => Boolean(value) && typeof value === "object" && !Array.isArray(value);

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

function localized(value: unknown, max: number): Localized {
  const input = isRecord(value) ? value : {};
  return { en: text(input.en, max), vi: text(input.vi, max) };
}

function color(value: unknown) {
  return typeof value === "string" && HEX.test(value) ? value.toLowerCase() : null;
}

/**
 * One entry, or null when it cannot be shown safely. `preview` entries come from the dashboard frame and carry local
 * start/end strings instead of UTC instants; they are shown regardless of time.
 */
export function parseSeasonalEntry(value: unknown, { preview = false } = {}): SeasonalEntry | null {
  if (!isRecord(value)) return null;
  const pack = value.pack;
  if (typeof pack !== "string" || !(SEASONAL_PACKS as readonly string[]).includes(pack)) return null;
  const allow = PACK_ALLOWLIST[pack as SeasonalPack];
  const id = text(value.id, 40);
  if (!/^[a-z0-9-]{1,40}$/.test(id)) return null;

  const paletteInput = isRecord(value.palette) ? value.palette : {};
  const palette = { surface: color(paletteInput.surface), ink: color(paletteInput.ink), accent: color(paletteInput.accent), accentAlt: color(paletteInput.accentAlt) };
  if (!palette.surface || !palette.ink || !palette.accent || !palette.accentAlt) return null;

  let startsAt = Number.NEGATIVE_INFINITY;
  let endsAt = Number.POSITIVE_INFINITY;
  if (!preview) {
    startsAt = typeof value.startsAt === "string" ? Date.parse(value.startsAt) : Number.NaN;
    endsAt = typeof value.endsAt === "string" ? Date.parse(value.endsAt) : Number.NaN;
    if (!Number.isFinite(startsAt) || !Number.isFinite(endsAt) || endsAt <= startsAt) return null;
  }

  const locales = (Array.isArray(value.locales) ? value.locales : []).filter((locale): locale is SeasonalLocale => locale === "en" || locale === "vi");
  if (locales.length === 0) return null;

  const effectInput = isRecord(value.effect) ? value.effect : {};
  const kind = allow.effects.includes(effectInput.kind as SeasonalEffect) ? (effectInput.kind as SeasonalEffect) : "none";
  const intensity = effectInput.intensity === "medium" || effectInput.intensity === "high" ? effectInput.intensity : "low";
  const asset = (key: unknown) => (typeof key === "string" && allow.assets.includes(key) ? key : null);
  const copy = isRecord(value.copy) ? value.copy : {};
  const decor = isRecord(value.decor) ? value.decor : {};

  return {
    id,
    pack: pack as SeasonalPack,
    label: localized(value.label, 60),
    locales: [...new Set(locales)],
    palette: palette as SeasonalPalette,
    brand: color(value.brand),
    effect: { kind, intensity },
    heroAsset: asset(value.heroAsset),
    supportingAsset: asset(value.supportingAsset),
    copy: { title: localized(copy.title, 120), body: localized(copy.body, 280) },
    decor: { cursor: decor.cursor !== false, clickBurst: decor.clickBurst !== false },
    startsAt,
    endsAt,
  };
}

export function parseSeasonalManifest(value: unknown): SeasonalManifest | null {
  if (!isRecord(value) || value.schema !== SEASONAL_SCHEMA || !Array.isArray(value.themes)) return null;
  const version = typeof value.version === "number" && Number.isInteger(value.version) && value.version >= 0 ? value.version : 0;
  const themes = value.themes
    .slice(0, MAX_THEMES)
    .map((theme) => parseSeasonalEntry(theme))
    .filter((theme): theme is SeasonalEntry => theme !== null);
  return { version, themes };
}

/** The entry to show now in `locale`; the earliest start wins if two overlap. */
export function activeSeasonalEntry(manifest: SeasonalManifest | null, locale: SeasonalLocale, now = Date.now()) {
  if (!manifest) return null;
  return (
    manifest.themes
      .filter((theme) => theme.locales.includes(locale) && theme.startsAt <= now && now < theme.endsAt)
      .sort((a, b) => a.startsAt - b.startsAt)[0] ?? null
  );
}

/** Milliseconds until the next start or end in `manifest`, so an open tab switches on time; null when none is left. */
export function nextSeasonalBoundary(manifest: SeasonalManifest | null, now = Date.now()) {
  if (!manifest) return null;
  const upcoming = manifest.themes.flatMap((theme) => [theme.startsAt, theme.endsAt]).filter((time) => Number.isFinite(time) && time > now);
  return upcoming.length ? Math.min(...upcoming) - now : null;
}
