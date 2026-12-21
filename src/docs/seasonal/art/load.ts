import { useEffect, useState } from "react";
import type { SeasonalPack } from "../manifest";
import type { PackDecor } from "./svg";

/**
 * One lazy chunk per pack's SVG art (#518, #520): a Winter visitor never downloads the Tết, Halloween or Mid-Autumn
 * drawings. SeasonalSlots starts the load as soon as a theme is set, in parallel with the section chunk.
 */
const LOADERS: Record<SeasonalPack, () => Promise<{ DECOR: PackDecor }>> = {
  winter: () => import("./winter"),
  tet: () => import("./tet"),
  halloween: () => import("./halloween"),
  "mid-autumn": () => import("./mid-autumn"),
};

const pending = new Map<SeasonalPack, Promise<PackDecor>>();
const loaded = new Map<SeasonalPack, PackDecor>();

export function loadPackDecor(pack: SeasonalPack) {
  let promise = pending.get(pack);
  if (!promise) {
    promise = LOADERS[pack]().then((module) => {
      loaded.set(pack, module.DECOR);
      return module.DECOR;
    });
    // A failed chunk (offline) may be retried on the next theme change; the section simply shows no decoration.
    promise.catch(() => pending.delete(pack));
    pending.set(pack, promise);
  }
  return promise;
}

/** The pack's art once its chunk has loaded; null until then (the decoration is optional). */
export function usePackDecor(pack: SeasonalPack) {
  const [state, setState] = useState(() => ({ pack, decor: loaded.get(pack) ?? null }));
  useEffect(() => {
    let alive = true;
    loadPackDecor(pack).then(
      (decor) => alive && setState({ pack, decor }),
      () => {},
    );
    return () => {
      alive = false;
    };
  }, [pack]);
  return state.pack === pack ? state.decor : (loaded.get(pack) ?? null);
}
