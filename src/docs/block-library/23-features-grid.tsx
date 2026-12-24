import {
  ArrowSync24Regular,
  ChatMultiple24Regular,
  DocumentCopy24Regular,
  History24Regular,
  LockClosed24Regular,
  PeopleTeam24Regular,
  Search24Regular,
} from "@fluentui/react-icons";

export const meta = {
  title: "Features grid",
  description: "Title, lead and six features with icons: one, two or three columns by width",
  order: 23,
  category: "marketing",
  wide: true,
};

const ICONS = {
  search: <Search24Regular />,
  comments: <ChatMultiple24Regular />,
  templates: <DocumentCopy24Regular />,
  sync: <ArrowSync24Regular />,
  history: <History24Regular />,
  security: <LockClosed24Regular />,
  spaces: <PeopleTeam24Regular />,
};

const CONTENT = {
  title: "Everything your team writes, in one place",
  lead: "Fewer tools to switch between, and nothing lost in a chat thread.",
  items: [
    { icon: "search", title: "Search that finds it", body: "Every page, comment and file, ranked by what you opened last." },
    { icon: "comments", title: "Comments in context", body: "Discuss a sentence where it is written, and resolve it when done." },
    { icon: "templates", title: "Templates", body: "Meeting notes, specs and plans that start with the right headings." },
    { icon: "sync", title: "Works offline", body: "Keep writing on a plane; changes sync when you are back online." },
    { icon: "history", title: "Full history", body: "See who changed what, and bring back any earlier version." },
    { icon: "security", title: "Private by default", body: "Spaces are invite-only, with single sign-on on every plan." },
  ],
};

export type FeaturesGridContent = typeof CONTENT;

export default function FeaturesGrid({ content = CONTENT, id, level = 2 }: { content?: FeaturesGridContent; id?: string; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  const Item = level === 2 ? "h3" : "h4";
  return (
    <section id={id} className="@container rounded-xlarge bg-background-2 px-4 py-16 @3xl:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <Heading className="font-display text-title2 font-semibold text-foreground-1 @3xl:text-title1">{content.title}</Heading>
          <p className="mt-3 text-body2 text-foreground-2">{content.lead}</p>
        </div>
        <ul className="mt-10 grid gap-x-8 gap-y-10 @xl:grid-cols-2 @4xl:grid-cols-3">
          {content.items.map((item) => (
            <li key={item.title} className="flex flex-col gap-2">
              <span className="mb-1 flex size-11 items-center justify-center rounded-xlarge bg-brand-background-2 text-brand-foreground-1">
                {ICONS[item.icon as keyof typeof ICONS]}
              </span>
              <Item className="text-subtitle2 font-semibold text-foreground-1">{item.title}</Item>
              <p className="text-body1 text-foreground-2">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
