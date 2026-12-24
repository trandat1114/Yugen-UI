import { Checkmark16Filled, ArrowRight20Regular } from "@fluentui/react-icons";
import { AvatarGroup, AvatarGroupItem, Button, Card, ProgressBar } from "@/components/ui";

export const meta = {
  title: "Hero, split",
  description: "Headline and checklist beside a product picture drawn with Cards; stacks on narrow screens",
  order: 20,
  category: "marketing",
  wide: true,
};

const CONTENT = {
  title: "Every project, one calm view",
  lead: "See what is on track, what is late and who is on it, without another status meeting.",
  points: ["Live progress from your tasks", "Weekly summary by email", "Works with the tools you have"],
  primary: { label: "Try it free", href: "#sign-up" },
  secondary: { label: "See pricing", href: "#pricing" },
  shot: {
    label: "Product preview",
    title: "Spring launch",
    meta: "12 tasks · due Friday",
    progress: "Progress",
    people: ["Emma Clarke", "Kenji Sato", "Lena Fischer", "Omar Haddad"],
    tasks: ["Landing page copy", "Pricing review", "Launch email"],
  },
};

export type HeroSplitContent = typeof CONTENT;

export default function HeroSplit({ content = CONTENT, id, level = 1 }: { content?: HeroSplitContent; id?: string; level?: 1 | 2 }) {
  const Heading = level === 1 ? "h1" : "h2";
  const { shot } = content;
  return (
    <section id={id} className="@container px-4 py-12 @3xl:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 @4xl:grid-cols-2">
        <div className="flex flex-col items-start">
          <Heading className="font-display text-title1 font-semibold text-balance text-foreground-1 @3xl:text-large-title">{content.title}</Heading>
          <p className="mt-4 max-w-xl text-body2 text-foreground-2 @3xl:text-subtitle1 @3xl:font-normal">{content.lead}</p>
          <ul className="mt-6 flex flex-col gap-2">
            {content.points.map((point) => (
              <li key={point} className="flex items-center gap-2 text-body1 text-foreground-1">
                <Checkmark16Filled className="shrink-0 text-brand-foreground-1" />
                {point}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild appearance="primary" size="large">
              <a href={content.primary.href}>
                {content.primary.label}
                <ArrowRight20Regular className="rtl:-scale-x-100" />
              </a>
            </Button>
            <Button asChild appearance="subtle" size="large">
              <a href={content.secondary.href}>{content.secondary.label}</a>
            </Button>
          </div>
        </div>
        {/* A picture of the product, drawn in HTML: hidden from screen readers, the text beside it says the same. */}
        <div role="img" aria-label={shot.label} className="rounded-3xlarge bg-brand-background-2 p-4 @3xl:p-8">
          <Card size="large" className="gap-4" aria-hidden>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-subtitle2 font-semibold text-foreground-1">{shot.title}</p>
                <p className="text-caption1 text-foreground-3">{shot.meta}</p>
              </div>
              <AvatarGroup layout="stack" size={24}>
                {shot.people.map((name) => (
                  <AvatarGroupItem key={name} name={name} />
                ))}
              </AvatarGroup>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-caption1 text-foreground-2">
                <span>{shot.progress}</span>
                <span className="tabular-nums">68%</span>
              </div>
              <ProgressBar value={0.68} thickness="large" />
            </div>
            <ul className="flex flex-col divide-y divide-stroke-2">
              {shot.tasks.map((task, i) => (
                <li key={task} className="flex items-center gap-2 py-2 text-body1 text-foreground-1">
                  <span
                    className={
                      i === 0
                        ? "flex size-4 items-center justify-center rounded-circular bg-brand-background text-foreground-on-brand"
                        : "size-4 rounded-circular border border-stroke-1"
                    }
                  >
                    {i === 0 && <Checkmark16Filled className="size-3" />}
                  </span>
                  <span className={i === 0 ? "text-foreground-3 line-through" : undefined}>{task}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
