import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { parseSeasonalEntry, type SeasonalEntry } from "./manifest";
import { pageArtAsset } from "./packs";
import { SeasonalFooterSlot, SeasonalPageArtSlot } from "./SiteSlots";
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
        <SeasonalFooterSlot />
      </header>,
    );
    expect(container.querySelector("header")).toBeEmptyDOMElement();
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
});
