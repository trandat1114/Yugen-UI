import { useEffect, useRef, type CSSProperties } from "react";
import { useLocale } from "../i18n";
import { usePackDecor } from "./art/load";
import type { SeasonalEntry } from "./manifest";
import { SEASONAL_CONTENT } from "./packs";
import { SeasonalPicture } from "./Picture";
import "./seasonal.css";

/** Keeps hyphenated words such as "Mid-Autumn" on one line: the title must not break after "Mid-". */
const keepHyphenated = (text: string) =>
  text.split(/(\S+-\S+)/).map((part, index) => (index % 2 ? <span key={index} className="yg-season__keep">{part}</span> : part));

/**
 * The seasonal section on the home page (#518): the greeting and the pack's artwork, nothing to read past that. A text
 * line shows only when the manifest sets one. Colors come from the manifest palette (checked for contrast in the
 * dashboard); dark and high contrast fall back to the docs tokens. `focus` and `replay` only change inside the
 * dashboard preview.
 */
export default function SeasonalChapter({ entry, focus, replay }: { entry: SeasonalEntry; focus: "hero" | "chapter" | null; replay: number }) {
  const { locale } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const title = entry.copy.title[locale] || SEASONAL_CONTENT[entry.pack].title[locale];
  const body = entry.copy.body[locale];
  // Fixed decoration of the pack (not chosen by the manifest), from its own lazy chunk: art/<pack>.tsx › DECOR.
  const Divider = usePackDecor(entry.pack)?.divider;

  useEffect(() => {
    if (focus === "chapter") ref.current?.scrollIntoView({ block: "start" });
    else if (focus === "hero") window.scrollTo({ top: 0 });
  }, [focus, replay]);

  const style = {
    "--palette-surface": entry.palette.surface,
    "--palette-ink": entry.palette.ink,
    "--palette-accent": entry.palette.accent,
    "--palette-accent-alt": entry.palette.accentAlt,
  } as CSSProperties;

  return (
    <section ref={ref} className="yg-season mt-12 md:mt-16 lg:mt-20" data-pack={entry.pack} aria-labelledby="seasonal-title" style={style}>
      <div key={replay} className="yg-season__art" aria-hidden>
        <SeasonalPicture assetKey={entry.heroAsset} className="yg-season__hero" sizes="(min-width: 48rem) 60vw, 100vw" />
      </div>
      <div key={`content-${replay}`} className="yg-season__content">
        <div className="min-w-0">
          {Divider ? <Divider size={18} className="yg-season__divider" /> : <span aria-hidden className="yg-season__divider" style={{ height: 18 }} />}
          <h2 id="seasonal-title" className="yg-season__title">
            {keepHyphenated(title)}
          </h2>
          {body && <p className="yg-season__lead">{body}</p>}
        </div>
        <span aria-hidden className="yg-season__support">
          <SeasonalPicture assetKey={entry.supportingAsset} className="yg-season__object" sizes="12rem" />
        </span>
      </div>
    </section>
  );
}
