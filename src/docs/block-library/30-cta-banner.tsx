import { ArrowRight20Regular } from "@fluentui/react-icons";
import { Button } from "@/components/ui";

export const meta = {
  title: "Call to action",
  description: "A brand banner with a headline and two buttons, side by side when there is room",
  order: 30,
  category: "marketing",
  wide: true,
};

const CONTENT = {
  title: "Ready when your team is",
  lead: "Set up a workspace in two minutes. Bring your docs along, or start from a template.",
  primary: { label: "Start for free", href: "#sign-up" },
  secondary: { label: "Talk to sales", href: "#contact" },
};

export type CtaBannerContent = typeof CONTENT;

export default function CtaBanner({ content = CONTENT, id, level = 2 }: { content?: CtaBannerContent; id?: string; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <section id={id} className="@container px-4 py-10">
      <div
        className="mx-auto flex max-w-6xl flex-col gap-6 rounded-3xlarge bg-brand-background px-6 py-10 text-foreground-on-brand @3xl:flex-row @3xl:items-center @3xl:justify-between @3xl:px-12"
      >
        <div className="max-w-xl">
          <Heading className="font-display text-title2 font-semibold">{content.title}</Heading>
          <p className="mt-2 text-body2">{content.lead}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button asChild size="large">
            <a href={content.primary.href}>
              {content.primary.label}
              <ArrowRight20Regular className="rtl:-scale-x-100" />
            </a>
          </Button>
          <Button asChild appearance="transparent" size="large" className="text-foreground-on-brand hover:text-foreground-on-brand">
            <a href={content.secondary.href}>{content.secondary.label}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
