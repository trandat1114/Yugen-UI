import { useState } from "react";
import { Board24Regular, CalendarLtr24Regular, ChartMultiple24Regular } from "@fluentui/react-icons";
import { Card, ProgressBar } from "@/components/ui";
import { cn } from "@/lib/cn";

export const meta = {
  title: "Features, split",
  description: "Three features as buttons beside a picture that changes with the one you pick",
  order: 24,
  category: "marketing",
  wide: true,
};

const ICONS = { board: <Board24Regular />, calendar: <CalendarLtr24Regular />, reports: <ChartMultiple24Regular /> };

const CONTENT = {
  title: "From idea to done, without the spreadsheet",
  lead: "Pick a view to see how it works.",
  label: "Preview",
  items: [
    { icon: "board", title: "Boards", body: "Drag work from idea to done. Limits keep each column honest.", stats: [["Ideas", 0.3], ["In progress", 0.55], ["Done", 0.8]] },
    { icon: "calendar", title: "Timeline", body: "Plan the quarter by week, and move a whole project in one drag.", stats: [["Design", 0.9], ["Build", 0.45], ["Launch", 0.15]] },
    { icon: "reports", title: "Reports", body: "Weekly progress for every team, sent before the Monday meeting.", stats: [["Growth", 0.7], ["Platform", 0.6], ["Support", 0.85]] },
  ] as { icon: keyof typeof ICONS; title: string; body: string; stats: [string, number][] }[],
};

export type FeaturesSplitContent = typeof CONTENT;

export default function FeaturesSplit({ content = CONTENT, id, level = 2 }: { content?: FeaturesSplitContent; id?: string; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  const [active, setActive] = useState(0);
  const item = content.items[active];
  return (
    <section id={id} className="@container px-4 py-16 @3xl:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 @4xl:grid-cols-2">
        <div>
          <Heading className="font-display text-title2 font-semibold text-foreground-1 @3xl:text-title1">{content.title}</Heading>
          <p className="mt-3 text-body2 text-foreground-2">{content.lead}</p>
          <div className="mt-8 flex flex-col gap-2">
            {content.items.map((it, i) => (
              <button
                key={it.title}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  "flex items-start gap-3 rounded-xlarge border p-4 text-start transition-colors duration-faster",
                  i === active ? "border-brand-stroke-1 bg-brand-background-2" : "border-stroke-2 hover:bg-subtle-hover",
                )}
              >
                <span className="mt-0.5 shrink-0 text-brand-foreground-1">{ICONS[it.icon]}</span>
                <span>
                  <span className="block text-subtitle2 font-semibold text-foreground-1">{it.title}</span>
                  <span className="mt-1 block text-body1 text-foreground-2">{it.body}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
        <div role="img" aria-label={`${content.label}: ${item.title}`} className="rounded-3xlarge bg-background-3 p-4 @3xl:p-8">
          <Card size="large" className="gap-5" aria-hidden>
            <p className="flex items-center gap-2 text-subtitle2 font-semibold text-foreground-1">
              <span className="text-brand-foreground-1">{ICONS[item.icon]}</span>
              {item.title}
            </p>
            {item.stats.map(([label, value]) => (
              <div key={label} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-caption1 text-foreground-2">
                  <span>{label}</span>
                  <span className="tabular-nums">{Math.round(value * 100)}%</span>
                </div>
                <ProgressBar value={value} thickness="large" />
              </div>
            ))}
          </Card>
        </div>
      </div>
    </section>
  );
}
