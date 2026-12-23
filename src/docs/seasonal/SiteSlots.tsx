import { lazy, Suspense, type ReactNode } from "react";
import { useSeasonal } from "./store";

/**
 * Slots for the seasonal art across the docs (#518): page headers, the footer, the home hero, the support page, the 404
 * page and the page effects (favicon, cursors, click effect). They render nothing without an active theme, so Sakura visitors and the prerendered HTML are unchanged;
 * the art itself is one lazy chunk (SiteArt).
 */
const art = () => import("./SiteArt");
const PageHeaderArt = lazy(() => art().then((module) => ({ default: module.PageHeaderArt })));
const PageSceneArt = lazy(() => art().then((module) => ({ default: module.PageSceneArt })));
const FooterOrnament = lazy(() => art().then((module) => ({ default: module.FooterOrnament })));
const HeroSeasonArt = lazy(() => art().then((module) => ({ default: module.HeroSeasonArt })));
const SupportPicture = lazy(() => art().then((module) => ({ default: module.SupportPicture })));
const SupportMarks = lazy(() => art().then((module) => ({ default: module.SupportMarks })));
const SeasonalPageEffects = lazy(() => art().then((module) => ({ default: module.SeasonalPageEffects })));
const NotFoundArt = lazy(() => art().then((module) => ({ default: module.NotFoundArt })));

/** Children only while a theme is active, each behind its own Suspense so the page never waits for the art. */
function WithTheme({ children }: { children: (entry: NonNullable<ReturnType<typeof useSeasonal>["entry"]>) => ReactNode }) {
  const { entry } = useSeasonal();
  if (!entry) return null;
  return <Suspense fallback={null}>{children(entry)}</Suspense>;
}

/**
 * Last child of a page header (`position: relative`). "object": the pack's object picture at the inline-end side;
 * "scene": its scene as a band above the title (the header keeps room for it, see blocks › PageHeader).
 */
export function SeasonalPageArtSlot({ variant = "object" }: { variant?: "object" | "scene" }) {
  return <WithTheme>{(entry) => (variant === "scene" ? <PageSceneArt entry={entry} /> : <PageHeaderArt entry={entry} />)}</WithTheme>;
}

/** Inside the site footer (`position: relative`), on its top rule. */
export function SeasonalFooterSlot() {
  return <WithTheme>{(entry) => <FooterOrnament entry={entry} />}</WithTheme>;
}

/** Once per page (in the site footer): favicon badge, mouse cursors and click effect. Renders nothing itself. */
export function SeasonalEffectsSlot() {
  return <WithTheme>{(entry) => <SeasonalPageEffects entry={entry} />}</WithTheme>;
}

/** 404 page, first child of a `relative` wrapper around StatusPage. */
export function SeasonalNotFoundArtSlot() {
  return <WithTheme>{(entry) => <NotFoundArt entry={entry} />}</WithTheme>;
}

/** Inside the home hero's SVG (HeroArt › YugenKanji `seasonal`). */
export function SeasonalHeroArtSlot() {
  return <WithTheme>{(entry) => <HeroSeasonArt entry={entry} />}</WithTheme>;
}

/** Support page header, next to the coffee cup that hides while a theme is on. */
export function SeasonalSupportPictureSlot({ className }: { className: string }) {
  return <WithTheme>{(entry) => <SupportPicture entry={entry} className={className} />}</WithTheme>;
}

/** First child of the support page's GitHub Sponsors panel (`position: relative`). */
export function SeasonalSupportMarksSlot() {
  return <WithTheme>{(entry) => <SupportMarks entry={entry} />}</WithTheme>;
}
