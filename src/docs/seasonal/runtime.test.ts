import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  PREVIEW_MESSAGE,
  PREVIEW_READY,
  SEASONAL_CACHE_KEY,
  SEASONAL_OFF_KEY,
  SEASONAL_STYLE_ID,
  applySeasonalRoot,
  previewOriginsFrom,
  seasonalShellCss,
  setSeasonalDecorations,
  startSeasonal,
  type SeasonalRuntimeEnv,
} from "./runtime";
import { getSeasonal, resetSeasonal } from "./store";

const NOW = Date.parse("2026-12-20T00:00:00Z");
const DAY = 86_400_000;
const RAMP = Array.from({ length: 16 }, (_, index) => `#${(index * 16).toString(16).padStart(2, "0")}2040`);

const entry = (patch: Record<string, unknown> = {}) => ({
  id: "winter-2026",
  pack: "winter",
  label: { en: "Winter holidays", vi: "Mùa lễ cuối năm" },
  locales: ["en", "vi"],
  palette: { surface: "#eaf6ff", ink: "#14313c", accent: "#1d514a", accentAlt: "#b52e43" },
  brand: null,
  effect: { kind: "snow", intensity: "low" },
  heroAsset: "winter-christmas",
  supportingAsset: null,
  copy: { title: { en: "", vi: "" }, body: { en: "", vi: "" } },
  startsAt: new Date(NOW - DAY).toISOString(),
  endsAt: new Date(NOW + 10 * DAY).toISOString(),
  ...patch,
});
const manifest = (themes: unknown[], version = 3) => ({ schema: 1, version, generatedAt: new Date(NOW).toISOString(), themes });

type Listener = (event: unknown) => void;

function fakeWindow({ search = "", framed = false } = {}) {
  const listeners = new Map<string, Set<Listener>>();
  const timers = new Map<number, { fn: () => void; ms: number }>();
  let nextTimer = 1;
  const parent = { postMessage: vi.fn() };
  const win: Record<string, unknown> = {
    document,
    location: { search },
    addEventListener: (type: string, listener: Listener) => {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type)!.add(listener);
    },
    removeEventListener: (type: string, listener: Listener) => listeners.get(type)?.delete(listener),
    setTimeout: (fn: () => void, ms: number) => {
      const id = nextTimer++;
      timers.set(id, { fn, ms });
      return id;
    },
    clearTimeout: (id: number | undefined) => {
      if (id !== undefined) timers.delete(id);
    },
  };
  win.parent = framed ? parent : win;
  const emit = (type: string, event: unknown) => listeners.get(type)?.forEach((listener) => listener(event));
  return { win: win as unknown as Window, parent, timers, emit, listeners };
}

function memoryStorage(initial: Record<string, string> = {}) {
  const map = new Map(Object.entries(initial));
  return {
    map,
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => void map.set(key, value),
    removeItem: (key: string) => void map.delete(key),
  };
}

const ok = (body: unknown) => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(body) } as Response);

const stops: Array<() => void> = [];
function start(env: SeasonalRuntimeEnv) {
  const stop = startSeasonal(env);
  stops.push(stop);
  return stop;
}

function makeEnv(patch: Partial<SeasonalRuntimeEnv> = {}, windowOptions?: Parameters<typeof fakeWindow>[0]) {
  const fake = fakeWindow(windowOptions);
  const storage = memoryStorage();
  const env: SeasonalRuntimeEnv = {
    url: "https://collector.example/seasonal/manifest",
    previewOrigins: ["https://dash.example", "http://localhost"],
    win: fake.win,
    storage,
    fetcher: vi.fn(() => ok(manifest([entry()]))),
    now: () => NOW,
    saveData: false,
    ramp: vi.fn(() => Promise.resolve(RAMP)),
    ...patch,
  };
  return { env, storage: (env.storage as ReturnType<typeof memoryStorage>) ?? storage, ...fake };
}

const root = () => document.documentElement;
const cacheOf = (storage: ReturnType<typeof memoryStorage>) => JSON.parse(storage.map.get(SEASONAL_CACHE_KEY) ?? "null");

afterEach(() => {
  for (const stop of stops.splice(0)) stop();
  for (const name of ["data-seasonal-theme", "data-seasonal-brand", "data-seasonal-reduce", "data-seasonal-paused"]) root().removeAttribute(name);
  document.getElementById(SEASONAL_STYLE_ID)?.remove();
  root().lang = "en";
  resetSeasonal();
});

describe("seasonal runtime (#519)", () => {
  it("does nothing without a manifest URL", () => {
    const { env } = makeEnv({ url: undefined });
    root().setAttribute("data-seasonal-theme", "winter");
    start(env);
    expect(env.fetcher).not.toHaveBeenCalled();
    expect(root().hasAttribute("data-seasonal-theme")).toBe(false);
    expect(getSeasonal().entry).toBeNull();
  });

  it("applies the live theme and caches it with its brand ramp", async () => {
    const live = manifest([entry({ brand: "#1D514A" })]);
    const { env, storage } = makeEnv({ fetcher: vi.fn(() => ok(live)) });
    start(env);
    await vi.waitFor(() => expect(getSeasonal().source).toBe("live"));
    expect(env.fetcher).toHaveBeenCalledWith(env.url, expect.objectContaining({ credentials: "omit" }));
    expect(root().getAttribute("data-seasonal-theme")).toBe("winter");
    expect(root().hasAttribute("data-seasonal-brand")).toBe(true);
    const style = document.getElementById(SEASONAL_STYLE_ID)?.textContent ?? "";
    expect(style).toContain('html[data-brand="sakura"][data-seasonal-brand]{--brand-10:#002040');
    expect(style).toContain(`--brand-160:${RAMP[15]}`);
    expect(getSeasonal().entry?.id).toBe("winter-2026");
    expect(cacheOf(storage)).toMatchObject({ fetchedAt: NOW, version: 3, manifest: live, ramps: { "#1d514a": RAMP } });

    // Next visit, offline: the cached theme and ramp apply without generating the ramp again.
    for (const stop of stops.splice(0)) stop();
    const ramp = vi.fn(() => Promise.resolve(RAMP));
    const next = makeEnv({ storage, ramp, fetcher: vi.fn(() => Promise.reject(new TypeError("offline"))) });
    start(next.env);
    await vi.waitFor(() => expect(getSeasonal().source).toBe("cache"));
    expect(root().hasAttribute("data-seasonal-brand")).toBe(true);
    expect(ramp).not.toHaveBeenCalled();
  });

  it("keeps a fresh cache when the API fails and drops one older than 7 days", async () => {
    const cached = (age: number) => memoryStorage({ [SEASONAL_CACHE_KEY]: JSON.stringify({ fetchedAt: NOW - age, version: 2, manifest: manifest([entry()], 2), ramps: {} }) });

    const fresh = makeEnv({ storage: cached(DAY), fetcher: vi.fn(() => Promise.resolve({ ok: false, status: 503 } as Response)) });
    start(fresh.env);
    await vi.waitFor(() => expect(root().getAttribute("data-seasonal-theme")).toBe("winter"));
    await Promise.resolve();
    expect(getSeasonal().source).toBe("cache");

    for (const stop of stops.splice(0)) stop();
    resetSeasonal();
    const stale = makeEnv({ storage: cached(8 * DAY), fetcher: vi.fn(() => Promise.reject(new TypeError("offline"))) });
    start(stale.env);
    await vi.waitFor(() => expect(stale.env.fetcher).toHaveBeenCalled());
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(root().hasAttribute("data-seasonal-theme")).toBe(false);
    expect(getSeasonal().entry).toBeNull();
  });

  it("clears the cache on an unsupported or invalid manifest", async () => {
    const storage = memoryStorage({ [SEASONAL_CACHE_KEY]: JSON.stringify({ fetchedAt: NOW, version: 2, manifest: manifest([entry()], 2), ramps: {} }) });
    const { env } = makeEnv({ storage, fetcher: vi.fn(() => ok({ schema: 2, version: 9, themes: [] })) });
    start(env);
    await vi.waitFor(() => expect(storage.map.has(SEASONAL_CACHE_KEY)).toBe(false));
    expect(root().hasAttribute("data-seasonal-theme")).toBe(false);
    expect(getSeasonal().entry).toBeNull();
  });

  it("follows the page language", async () => {
    const { env } = makeEnv({ fetcher: vi.fn(() => ok(manifest([entry({ id: "tet-2027", pack: "tet", locales: ["vi"], effect: { kind: "blossom", intensity: "low" } })]))) });
    start(env);
    await vi.waitFor(() => expect(getSeasonal().source).toBe(null));
    expect(root().hasAttribute("data-seasonal-theme")).toBe(false);
    root().lang = "vi";
    await vi.waitFor(() => expect(root().getAttribute("data-seasonal-theme")).toBe("tet"));
    root().lang = "en";
    await vi.waitFor(() => expect(root().hasAttribute("data-seasonal-theme")).toBe(false));
  });

  it("switches on time at the next start and end", async () => {
    let now = NOW;
    const upcoming = entry({ startsAt: new Date(NOW + 2 * 3_600_000).toISOString(), endsAt: new Date(NOW + 5 * 3_600_000).toISOString() });
    const { env, timers } = makeEnv({ now: () => now, fetcher: vi.fn(() => ok(manifest([upcoming]))) });
    start(env);
    await vi.waitFor(() => expect([...timers.values()].some((timer) => timer.ms === 2 * 3_600_000 + 1000)).toBe(true));
    expect(root().hasAttribute("data-seasonal-theme")).toBe(false);

    now = NOW + 2 * 3_600_000 + 1000;
    [...timers.values()].at(-1)!.fn();
    await vi.waitFor(() => expect(root().getAttribute("data-seasonal-theme")).toBe("winter"));
    await vi.waitFor(() => expect([...timers.values()].at(-1)?.ms).toBe(3 * 3_600_000));

    now = NOW + 5 * 3_600_000 + 1000;
    [...timers.values()].at(-1)!.fn();
    await vi.waitFor(() => expect(root().hasAttribute("data-seasonal-theme")).toBe(false));
  });

  it("?seasonal=off shows Sakura without a request", () => {
    const { env } = makeEnv({}, { search: "?seasonal=off" });
    root().setAttribute("data-seasonal-theme", "winter");
    start(env);
    expect(env.fetcher).not.toHaveBeenCalled();
    expect(root().hasAttribute("data-seasonal-theme")).toBe(false);
  });

  it("marks Save-Data as reduced motion and pauses in hidden tabs", async () => {
    const { env } = makeEnv({ saveData: true });
    start(env);
    await vi.waitFor(() => expect(getSeasonal().source).toBe("live"));
    expect(getSeasonal().motion).toBe("reduce");
    expect(root().hasAttribute("data-seasonal-reduce")).toBe(true);

    Object.defineProperty(document, "visibilityState", { value: "hidden", configurable: true });
    document.dispatchEvent(new Event("visibilitychange"));
    expect(root().hasAttribute("data-seasonal-paused")).toBe(true);
    Object.defineProperty(document, "visibilityState", { value: "visible", configurable: true });
    document.dispatchEvent(new Event("visibilitychange"));
    expect(root().hasAttribute("data-seasonal-paused")).toBe(false);
  });

  it("ignores a theme ramp that is not 16 colors", () => {
    applySeasonalRoot(document, { brand: "#1d514a", pack: "winter" } as never, ["#fff"], false);
    expect(root().getAttribute("data-seasonal-theme")).toBe("winter");
    expect(root().hasAttribute("data-seasonal-brand")).toBe(false);
    expect(document.getElementById(SEASONAL_STYLE_ID)).toBeNull();
  });

  it("tints the page shell from the palette, with or without a brand ramp", () => {
    const palette = { surface: "#eaf6ff", ink: "#14313c", accent: "#1d514a", accentAlt: "#b52e43" };
    applySeasonalRoot(document, { brand: null, pack: "winter", palette } as never, null, false);
    const css = document.getElementById(SEASONAL_STYLE_ID)?.textContent ?? "";
    expect(css).toBe(seasonalShellCss(palette));
    expect(css).toContain('html[data-brand="sakura"][data-seasonal-theme]{--shell-light:color-mix(in oklab,#eaf6ff 60%,#fff)');
    expect(css).toContain("--shell-dark:color-mix(in oklab,#1d514a 12%,#1c191b)");
    expect(root().hasAttribute("data-seasonal-brand")).toBe(false);
    expect(seasonalShellCss({ surface: "red;}", accent: "#1d514a" })).toBe("");

    applySeasonalRoot(document, null, null, false);
    expect(document.getElementById(SEASONAL_STYLE_ID)).toBeNull();
  });

  it("writes the same shell rule as the index.html bootstrap", () => {
    const html = readFileSync(resolve(__dirname, "../../../index.html"), "utf8");
    for (const part of ["60%,#fff);--shell-nav-light", " 90%,#fff);--shell-dark", " 12%,#1c191b);--shell-nav-dark", " 9%,#141213)}"]) {
      expect(html, part).toContain(part);
      expect(seasonalShellCss({ surface: "#eaf6ff", accent: "#1d514a" }), part).toContain(part.replace(/^ /, ""));
    }
  });

  it("stays off when the reader turned decorations off, and turns back on without a reload (#533)", async () => {
    const { env, storage } = makeEnv();
    storage.map.set(SEASONAL_OFF_KEY, "1");
    root().setAttribute("data-seasonal-theme", "winter");
    start(env);
    expect(env.fetcher).not.toHaveBeenCalled();
    expect(root().hasAttribute("data-seasonal-theme")).toBe(false);
    expect(getSeasonal()).toMatchObject({ entry: null, off: true });

    setSeasonalDecorations(true, env);
    expect(storage.map.has(SEASONAL_OFF_KEY)).toBe(false);
    expect(getSeasonal().off).toBe(false);
    await vi.waitFor(() => expect(getSeasonal().entry?.id).toBe("winter-2026"));
    expect(root().getAttribute("data-seasonal-theme")).toBe("winter");

    setSeasonalDecorations(false, env);
    expect(storage.map.get(SEASONAL_OFF_KEY)).toBe("1");
    expect(root().hasAttribute("data-seasonal-theme")).toBe(false);
    expect(getSeasonal()).toMatchObject({ entry: null, off: true });
  });

  it("?seasonal=off does not count as the reader's choice", () => {
    const { env } = makeEnv({}, { search: "?seasonal=off" });
    start(env);
    expect(getSeasonal().off).toBe(false);
  });

  it("index.html skips the cached theme when the reader turned decorations off", () => {
    const html = readFileSync(resolve(__dirname, "../../../index.html"), "utf8");
    expect(html).toContain(`localStorage.getItem("${SEASONAL_OFF_KEY}") !== "1"`);
  });
});

describe("seasonal preview (#518)", () => {
  it("builds the origin allowlist", () => {
    expect(previewOriginsFrom(" https://dash.example/ ,javascript:alert(1),https://a.example/path", false, "https://docs.example")).toEqual([
      "https://dash.example",
      "https://docs.example",
    ]);
    expect(previewOriginsFrom(undefined, true, "http://localhost:5173")).toEqual(["http://localhost:5173", "http://127.0.0.1:5173"]);
  });

  it("only listens inside a frame and announces itself to allowed origins", () => {
    const top = makeEnv({}, { search: "?seasonal-preview=1" });
    start(top.env);
    expect(top.listeners.get("message")?.size ?? 0).toBe(0);
    expect(top.env.fetcher).toHaveBeenCalled();

    const framed = makeEnv({}, { search: "?seasonal-preview=1", framed: true });
    start(framed.env);
    expect(framed.env.fetcher).not.toHaveBeenCalled();
    expect(framed.parent.postMessage.mock.calls).toEqual([
      [{ type: PREVIEW_READY }, "https://dash.example"],
      [{ type: PREVIEW_READY }, "http://localhost"],
    ]);
  });

  it("applies drafts from the dashboard and ignores other senders", async () => {
    const framed = makeEnv({}, { search: "?seasonal-preview=1", framed: true });
    start(framed.env);
    const draft = entry({ startsAt: "2026-12-15T00:00", endsAt: "2026-12-30T00:00", effect: { kind: "snow", intensity: "high" } });
    const send = (data: unknown, origin = "https://dash.example", source: unknown = framed.parent) => framed.emit("message", { data, origin, source });

    send({ type: PREVIEW_MESSAGE, entry: draft, motion: "normal", focus: "chapter" }, "https://evil.example");
    send({ type: PREVIEW_MESSAGE, entry: draft, motion: "normal", focus: "chapter" }, "https://dash.example", {});
    send({ type: "other", entry: draft });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(getSeasonal().entry).toBeNull();

    send({ type: PREVIEW_MESSAGE, entry: draft, motion: "reduce", focus: "hero" });
    await vi.waitFor(() => expect(getSeasonal().source).toBe("preview"));
    expect(getSeasonal()).toMatchObject({ motion: "reduce", focus: "hero", revision: 1, entry: { effect: { intensity: "high" } } });
    expect(root().getAttribute("data-seasonal-theme")).toBe("winter");
    expect(root().hasAttribute("data-seasonal-reduce")).toBe(true);

    // A draft for Vietnamese only does not show on the English page.
    send({ type: PREVIEW_MESSAGE, entry: { ...draft, locales: ["vi"] }, motion: "normal", focus: "chapter" });
    await vi.waitFor(() => expect(getSeasonal().revision).toBe(2));
    expect(getSeasonal().entry).toBeNull();
    expect(root().hasAttribute("data-seasonal-theme")).toBe(false);

    // Live view of "Sakura" from the dashboard.
    send({ type: PREVIEW_MESSAGE, entry: draft, motion: "normal", focus: "chapter" });
    await vi.waitFor(() => expect(getSeasonal().revision).toBe(3));
    send({ type: PREVIEW_MESSAGE, entry: null, motion: "normal", focus: "chapter" });
    await vi.waitFor(() => expect(getSeasonal().revision).toBe(4));
    expect(getSeasonal().entry).toBeNull();
    expect(framed.storage.map.size).toBe(0);
  });
});
