import { afterEach, describe, expect, it, vi } from "vitest";
import { startClickBurst } from "./burst";
import { seasonalFavicon, startSeasonalFavicon } from "./favicon";

const palette = { surface: "#fff4d7", ink: "#3a261b", accent: "#a62639", accentAlt: "#f1c84b" };
const ICON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20"/></svg>';

function down(target: Element, patch: Partial<PointerEventInit> & { isPrimary?: boolean } = {}) {
  const event = new MouseEvent("pointerdown", { bubbles: true, clientX: 40, clientY: 60, button: patch.button ?? 0 });
  Object.defineProperty(event, "isPrimary", { value: patch.isPrimary ?? true });
  target.dispatchEvent(event);
}

afterEach(() => {
  document.head.innerHTML = "";
  document.body.innerHTML = "";
  document.documentElement.removeAttribute("data-seasonal-reduce");
  document.documentElement.removeAttribute("data-theme");
});

describe("seasonal favicon (#534)", () => {
  it("adds the pack's badge to the site icon and keeps the rest", () => {
    const icon = seasonalFavicon(ICON, "tet", palette)!;
    expect(icon.startsWith(ICON.slice(0, -"</svg>".length))).toBe(true);
    expect(icon).toContain('<circle cx="37" cy="37" r="10.5" fill="#fff" stroke="#a62639"');
    expect(icon).toContain('fill="#f1c84b"');
    expect(icon.endsWith("</svg>")).toBe(true);
    expect(seasonalFavicon(ICON.replace("0 0 48 48", "0 0 32 32"), "tet", palette)).toBeNull();
  });

  it("swaps the icon link and puts the original back", async () => {
    document.head.innerHTML = '<link rel="icon" type="image/svg+xml" href="/favicon.svg">';
    const link = document.querySelector("link")!;
    const fetcher = vi.fn(() => Promise.resolve(new Response(ICON)));
    const stop = startSeasonalFavicon(document, "winter", palette, fetcher);
    await vi.waitFor(() => expect(link.getAttribute("href")).toMatch(/^data:image\/svg\+xml,/));
    stop();
    expect(link.getAttribute("href")).toBe("/favicon.svg");
  });

  it("leaves the icon alone when it cannot be read", async () => {
    document.head.innerHTML = '<link rel="icon" type="image/svg+xml" href="/favicon.svg">';
    const fetcher = vi.fn(() => Promise.resolve(new Response("", { status: 404 })));
    const stop = startSeasonalFavicon(document, "winter", palette, fetcher);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(document.querySelector("link")!.getAttribute("href")).toBe("/favicon.svg");
    stop();
  });
});

describe("seasonal click effect (#535)", () => {
  it("bursts six marks at the pointer and cleans up", () => {
    document.body.innerHTML = '<main><button id="go">Go</button></main>';
    const stop = startClickBurst(document, "halloween", palette, () => 0.5);
    down(document.getElementById("go")!);
    const burst = document.querySelector<HTMLElement>(".yg-burst")!;
    expect(burst).toHaveAttribute("aria-hidden", "true");
    expect(burst.style.left).toBe("40px");
    expect(burst.style.getPropertyValue("--burst-image")).toMatch(/^url\("data:image\/svg\+xml,/);
    expect(burst.querySelectorAll("i")).toHaveLength(6);
    burst.lastElementChild!.dispatchEvent(new Event("animationend"));
    expect(document.querySelector(".yg-burst")).toBeNull();
    down(document.body);
    stop();
    expect(document.querySelector(".yg-burst")).toBeNull();
    down(document.body);
    expect(document.querySelector(".yg-burst")).toBeNull();
  });

  it("stays still for reduced motion, high contrast, fields, other buttons and past three at once", () => {
    document.body.innerHTML = '<input id="field"><p id="text">Text</p>';
    const stop = startClickBurst(document, "winter", palette);
    const text = document.getElementById("text")!;
    down(document.getElementById("field")!);
    down(text, { button: 2 });
    down(text, { isPrimary: false });
    document.documentElement.setAttribute("data-seasonal-reduce", "");
    down(text);
    document.documentElement.removeAttribute("data-seasonal-reduce");
    document.documentElement.setAttribute("data-theme", "high-contrast");
    down(text);
    expect(document.querySelectorAll(".yg-burst")).toHaveLength(0);
    document.documentElement.removeAttribute("data-theme");
    for (let index = 0; index < 5; index += 1) down(text);
    expect(document.querySelectorAll(".yg-burst")).toHaveLength(3);
    stop();
  });
});
