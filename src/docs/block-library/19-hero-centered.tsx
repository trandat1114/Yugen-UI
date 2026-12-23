import { ArrowRight20Regular } from "@fluentui/react-icons";
import { Badge, Button } from "@/components/ui";

export const meta = {
  title: "Hero, centered",
  description: "Badge, headline, lead and two calls to action over a soft brand gradient",
  order: 19,
  category: "marketing",
  wide: true,
};

const CONTENT = {
  badge: "New: shared dashboards",
  title: "Plan, write and ship together",
  lead: "Sakura Studio keeps your team's docs, tasks and decisions in one place, so nobody has to ask where things are.",
  primary: { label: "Start for free", href: "#sign-up" },
  secondary: { label: "Book a demo", href: "#demo" },
  note: "Free for up to 5 people. No credit card needed.",
};

export type HeroCenteredContent = typeof CONTENT;

export default function HeroCentered({ content = CONTENT, id, level = 1 }: { content?: HeroCenteredContent; id?: string; level?: 1 | 2 }) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <section id={id} className="@container rounded-xlarge bg-linear-to-b from-brand-background-2 to-background-1 px-4 py-16 @3xl:py-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Badge appearance="tint" color="brand" shape="circular" className="px-2.5">
          {content.badge}
        </Badge>
        <Heading className="mt-4 font-display text-title1 font-semibold text-balance text-foreground-1 @3xl:text-large-title">
          {content.title}
        </Heading>
        <p className="mt-4 max-w-xl text-body2 text-pretty text-foreground-2 @3xl:text-subtitle1 @3xl:font-normal">{content.lead}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild appearance="primary" size="large">
            <a href={content.primary.href}>
              {content.primary.label}
              <ArrowRight20Regular className="rtl:-scale-x-100" />
            </a>
          </Button>
          <Button asChild size="large">
            <a href={content.secondary.href}>{content.secondary.label}</a>
          </Button>
        </div>
        <p className="mt-4 text-caption1 text-foreground-3">{content.note}</p>
      </div>
    </section>
  );
}
