import { lazy, Suspense, useEffect } from "react";
import { loadPackDecor } from "./art/load";
import { useSeasonal } from "./store";

/**
 * Home page slots for the seasonal theme (#518). Render nothing without an active theme; the effect and the section
 * are separate chunks (code + CSS), and so is each pack's SVG art; Sakura visitors download none of them.
 */
const HeroEffect = lazy(() => import("./SeasonalHeroEffect"));
const Chapter = lazy(() => import("./SeasonalChapter"));

/** Goes inside the hero, next to the Sakura petals it replaces; absolute, behind the content. */
export function SeasonalHeroSlot() {
  const { entry, motion, revision } = useSeasonal();
  if (!entry) return null;
  return (
    <Suspense fallback={null}>
      <HeroEffect entry={entry} reduce={motion === "reduce"} replay={revision} />
    </Suspense>
  );
}

/** A section after the hero: greeting, artwork and links into the docs. */
export function SeasonalChapterSlot() {
  const { entry, focus, revision } = useSeasonal();
  const pack = entry?.pack;
  // Start the pack's art chunk alongside the section chunk instead of after it.
  useEffect(() => {
    if (pack) loadPackDecor(pack).catch(() => {});
  }, [pack]);
  if (!entry) return null;
  return (
    <Suspense fallback={null}>
      <Chapter entry={entry} focus={focus} replay={revision} />
    </Suspense>
  );
}
