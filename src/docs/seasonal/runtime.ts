import {
  activeSeasonalEntry,
  nextSeasonalBoundary,
  parseSeasonalEntry,
  parseSeasonalManifest,
  type SeasonalEntry,
  type SeasonalLocale,
  type SeasonalManifest,
} from "./manifest";
import { setSeasonal, type SeasonalState } from "./store";

/**
 * Seasonal theme runtime (#519). Loaded after first paint by App; never blocks render.
 *
 * - Live: reads the last good manifest from localStorage, then fetches `VITE_SEASONAL_THEME_URL`. A valid manifest
 *   replaces the cache; an invalid one or another schema clears it (Sakura). A network or server error keeps a cache
 *   younger than 7 days, else Sakura. No URL at build time = never fetch.
 * - Preview: inside the dashboard frame (`?seasonal-preview=1`), entries arrive by postMessage from an allowed origin
 *   and nothing is stored.
 * - `?seasonal=off` shows Sakura for that page load.
 *
 * It sets `data-seasonal-theme` (and `data-seasonal-brand` with a generated ramp) on <html>; components read the
 * entry from ./store. index.html applies the cached theme before the first paint so repeat visits do not flash.
 */

export const SEASONAL_CACHE_KEY = "yugen-docs-seasonal";
/** Set to "1" when the reader turns seasonal decorations off (#533); index.html reads the same key. */
export const SEASONAL_OFF_KEY = "yugen-docs-seasonal-off";
export const SEASONAL_CACHE_MAX_AGE = 7 * 86_400_000;
export const SEASONAL_STYLE_ID = "yugen-seasonal-style";
export const PREVIEW_READY = "yugen-seasonal:ready";
export const PREVIEW_MESSAGE = "yugen-seasonal:preview";
const MAX_TIMEOUT = 2 ** 31 - 1;
const HEX = /^#[0-9a-f]{6}$/i;

export interface SeasonalRuntimeEnv {
  url: string | undefined;
  previewOrigins: string[];
  win: Window;
  storage: Pick<Storage, "getItem" | "setItem" | "removeItem"> | null;
  fetcher: typeof fetch;
  now: () => number;
  saveData: boolean;
  /** 16-step brand ramp from a key color; loaded on demand. */
  ramp: (hex: string) => Promise<string[]>;
}

interface SeasonalCache {
  fetchedAt: number;
  version: number;
  manifest: unknown;
  /** Generated ramps by brand color, so index.html can apply them before paint. */
  ramps: Record<string, string[]>;
}

/** Origins allowed to drive the preview: the build variable, the docs origin itself, and Vite's dev port in dev. */
export function previewOriginsFrom(value: string | undefined, dev: boolean, self: string) {
  const list = (value ?? "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter((origin) => /^https?:\/\/[^/\s]+$/.test(origin));
  if (dev) list.push("http://localhost:5173", "http://127.0.0.1:5173");
  list.push(self);
  return [...new Set(list)];
}

function defaultEnv(): SeasonalRuntimeEnv {
  let storage: Storage | null = null;
  try {
    storage = window.localStorage;
  } catch {
    storage = null;
  }
  return {
    url: import.meta.env.VITE_SEASONAL_THEME_URL,
    previewOrigins: previewOriginsFrom(import.meta.env.VITE_SEASONAL_PREVIEW_ORIGINS, import.meta.env.DEV, window.location.origin),
    win: window,
    storage,
    fetcher: (input, init) => fetch(input, init),
    now: () => Date.now(),
    saveData: Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData),
    ramp: (hex) => import("@/lib/brandRamp").then((module) => module.generateBrandRamp(hex)),
  };
}

const validRamp = (ramp: unknown): ramp is string[] => Array.isArray(ramp) && ramp.length === 16 && ramp.every((hex) => typeof hex === "string" && HEX.test(hex));

/**
 * The page shell takes the theme's surface (light) or a little of its accent (dark). The bootstrap in index.html writes
 * the same rule before first paint: keep the two in step.
 */
export function seasonalShellCss(palette: Pick<SeasonalEntry["palette"], "surface" | "accent"> | undefined) {
  if (!palette || !HEX.test(palette.surface) || !HEX.test(palette.accent)) return "";
  const { surface, accent } = palette;
  return `html[data-brand="sakura"][data-seasonal-theme]{--shell-light:color-mix(in oklab,${surface} 60%,#fff);--shell-nav-light:color-mix(in oklab,${surface} 90%,#fff);--shell-dark:color-mix(in oklab,${accent} 12%,#1c191b);--shell-nav-dark:color-mix(in oklab,${accent} 9%,#141213)}`;
}

/** Writes the theme to <html>. Ramp and shell tint only apply with the Sakura brand, so a reader's own brand choice wins. */
export function applySeasonalRoot(doc: Document, entry: SeasonalEntry | null, ramp: string[] | null, reduce: boolean) {
  const root = doc.documentElement;
  if (entry) root.setAttribute("data-seasonal-theme", entry.pack);
  else root.removeAttribute("data-seasonal-theme");
  root.toggleAttribute("data-seasonal-reduce", Boolean(entry) && reduce);
  const brand = entry?.brand && validRamp(ramp) ? ramp : null;
  const css =
    (entry ? seasonalShellCss(entry.palette) : "") +
    (brand ? `html[data-brand="sakura"][data-seasonal-brand]{${brand.map((hex, index) => `--brand-${(index + 1) * 10}:${hex}`).join(";")}}` : "");
  let style = doc.getElementById(SEASONAL_STYLE_ID);
  if (css) {
    if (!style) {
      style = doc.createElement("style");
      style.id = SEASONAL_STYLE_ID;
      doc.head.append(style);
    }
    style.textContent = css;
  } else style?.remove();
  root.toggleAttribute("data-seasonal-brand", Boolean(brand));
}

function readCache(env: SeasonalRuntimeEnv): SeasonalCache | null {
  try {
    const value = JSON.parse(env.storage?.getItem(SEASONAL_CACHE_KEY) ?? "null") as SeasonalCache | null;
    if (!value || typeof value.fetchedAt !== "number" || env.now() - value.fetchedAt > SEASONAL_CACHE_MAX_AGE) return null;
    const ramps = value.ramps && typeof value.ramps === "object" ? Object.fromEntries(Object.entries(value.ramps).filter(([key, ramp]) => HEX.test(key) && validRamp(ramp))) : {};
    return { ...value, ramps };
  } catch {
    return null;
  }
}

function writeCache(env: SeasonalRuntimeEnv, cache: SeasonalCache | null) {
  try {
    if (cache) env.storage?.setItem(SEASONAL_CACHE_KEY, JSON.stringify(cache));
    else env.storage?.removeItem(SEASONAL_CACHE_KEY);
  } catch {
    // Storage full or blocked: the theme still applies for this visit.
  }
}

const localeOf = (doc: Document): SeasonalLocale => (doc.documentElement.lang === "vi" ? "vi" : "en");

function startPreview(env: SeasonalRuntimeEnv) {
  const { win } = env;
  const doc = win.document;
  const allowed = new Set(env.previewOrigins);
  let revision = 0;

  const onMessage = (event: MessageEvent) => {
    if (!allowed.has(event.origin) || event.source !== win.parent) return;
    const data = event.data as { type?: unknown; entry?: unknown; motion?: unknown; focus?: unknown } | null;
    if (!data || typeof data !== "object" || data.type !== PREVIEW_MESSAGE) return;
    const parsed = data.entry === null ? null : parseSeasonalEntry(data.entry, { preview: true });
    // Same rule as the live site: a theme for other languages does not show on this page.
    const entry = parsed && parsed.locales.includes(localeOf(doc)) ? parsed : null;
    const reduce = data.motion === "reduce";
    const focus: SeasonalState["focus"] = data.focus === "hero" ? "hero" : "chapter";
    const current = ++revision;
    void (entry?.brand ? env.ramp(entry.brand).catch(() => null) : Promise.resolve(null)).then((ramp) => {
      if (current !== revision) return;
      applySeasonalRoot(doc, entry, ramp, reduce);
      setSeasonal({ entry, source: entry ? "preview" : null, motion: reduce ? "reduce" : "normal", focus, revision: current });
    });
  };
  win.addEventListener("message", onMessage);

  let parentOrigin = "";
  try {
    parentOrigin = new URL(doc.referrer).origin;
  } catch {
    parentOrigin = "";
  }
  for (const origin of allowed.has(parentOrigin) ? [parentOrigin] : allowed) {
    try {
      win.parent.postMessage({ type: PREVIEW_READY }, origin);
    } catch {
      // A malformed origin in the build variable: skip it.
    }
  }
  return () => win.removeEventListener("message", onMessage);
}

/** The runtime started last, so the reader's switch can stop it. */
let running: (() => void) | null = null;

function readOff(env: SeasonalRuntimeEnv) {
  try {
    return env.storage?.getItem(SEASONAL_OFF_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * The reader's switch in the appearance menu (#533): remembered in localStorage and applied at once. Off stops the
 * runtime and clears the root; on starts it again (the cached manifest applies straight away).
 */
export function setSeasonalDecorations(on: boolean, env: SeasonalRuntimeEnv = defaultEnv()) {
  try {
    if (on) env.storage?.removeItem(SEASONAL_OFF_KEY);
    else env.storage?.setItem(SEASONAL_OFF_KEY, "1");
  } catch {
    // Private mode without storage: the choice lasts for this page only.
  }
  if (on) {
    setSeasonal({ off: false });
    startSeasonal(env);
    return;
  }
  running?.();
  running = null;
  applySeasonalRoot(env.win.document, null, null, false);
  setSeasonal({ entry: null, source: null, off: true });
}

export function startSeasonal(env: SeasonalRuntimeEnv = defaultEnv()): () => void {
  const { win } = env;
  const doc = win.document;
  const params = new URLSearchParams(win.location.search);
  const cleanups: Array<() => void> = [];
  const stop = () => {
    for (const cleanup of cleanups.splice(0)) cleanup();
  };
  running?.();
  running = stop;

  const preview = params.get("seasonal-preview") === "1" && win.parent !== win;
  const urlOff = params.get("seasonal") === "off";
  if (urlOff || (!preview && readOff(env))) {
    applySeasonalRoot(doc, null, null, false);
    setSeasonal({ entry: null, source: null, off: !urlOff });
    return stop;
  }

  const onVisibility = () => doc.documentElement.toggleAttribute("data-seasonal-paused", doc.visibilityState === "hidden");
  doc.addEventListener("visibilitychange", onVisibility);
  cleanups.push(() => doc.removeEventListener("visibilitychange", onVisibility));
  onVisibility();

  if (preview) {
    cleanups.push(startPreview(env));
    return stop;
  }

  if (!env.url) {
    applySeasonalRoot(doc, null, null, false);
    return stop;
  }

  const cached = readCache(env);
  let cache: SeasonalCache | null = cached;
  let manifest: SeasonalManifest | null = cached ? parseSeasonalManifest(cached.manifest) : null;
  let source: SeasonalState["source"] = cached ? "cache" : null;
  let generation = 0;
  let timer: number | undefined;

  const schedule = () => {
    win.clearTimeout(timer);
    const wait = nextSeasonalBoundary(manifest, env.now());
    if (wait !== null) timer = win.setTimeout(() => void resolve(), Math.min(wait + 1000, MAX_TIMEOUT));
  };

  const resolve = async () => {
    const current = ++generation;
    const entry = activeSeasonalEntry(manifest, localeOf(doc), env.now());
    let ramp: string[] | null = null;
    if (entry?.brand) {
      ramp = cache?.ramps[entry.brand] ?? null;
      if (!ramp) {
        ramp = await env.ramp(entry.brand).catch(() => null);
        if (ramp && cache) {
          cache = { ...cache, ramps: { ...cache.ramps, [entry.brand]: ramp } };
          writeCache(env, cache);
        }
      }
    }
    if (current !== generation) return;
    applySeasonalRoot(doc, entry, ramp, env.saveData);
    setSeasonal({ entry, source: entry ? source : null, motion: env.saveData ? "reduce" : "normal", focus: null });
    schedule();
  };

  const lang = new MutationObserver(() => void resolve());
  lang.observe(doc.documentElement, { attributes: true, attributeFilter: ["lang"] });
  cleanups.push(() => {
    lang.disconnect();
    win.clearTimeout(timer);
    generation += 1;
  });

  void resolve();
  env
    .fetcher(env.url, { headers: { Accept: "application/json" }, credentials: "omit" })
    .then(async (response) => {
      if (!response.ok) throw new Error(`seasonal manifest ${response.status}`);
      const raw: unknown = await response.json();
      const parsed = parseSeasonalManifest(raw);
      source = "live";
      if (!parsed) {
        manifest = null;
        cache = null;
      } else {
        manifest = parsed;
        // Keep ramps only for brand colors this manifest still uses.
        const brands = new Set(parsed.themes.map((theme) => theme.brand));
        const ramps = Object.fromEntries(Object.entries(cache?.ramps ?? {}).filter(([brand]) => brands.has(brand)));
        cache = { fetchedAt: env.now(), version: parsed.version, manifest: raw, ramps };
      }
      writeCache(env, cache);
      await resolve();
    })
    .catch(() => {
      // Offline or the API is down: keep a fresh cached theme, else stay on Sakura.
      if (!cached) {
        manifest = null;
        void resolve();
      }
    });
  return stop;
}
