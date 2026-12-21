import { afterEach, describe, expect, it } from "vitest";
import { CURSOR_ATTR, cursorKind, cursorSvgs, seasonalCursorCss, startSeasonalCursor } from "./cursor";
import { SEASONAL_PACKS } from "./manifest";

const palette = { surface: "#eaf6ff", ink: "#14313c", accent: "#1d514a", accentAlt: "#b52e43" };

function over(target: Element, pointerType = "mouse") {
  const event = new Event("pointerover", { bubbles: true });
  Object.defineProperty(event, "pointerType", { value: pointerType });
  target.dispatchEvent(event);
}

afterEach(() => {
  document.body.innerHTML = "";
  document.head.querySelectorAll("style").forEach((style) => style.remove());
});

describe("seasonal cursors", () => {
  it("draws an arrow and a hand for every pack, small enough for a data URL", () => {
    for (const pack of SEASONAL_PACKS) {
      const svgs = cursorSvgs(pack, palette);
      expect(svgs).not.toBeNull();
      for (const svg of Object.values(svgs!)) {
        expect(svg).toMatch(/^<svg [^>]*width="32" height="32" viewBox="0 0 32 32">/);
        expect(new Blob([svg]).size).toBeLessThan(1536);
      }
    }
  });

  it("keeps the page's choice: default and pointer become arrow and hand, text and the rest stay native", () => {
    document.body.innerHTML = `<div id="box"><p id="text">Words</p></div><button id="btn">Go</button><input id="field" /><span id="icon"></span>`;
    const get = (id: string) => document.getElementById(id)!;
    expect(cursorKind(get("box"), "pointer")).toBe("hand");
    expect(cursorKind(get("box"), "default")).toBe("arrow");
    expect(cursorKind(get("box"), "auto")).toBe("arrow");
    expect(cursorKind(get("text"), "auto")).toBeNull();
    expect(cursorKind(get("btn"), "auto")).toBe("arrow");
    expect(cursorKind(get("field"), "auto")).toBeNull();
    expect(cursorKind(get("icon"), "auto", "none")).toBe("arrow");
    for (const native of ["text", "not-allowed", "grab", "ew-resize", "wait", "help"]) expect(cursorKind(get("box"), native)).toBeNull();
  });

  it("scopes the rules to mouse, the Sakura brand and contrast that is not raised", () => {
    const css = seasonalCursorCss("tet", palette);
    expect(css).toMatch(/^@media \(hover:hover\) and \(pointer:fine\) and \(forced-colors:none\) and \(not \(prefers-contrast:more\)\)/);
    expect(css).toContain('html[data-brand="sakura"][data-seasonal-theme]:not([data-theme="high-contrast"])');
    expect(css).toContain(`[${CURSOR_ATTR}="arrow"]{cursor:url("data:image/svg+xml,`);
    expect(css).toContain(") 5 4,default!important}");
    expect(css).toContain(") 12 3,pointer!important}");
    expect(seasonalCursorCss("tet", { ...palette, accent: "red" })).toBe("");
  });

  it("marks only the element under the mouse and cleans up", () => {
    document.body.innerHTML = `<a id="link" href="/x" style="cursor:pointer">Link</a><div id="pane" style="cursor:default"></div><div id="grab" style="cursor:grab"></div>`;
    const stop = startSeasonalCursor(document, "winter", palette);
    const get = (id: string) => document.getElementById(id)!;
    expect(document.getElementById("yugen-seasonal-cursor")).not.toBeNull();

    over(get("link"));
    expect(get("link").getAttribute(CURSOR_ATTR)).toBe("hand");
    over(get("pane"));
    expect(get("link").hasAttribute(CURSOR_ATTR)).toBe(false);
    expect(get("pane").getAttribute(CURSOR_ATTR)).toBe("arrow");
    over(get("grab"));
    expect(document.querySelector(`[${CURSOR_ATTR}]`)).toBeNull();
    over(get("link"), "touch");
    expect(document.querySelector(`[${CURSOR_ATTR}]`)).toBeNull();

    over(get("link"));
    stop();
    expect(document.querySelector(`[${CURSOR_ATTR}]`)).toBeNull();
    expect(document.getElementById("yugen-seasonal-cursor")).toBeNull();
    over(get("pane"));
    expect(document.querySelector(`[${CURSOR_ATTR}]`)).toBeNull();
  });
});
