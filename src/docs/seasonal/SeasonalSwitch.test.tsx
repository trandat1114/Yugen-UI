import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "../i18n";
import { parseSeasonalEntry, type SeasonalEntry } from "./manifest";
import { SeasonalSwitch } from "./SeasonalSwitch";
import { resetSeasonal, setSeasonal } from "./store";

const setSeasonalDecorations = vi.fn();
vi.mock("./runtime", () => ({ setSeasonalDecorations: (on: boolean) => setSeasonalDecorations(on) }));

const entry = parseSeasonalEntry(
  {
    id: "winter-2026",
    pack: "winter",
    label: { en: "Winter", vi: "Mùa đông" },
    locales: ["en", "vi"],
    palette: { surface: "#eaf6ff", ink: "#14313c", accent: "#1d514a", accentAlt: "#b52e43" },
    effect: { kind: "snow", intensity: "low" },
    copy: { title: { en: "", vi: "" }, body: { en: "", vi: "" } },
  },
  { preview: true },
) as SeasonalEntry;

const view = () =>
  render(
    <LocaleProvider locale="vi">
      <SeasonalSwitch />
    </LocaleProvider>,
  );

beforeEach(() => vi.stubEnv("VITE_SEASONAL_THEME_URL", "https://collector.example/seasonal/manifest"));

afterEach(() => {
  vi.unstubAllEnvs();
  setSeasonalDecorations.mockClear();
  act(() => resetSeasonal());
});

describe("seasonal switch in the appearance menu (#533)", () => {
  it("shows only while a theme is on or after the reader turned it off, never in the preview", () => {
    const { container, rerender } = view();
    expect(container).toBeEmptyDOMElement();
    act(() => setSeasonal({ entry, source: "preview" }));
    rerender(
      <LocaleProvider locale="vi">
        <SeasonalSwitch />
      </LocaleProvider>,
    );
    expect(container).toBeEmptyDOMElement();
    act(() => setSeasonal({ entry: null, source: null, off: true }));
    expect(screen.getByRole("switch", { name: "Trang trí theo mùa" })).not.toBeChecked();
  });

  it("turns decorations off and back on through the runtime", async () => {
    act(() => setSeasonal({ entry, source: "live" }));
    view();
    const toggle = screen.getByRole("switch", { name: "Trang trí theo mùa" });
    expect(toggle).toBeChecked();
    fireEvent.click(toggle);
    await vi.waitFor(() => expect(setSeasonalDecorations).toHaveBeenCalledWith(false));
  });
});
