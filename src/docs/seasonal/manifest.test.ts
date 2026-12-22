import { describe, expect, it } from "vitest";
import { activeSeasonalEntry, nextSeasonalBoundary, parseSeasonalEntry, parseSeasonalManifest } from "./manifest";

const winter = {
  id: "winter-2026",
  pack: "winter",
  label: { en: "Winter holidays", vi: "Mùa lễ cuối năm" },
  locales: ["en", "vi"],
  palette: { surface: "#EAF6FF", ink: "#14313c", accent: "#1d514a", accentAlt: "#b52e43" },
  brand: null,
  effect: { kind: "snow", intensity: "medium" },
  heroAsset: "winter-christmas",
  supportingAsset: "winter-christmas-tree",
  copy: { title: { en: "", vi: "" }, body: { en: "", vi: "" } },
  startsAt: "2026-12-14T17:00:00.000Z",
  endsAt: "2026-12-31T17:00:00.000Z",
};

const tet = {
  ...winter,
  id: "tet-2027",
  pack: "tet",
  locales: ["vi"],
  palette: { surface: "#fff4d7", ink: "#3a261b", accent: "#a62639", accentAlt: "#f1c84b" },
  effect: { kind: "blossom", intensity: "low" },
  heroAsset: "tet-nam-bo",
  supportingAsset: "tet-lucky-envelopes",
  startsAt: "2026-12-28T17:00:00.000Z",
  endsAt: "2027-02-20T17:00:00.000Z",
};

const at = (iso: string) => Date.parse(iso);

describe("seasonal manifest (#519)", () => {
  it("reads an entry and normalizes colors and times", () => {
    const entry = parseSeasonalEntry(winter);
    expect(entry).toMatchObject({
      id: "winter-2026",
      pack: "winter",
      palette: { surface: "#eaf6ff" },
      effect: { kind: "snow", intensity: "medium" },
      heroAsset: "winter-christmas",
      startsAt: at(winter.startsAt),
      endsAt: at(winter.endsAt),
    });
  });

  it("falls back where it is safe and skips what it cannot show", () => {
    // Unknown fields are ignored; an effect or asset from another pack is dropped.
    expect(parseSeasonalEntry({ ...winter, extra: "<script>", effect: { kind: "blossom", intensity: "wild" }, heroAsset: "tet-nam-bo" })).toMatchObject({
      effect: { kind: "none", intensity: "low" },
      heroAsset: null,
    });
    expect(parseSeasonalEntry({ ...winter, heroAsset: "../../evil" })?.heroAsset).toBeNull();
    // Unknown pack, unsafe id, bad color, bad window, no locale: not shown.
    expect(parseSeasonalEntry({ ...winter, pack: "easter" })).toBeNull();
    // Each pack keeps its own effects and pictures.
    expect(parseSeasonalEntry({ ...winter, pack: "halloween", effect: { kind: "fog", intensity: "low" }, heroAsset: "halloween" })).toMatchObject({
      effect: { kind: "fog" },
      heroAsset: "halloween",
    });
    expect(parseSeasonalEntry({ ...winter, pack: "mid-autumn", effect: { kind: "fog", intensity: "low" }, heroAsset: "halloween" })).toMatchObject({
      effect: { kind: "none" },
      heroAsset: null,
    });
    expect(parseSeasonalEntry({ ...winter, id: "Winter 2026" })).toBeNull();
    expect(parseSeasonalEntry({ ...winter, palette: { ...winter.palette, ink: "red" } })).toBeNull();
    expect(parseSeasonalEntry({ ...winter, palette: { ...winter.palette, accent: "url(x)" } })).toBeNull();
    expect(parseSeasonalEntry({ ...winter, endsAt: winter.startsAt })).toBeNull();
    expect(parseSeasonalEntry({ ...winter, startsAt: "soon" })).toBeNull();
    expect(parseSeasonalEntry({ ...winter, locales: ["fr"] })).toBeNull();
    expect(parseSeasonalEntry(null)).toBeNull();
  });

  it("reads the dashboard switches for cursors and the click effect, on unless turned off (#537)", () => {
    expect(parseSeasonalEntry(winter)?.decor).toEqual({ cursor: true, clickBurst: true });
    expect(parseSeasonalEntry({ ...winter, decor: { cursor: false } })?.decor).toEqual({ cursor: false, clickBurst: true });
    expect(parseSeasonalEntry({ ...winter, decor: { cursor: "no", clickBurst: false } })?.decor).toEqual({ cursor: true, clickBurst: false });
    expect(parseSeasonalEntry({ ...winter, decor: "off" })?.decor).toEqual({ cursor: true, clickBurst: true });
  });

  it("previews ignore the window", () => {
    const entry = parseSeasonalEntry({ ...winter, startsAt: "2026-12-15T00:00", endsAt: undefined }, { preview: true });
    expect(entry?.startsAt).toBe(Number.NEGATIVE_INFINITY);
    expect(entry?.endsAt).toBe(Number.POSITIVE_INFINITY);
  });

  it("rejects other schema versions as a whole and caps the theme count", () => {
    expect(parseSeasonalManifest({ schema: 2, version: 3, themes: [winter] })).toBeNull();
    expect(parseSeasonalManifest({ version: 3, themes: [winter] })).toBeNull();
    expect(parseSeasonalManifest({ schema: 1, version: 3, themes: "nope" })).toBeNull();
    expect(parseSeasonalManifest({ schema: 1, version: 3, themes: [winter, { ...winter, pack: "x" }] })?.themes).toHaveLength(1);
    const many = Array.from({ length: 12 }, (_, index) => ({ ...winter, id: `w-${index}` }));
    expect(parseSeasonalManifest({ schema: 1, version: 1, themes: many })?.themes).toHaveLength(8);
  });

  it("picks the active entry by language and time", () => {
    const manifest = parseSeasonalManifest({ schema: 1, version: 4, themes: [tet, winter] });
    expect(activeSeasonalEntry(manifest, "en", at("2026-12-10T00:00:00Z"))).toBeNull();
    expect(activeSeasonalEntry(manifest, "en", at("2026-12-20T00:00:00Z"))?.id).toBe("winter-2026");
    // Both run on Dec 30 in Vietnamese: the earlier start wins; English only has winter.
    expect(activeSeasonalEntry(manifest, "vi", at("2026-12-30T00:00:00Z"))?.id).toBe("winter-2026");
    expect(activeSeasonalEntry(manifest, "en", at("2027-01-05T00:00:00Z"))).toBeNull();
    expect(activeSeasonalEntry(manifest, "vi", at("2027-01-05T00:00:00Z"))?.id).toBe("tet-2027");
    // End is exclusive.
    expect(activeSeasonalEntry(manifest, "vi", at(tet.endsAt))).toBeNull();
    expect(activeSeasonalEntry(null, "en")).toBeNull();
  });

  it("finds the next start or end", () => {
    const manifest = parseSeasonalManifest({ schema: 1, version: 4, themes: [winter, tet] });
    const now = at("2026-12-20T00:00:00Z");
    expect(nextSeasonalBoundary(manifest, now)).toBe(at(tet.startsAt) - now);
    expect(nextSeasonalBoundary(manifest, at("2027-03-01T00:00:00Z"))).toBeNull();
  });
});
