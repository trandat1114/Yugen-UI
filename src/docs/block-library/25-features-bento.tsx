import { Flash24Regular, Globe24Regular, PlugConnected24Regular, ShieldCheckmark24Regular } from "@fluentui/react-icons";
import { BentoGrid, BentoGridItem, Stat } from "@/components/ui";

export const meta = {
  title: "Features, bento",
  description: "BentoGrid of feature tiles of different sizes, with a Stat for the headline number",
  order: 25,
  category: "marketing",
  wide: true,
};

const CONTENT = {
  title: "Built for teams that move fast",
  lead: "The parts you notice every day, and the ones you only notice when they are missing.",
  stat: { label: "Pages opened in under 200 ms", value: "98%", caption: "Median across all workspaces, last 30 days" },
  items: [
    { title: "Instant everywhere", body: "Pages load from the nearest region and stay usable offline." },
    { title: "Connects to your stack", body: "Two-way sync with your issue tracker, calendar and chat." },
    { title: "Security reviews pass", body: "SSO, audit log and data residency on the Business plan." },
    { title: "In 30 languages", body: "The app, the help center and support, in the language your team speaks." },
  ],
};

export type FeaturesBentoContent = typeof CONTENT;

const ICONS = [<Flash24Regular key="a" />, <PlugConnected24Regular key="b" />, <ShieldCheckmark24Regular key="c" />, <Globe24Regular key="d" />];

export default function FeaturesBento({ content = CONTENT, id, level = 2 }: { content?: FeaturesBentoContent; id?: string; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  const titleAs = level === 2 ? "h3" : "h4";
  const [first, second, third, fourth] = content.items;
  return (
    <section id={id} className="@container px-4 py-16 @3xl:py-24">
      <div className="mx-auto max-w-6xl">
        <Heading className="font-display text-title2 font-semibold text-foreground-1 @3xl:text-title1">{content.title}</Heading>
        <p className="mt-3 max-w-2xl text-body2 text-foreground-2">{content.lead}</p>
        <BentoGrid columns={{ base: 1, md: 2, lg: 3 }} breakpoints="container" className="mt-10">
          <BentoGridItem colSpan={{ base: 1, lg: 2 }} icon={ICONS[0]} title={first.title} description={first.body} titleAs={titleAs} />
          <BentoGridItem rowSpan={{ base: 1, lg: 2 }} className="justify-center bg-brand-background-2">
            <Stat label={content.stat.label} value={content.stat.value} size="extra-large" />
            <p className="mt-2 text-caption1 text-foreground-2">{content.stat.caption}</p>
          </BentoGridItem>
          <BentoGridItem icon={ICONS[1]} title={second.title} description={second.body} titleAs={titleAs} />
          <BentoGridItem icon={ICONS[2]} title={third.title} description={third.body} titleAs={titleAs} />
          <BentoGridItem colSpan={{ base: 1, md: 2, lg: 3 }} icon={ICONS[3]} title={fourth.title} description={fourth.body} titleAs={titleAs} />
        </BentoGrid>
      </div>
    </section>
  );
}
