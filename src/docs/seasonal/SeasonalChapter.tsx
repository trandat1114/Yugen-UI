import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowRight16Regular } from "@fluentui/react-icons";
import { useLocale } from "../i18n";
import { docsPath } from "../router";
import { usePackDecor } from "./art/load";
import type { SeasonalEntry } from "./manifest";
import { SEASONAL_CONTENT, seasonalAssetSources } from "./packs";
import "./seasonal.css";

/** Keeps hyphenated words such as "Mid-Autumn" on one line: the title must not break after "Mid-". */
const keepHyphenated = (text: string) =>
  text.split(/(\S+-\S+)/).map((part, index) => (index % 2 ? <span key={index} className="yg-season__keep">{part}</span> : part));

function Picture({ assetKey, className, sizes }: { assetKey: string | null; className: string; sizes: string }) {
  const source = assetKey ? seasonalAssetSources(assetKey) : null;
  if (!source) return null;
  const width = 640;
  return (
    <img
      className={className}
      src={source.src}
      srcSet={source.srcSet}
      sizes={source.srcSet ? sizes : undefined}
      width={width}
      height={Math.round(width / source.ratio)}
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}

/**
 * The seasonal section on the home page (#518): a greeting, the pack's artwork and three links into the docs. Colors
 * come from the manifest palette (checked for contrast in the dashboard); dark and high contrast fall back to the
 * docs tokens. The artwork is decorative. `focus` and `replay` only change inside the dashboard preview.
 */
export default function SeasonalChapter({ entry, focus, replay }: { entry: SeasonalEntry; focus: "hero" | "chapter" | null; replay: number }) {
  const { locale } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const content = SEASONAL_CONTENT[entry.pack];
  const title = entry.copy.title[locale] || content.title[locale];
  const body = entry.copy.body[locale] || content.body[locale];
  const label = entry.label[locale] || entry.label.en;
  // Fixed decoration of the pack (not chosen by the manifest), from its own lazy chunk: art/<pack>.tsx › DECOR.
  const decor = usePackDecor(entry.pack);
  const Divider = decor?.divider;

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
        <Picture assetKey={entry.heroAsset} className="yg-season__hero" sizes="(min-width: 48rem) 60vw, 100vw" />
      </div>
      <div key={`content-${replay}`} className="yg-season__content">
        <div className="yg-season__intro">
          <div className="min-w-0">
            <p className="yg-season__eyebrow">{label}</p>
            {Divider ? <Divider size={18} className="yg-season__divider" /> : <span aria-hidden className="yg-season__divider" style={{ height: 18 }} />}
            <h2 id="seasonal-title" className="yg-season__title">
              {keepHyphenated(title)}
            </h2>
            <p className="yg-season__lead">{body}</p>
          </div>
          <span aria-hidden className="yg-season__support">
            <Picture assetKey={entry.supportingAsset} className="yg-season__object" sizes="12rem" />
          </span>
        </div>
        <ul className="yg-season__cards">
          {content.cards.map((card, index) => {
            const Mark = decor?.marks[index % decor.marks.length];
            return (
              <li key={card.href}>
                <a href={docsPath(card.href, locale)} className="yg-season__card">
                  {Mark && <Mark size={20} className="yg-season__mark" />}
                  <span className="yg-season__card-title">{card.title[locale]}</span>
                  <span className="yg-season__card-body">{card.body[locale]}</span>
                  <ArrowRight16Regular aria-hidden className="yg-season__card-icon rtl:-scale-x-100" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
