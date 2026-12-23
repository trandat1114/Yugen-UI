import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { parseSeasonalEntry, type SeasonalEntry } from "./manifest";
import { SEASONAL_PACKS } from "./manifest";
import { pageArtAsset, SEASONAL_ASSETS, supportArtAsset } from "./packs";
import {
  SeasonalFooterSlot,
  SeasonalHeroArtSlot,
  SeasonalNotFoundArtSlot,
  SeasonalPageArtSlot,
  SeasonalSupportMarksSlot,
  SeasonalSupportPictureSlot,
} from "./SiteSlots";
import { resetSeasonal, setSeasonal } from "./store";

const entryOf = (patch: Record<string, unknown> = {}) =>
  parseSeasonalEntry(
    {
      id: "winter-2026",
      pack: "winter",
      label: { en: "Winter", vi: "Mùa đông" },
      locales: ["en", "vi"],
      palette: { surface: "#eaf6ff", ink: "#14313c", accent: "#1d514a", accentAlt: "#b52e43" },
      brand: null,
      effect: { kind: "snow", intensity: "low" },
      heroAsset: "winter-christmas",
      supportingAsset: "winter-christmas-tree",
      copy: { title: { en: "", vi: "" }, body: { en: "", vi: "" } },
      ...patch,
    },
    { preview: true },
  ) as SeasonalEntry;

afterEach(() => {
  act(() => resetSeasonal());
});

describe("seasonal art on every page (#518)", () => {
  it("renders nothing without a theme", () => {
    const { container } = render(
      <header>
        <SeasonalPageArtSlot />
        <SeasonalPageArtSlot variant="scene" />
        <SeasonalFooterSlot />
        <SeasonalSupportPictureSlot className="x" />
        <SeasonalSupportMarksSlot />
        <svg>
          <SeasonalHeroArtSlot />
        </svg>
      </header>,
    );
    expect(container.querySelector("header")!.children).toHaveLength(1);
    expect(container.querySelector("svg")).toBeEmptyDOMElement();
  });

  it("puts the pack's other object picture in page headers", async () => {
    setSeasonal({ entry: entryOf(), source: "live" });
    const { container } = render(
      <header>
        <SeasonalPageArtSlot />
      </header>,
    );
    await vi.waitFor(() => expect(container.querySelector("img")).not.toBeNull());
    const art = container.querySelector(".yg-page-art")!;
    expect(art.parentElement!.tagName).toBe("HEADER");
    expect(art).toHaveAttribute("aria-hidden");
    expect(container.querySelector("img")).toHaveAttribute("src", "/seasonal/winter-christmas-gifts-640.webp");
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
  });

  it("picks a different object picture from the home section, or the first one", () => {
    expect(pageArtAsset({ pack: "winter", supportingAsset: "winter-christmas-gifts" })).toBe("winter-christmas-tree");
    expect(pageArtAsset({ pack: "tet", supportingAsset: null })).toBe("tet-lucky-envelopes");
    expect(pageArtAsset({ pack: "halloween", supportingAsset: "halloween-pumpkins" })).toBe("halloween-moon-bats");
    expect(pageArtAsset({ pack: "mid-autumn", supportingAsset: "mid-autumn-lanterns" })).toBe("mid-autumn-moon-cloud");
  });

  it("sets the pack divider on the footer rule in the theme colors", async () => {
    setSeasonal({ entry: entryOf(), source: "live" });
    const { container } = render(
      <footer>
        <SeasonalFooterSlot />
      </footer>,
    );
    await vi.waitFor(() => expect(container.querySelector(".yg-footer-ornament svg")).not.toBeNull());
    const ornament = container.querySelector<HTMLElement>(".yg-footer-ornament")!;
    expect(ornament).toHaveAttribute("aria-hidden");
    expect(ornament.style.getPropertyValue("--palette-accent")).toBe("#1d514a");
    expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });

  it("puts the pack's lost-path picture above the 404 code (#546)", async () => {
    setSeasonal({ entry: entryOf({ pack: "tet", heroAsset: "tet-nam-bo", supportingAsset: null, effect: { kind: "none", intensity: "low" } }), source: "live" });
    const { container } = render(<SeasonalNotFoundArtSlot />);
    await vi.waitFor(() => expect(container.querySelector(".yg-notfound-art img")).not.toBeNull());
    expect(container.querySelector(".yg-notfound-art")).toHaveAttribute("aria-hidden");
    expect(container.querySelector("img")).toHaveAttribute("src", "/seasonal/tet-nam-bo-notfound-640.webp");
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
  });

  it("puts the pack's banner as a band in the community header", async () => {
    setSeasonal({ entry: entryOf(), source: "live" });
    const { container } = render(
      <header>
        <SeasonalPageArtSlot variant="scene" />
      </header>,
    );
    await vi.waitFor(() => expect(container.querySelector(".yg-page-scene img")).not.toBeNull());
    expect(container.querySelector(".yg-page-art")).toBeNull();
    expect(container.querySelector("img")).toHaveAttribute("src", "/seasonal/winter-christmas-community-1600.webp");
  });

  it("draws the crest and the seal inside the home hero's SVG", async () => {
    setSeasonal({ entry: entryOf(), source: "live" });
    const { container } = render(
      <svg viewBox="-270 -480 1830 2480">
        <SeasonalHeroArtSlot />
      </svg>,
    );
    await vi.waitFor(() => expect(container.querySelector(".yg-season-crest svg")).not.toBeNull());
    const hero = container.querySelector<SVGGElement>(".yg-season-hero")!;
    expect(hero.parentElement!.tagName.toLowerCase()).toBe("svg");
    expect(hero.style.getPropertyValue("--palette-accent-alt")).toBe("#b52e43");
    expect(container.querySelector(".yg-season-crest svg")).toHaveAttribute("viewBox", "0 0 48 48");
    expect(container.querySelector(".yg-season-seal rect")).toHaveAttribute("stroke", "currentColor");
    expect(container.querySelector(".yg-season-seal svg")).toHaveAttribute("viewBox", "0 0 24 24");
  });

  it("dresses the support page: the pack's giving picture and its marks", async () => {
    setSeasonal({ entry: entryOf(), source: "live" });
    const { container } = render(
      <div>
        <SeasonalSupportPictureSlot className="w-40" />
        <div className="relative">
          <SeasonalSupportMarksSlot />
        </div>
      </div>,
    );
    await vi.waitFor(() => expect(container.querySelectorAll(".yg-support-marks svg")).toHaveLength(4));
    expect(container.querySelector("img")).toHaveAttribute("src", "/seasonal/winter-christmas-support-640.webp");
    expect(container.querySelector("img")).toHaveClass("w-40");
    expect(container.querySelector(".yg-support-marks")).toHaveAttribute("aria-hidden");
    for (const pack of SEASONAL_PACKS) expect(SEASONAL_ASSETS[supportArtAsset({ pack })], pack).toBeDefined();
  });
});
