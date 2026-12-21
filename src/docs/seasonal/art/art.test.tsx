import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SEASONAL_PACKS } from "../manifest";
import { HALLOWEEN_ART } from "./halloween";
import { loadPackDecor } from "./load";
import { MID_AUTUMN_ART } from "./mid-autumn";
import type { ArtProps } from "./svg";
import { TET_ART } from "./tet";
import { WINTER_ART } from "./winter";

const PACKS = { winter: WINTER_ART, tet: TET_ART, halloween: HALLOWEEN_ART, "mid-autumn": MID_AUTUMN_ART } as Record<string, Record<string, ComponentType<ArtProps>>>;

/** Drops var(...) calls, innermost first, so only hard-coded values are left. */
function withoutVars(markup: string) {
  let rest = markup;
  for (let previous = ""; previous !== rest; ) {
    previous = rest;
    rest = rest.replace(/var\([^()]*\)/g, "");
  }
  return rest;
}

describe("seasonal SVG art (#518)", () => {
  for (const [pack, art] of Object.entries(PACKS)) {
    it(`${pack}: decorative, palette colors only, within budget`, () => {
      let total = 0;
      for (const [name, Art] of Object.entries(art)) {
        const markup = renderToStaticMarkup(<Art size={32} className="x" />);
        total += Buffer.byteLength(renderToStaticMarkup(<Art />));
        expect(markup, name).toMatch(/^<svg viewBox="0 0 \d+ \d+" style="height:32px;width:auto;aspect-ratio:\d+ \/ \d+" class="x" aria-hidden="true" focusable="false">/);
        expect(withoutVars(markup), name).not.toMatch(/#[0-9a-f]{3,8}\b|rgb\(|hsl\(/i);
        expect(markup, name).not.toMatch(/<(image|foreignObject|script|filter|text)\b/);
        // A 48 x 48 crest has four times the area of a 24 x 24 piece: 3 kB instead of 2.
        const limit = markup.includes('viewBox="0 0 48 48"') ? 3072 : 2048;
        expect(Buffer.byteLength(renderToStaticMarkup(<Art />)), name).toBeLessThanOrEqual(limit);
      }
      expect(total).toBeLessThanOrEqual(12 * 1024);
    });
  }

  it("loads each pack's decoration from its own module", async () => {
    for (const pack of SEASONAL_PACKS) {
      const decor = await loadPackDecor(pack);
      const art = Object.values(PACKS[pack]);
      expect(art, pack).toContain(decor.divider);
      if (decor.sprite) expect(art, pack).toContain(decor.sprite);
      expect(art, pack).toContain(decor.crest);
      expect(renderToStaticMarkup(<decor.crest />), pack).toContain('viewBox="0 0 48 48"');
      expect(decor.marks.length, pack).toBeGreaterThanOrEqual(3);
      for (const Mark of decor.marks) {
        expect(art, pack).toContain(Mark);
        expect(renderToStaticMarkup(<Mark />), pack).toContain('viewBox="0 0 24 24"');
      }
    }
    // Packs with a sprite effect ship the sprite.
    expect((await loadPackDecor("tet")).sprite).toBe(TET_ART.MaiBlossom);
    expect((await loadPackDecor("mid-autumn")).sprite).toBe(MID_AUTUMN_ART.StarLantern);
  });

  it("draws mai with exactly five petals", () => {
    const markup = renderToStaticMarkup(<TET_ART.MaiBlossom />);
    const petals = markup.match(/<path[^>]*d="(M12 10\.8[^"]*)"/)?.[1] ?? "";
    expect(petals.match(/Z/g)).toHaveLength(5);
  });

  it("ships the tile patterns as encoded CSS masks", () => {
    const css = readFileSync(resolve(__dirname, "patterns.css"), "utf8");
    for (const name of ["yg-pattern-giftwrap", "yg-pattern-tet"]) {
      const rule = css.slice(css.indexOf(`.${name} {`));
      expect(rule).toMatch(/mask-image: url\("data:image\/svg\+xml,%3Csvg xmlns='http:\/\/www\.w3\.org\/2000\/svg' viewBox='0 0 24 24'%3E/);
    }
    // Encoded: no raw angle brackets or # inside the data URIs.
    for (const uri of css.match(/url\("data:[^"]+"\)/g) ?? []) expect(uri).not.toMatch(/[<>#]/);
  });
});
