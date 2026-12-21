import { lazy, Suspense } from "react";
import { useSeasonal } from "./store";

/**
 * Slots for the seasonal art on every docs page (#518): page headers and the footer. They render nothing without an
 * active theme, so Sakura visitors and the prerendered HTML are unchanged; the art itself is one lazy chunk (SiteArt).
 */
const PageHeaderArt = lazy(() => import("./SiteArt").then((module) => ({ default: module.PageHeaderArt })));
const FooterOrnament = lazy(() => import("./SiteArt").then((module) => ({ default: module.FooterOrnament })));

/** Last child of a page header (`position: relative`). */
export function SeasonalPageArtSlot() {
  const { entry } = useSeasonal();
  if (!entry) return null;
  return (
    <Suspense fallback={null}>
      <PageHeaderArt entry={entry} />
    </Suspense>
  );
}

/** Inside the site footer (`position: relative`), on its top rule. */
export function SeasonalFooterSlot() {
  const { entry } = useSeasonal();
  if (!entry) return null;
  return (
    <Suspense fallback={null}>
      <FooterOrnament entry={entry} />
    </Suspense>
  );
}
