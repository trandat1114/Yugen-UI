import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "../i18n";
import { parseSeasonalEntry, type SeasonalEntry } from "./manifest";
import { SeasonalChapterSlot, SeasonalHeroSlot } from "./SeasonalSlots";
import { resetSeasonal, setSeasonal } from "./store";

const base = {
  id: "tet-2027",
  pack: "tet",
  label: { en: "Lunar New Year · Southern Vietnam", vi: "Tết cổ truyền · Nam Bộ" },
  locales: ["en", "vi"],
  palette: { surface: "#fff4d7", ink: "#3a261b", accent: "#a62639", accentAlt: "#f1c84b" },
  brand: null,
  effect: { kind: "blossom", intensity: "medium" },
  heroAsset: "tet-nam-bo",
  supportingAsset: "tet-lucky-envelopes",
  copy: { title: { en: "", vi: "" }, body: { en: "", vi: "" } },
};
const entryOf = (patch: Record<string, unknown> = {}) => parseSeasonalEntry({ ...base, ...patch }, { preview: true }) as SeasonalEntry;

afterEach(() => {
  act(() => resetSeasonal());
});

describe("seasonal home slots (#518)", () => {
  it("render nothing without a theme", () => {
    const { container } = render(
      <>
        <SeasonalHeroSlot />
        <SeasonalChapterSlot />
      </>,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("shows the pack copy, links and decorative artwork", async () => {
    setSeasonal({ entry: entryOf(), source: "live" });
    const { container } = render(
      <LocaleProvider locale="en">
        <SeasonalChapterSlot />
      </LocaleProvider>,
    );
    const heading = await screen.findByRole("heading", { level: 2, name: "Happy Lunar New Year" });
    const section = heading.closest("section")!;
    expect(section).toHaveAttribute("aria-labelledby", heading.id);
    expect(section.style.getPropertyValue("--palette-accent")).toBe("#a62639");
    expect(screen.getByText("Lunar New Year · Southern Vietnam")).toBeInTheDocument();
    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(["/foundations/color", "/foundations/motion", "/theme-designer"]);
    // Artwork is decoration: hidden from assistive tech, empty alt, lazy.
    const images = container.querySelectorAll("img");
    expect(images).toHaveLength(2);
    for (const image of images) {
      expect(image).toHaveAttribute("alt", "");
      expect(image).toHaveAttribute("loading", "lazy");
      expect(image.closest("[aria-hidden]")).not.toBeNull();
    }
    expect(images[0].getAttribute("srcset")).toBe("/seasonal/tet-nam-bo-720.webp 720w, /seasonal/tet-nam-bo-1280.webp 1280w");
    // SVG decoration from the Tết art chunk: the divider and one mark per card, all hidden from assistive tech.
    await vi.waitFor(() => expect(section.querySelectorAll(".yg-season__mark")).toHaveLength(3));
    const svgs = section.querySelectorAll("svg:not(.yg-season__card-icon)");
    expect(svgs).toHaveLength(4);
    for (const svg of svgs) expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(section.querySelector(".yg-season__divider")).not.toBeNull();
    expect(section.querySelectorAll(".yg-season__mark")).toHaveLength(3);
  });

  it("uses the manifest copy and the page language", async () => {
    setSeasonal({
      entry: entryOf({ copy: { title: { en: "", vi: "Xuân an khang" }, body: { en: "", vi: "Chúc bạn một năm mới nhiều niềm vui." } }, supportingAsset: null }),
      source: "live",
    });
    const { container } = render(
      <LocaleProvider locale="vi">
        <SeasonalChapterSlot />
      </LocaleProvider>,
    );
    expect(await screen.findByRole("heading", { level: 2, name: "Xuân an khang" })).toBeInTheDocument();
    expect(screen.getByText("Chúc bạn một năm mới nhiều niềm vui.")).toBeInTheDocument();
    expect(screen.getByText("Tết cổ truyền · Nam Bộ")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Theme Designer/ })).toHaveAttribute("href", "/vi/theme-designer");
    expect(container.querySelectorAll("img")).toHaveLength(1);
  });

  it("keeps a hyphenated word of the title on one line", async () => {
    setSeasonal({ entry: entryOf({ pack: "mid-autumn", effect: { kind: "lanterns", intensity: "low" }, heroAsset: null, supportingAsset: null }), source: "live" });
    render(
      <LocaleProvider locale="en">
        <SeasonalChapterSlot />
      </LocaleProvider>,
    );
    const heading = await screen.findByRole("heading", { level: 2, name: "Happy Mid-Autumn Festival" });
    expect(heading.querySelector(".yg-season__keep")).toHaveTextContent(/^Mid-Autumn$/);
  });

  it("draws the effect for the pack and intensity", async () => {
    setSeasonal({ entry: entryOf(), source: "live" });
    const { container, rerender } = render(<SeasonalHeroSlot />);
    await vi.waitFor(() => expect(container.querySelectorAll(".yg-sprite")).toHaveLength(5));
    const layer = container.querySelector(".yg-season-effect")!;
    expect(layer).toHaveAttribute("aria-hidden", "true");
    expect(layer).toHaveAttribute("data-effect", "blossom");
    expect(layer).not.toHaveAttribute("data-reduce");

    act(() => setSeasonal({ entry: entryOf({ pack: "winter", effect: { kind: "snow", intensity: "high" }, heroAsset: null, supportingAsset: null }), motion: "reduce" }));
    rerender(<SeasonalHeroSlot />);
    const snow = container.querySelector(".yg-season-effect")!;
    expect(snow).toHaveAttribute("data-effect", "snow");
    expect(snow).toHaveAttribute("data-intensity", "high");
    expect(snow).toHaveAttribute("data-reduce");
    expect(container.querySelectorAll(".yg-sprite")).toHaveLength(0);

    // Mid-Autumn: lanterns from that pack's chunk; Halloween fog is CSS only.
    act(() => setSeasonal({ entry: entryOf({ pack: "mid-autumn", effect: { kind: "lanterns", intensity: "medium" }, heroAsset: null, supportingAsset: null }), motion: "normal" }));
    await vi.waitFor(() => expect(container.querySelectorAll(".yg-sprite")).toHaveLength(3));
    expect(container.querySelector(".yg-season-effect")).toHaveAttribute("data-effect", "lanterns");
    act(() => setSeasonal({ entry: entryOf({ pack: "halloween", effect: { kind: "fog", intensity: "high" }, heroAsset: null, supportingAsset: null }) }));
    expect(container.querySelector(".yg-season-effect")).toHaveAttribute("data-effect", "fog");
    expect(container.querySelectorAll(".yg-sprite")).toHaveLength(0);
  });

  it("scrolls to the part the dashboard previews", async () => {
    const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
    setSeasonal({ entry: entryOf(), source: "preview", focus: "chapter", revision: 1 });
    render(
      <LocaleProvider locale="en">
        <SeasonalChapterSlot />
      </LocaleProvider>,
    );
    await screen.findByRole("heading", { level: 2 });
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    act(() => setSeasonal({ revision: 2 }));
    expect(scrollIntoView).toHaveBeenCalledTimes(2);
    scrollIntoView.mockRestore();
  });
});
