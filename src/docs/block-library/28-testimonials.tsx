import { Avatar, Quote } from "@/components/ui";

export const meta = {
  title: "Testimonials",
  description: "Three Quotes with an Avatar, name and role, in cards that stack on narrow screens",
  order: 28,
  category: "marketing",
  wide: true,
};

const CONTENT = {
  title: "Teams that switched and stayed",
  items: [
    {
      quote: "We stopped losing decisions in chat. Everything we agree on ends up on a page people can find.",
      name: "Emma Clarke",
      role: "Head of Product, Northwind",
    },
    {
      quote: "Onboarding a new engineer went from two weeks of questions to one afternoon of reading.",
      name: "Kenji Sato",
      role: "Engineering Manager, Contoso",
    },
    {
      quote: "Our weekly report writes itself now. I spend that hour talking to customers instead.",
      name: "Sofia Rossi",
      role: "Operations Lead, Fabrikam",
    },
  ],
};

export type TestimonialsContent = typeof CONTENT;

export default function Testimonials({ content = CONTENT, id, level = 2 }: { content?: TestimonialsContent; id?: string; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <section id={id} className="@container rounded-xlarge bg-background-2 px-4 py-16 @3xl:py-24">
      <div className="mx-auto max-w-6xl">
        <Heading className="text-center font-display text-title2 font-semibold text-foreground-1 @3xl:text-title1">{content.title}</Heading>
        <ul className="mt-10 grid gap-4 @4xl:grid-cols-3">
          {content.items.map((item) => (
            <li key={item.name} className="rounded-3xlarge border border-stroke-2 bg-background-1 p-6">
              <Quote author={item.name} authorTitle={item.role} avatar={<Avatar name={item.name} size={32} />}>
                {item.quote}
              </Quote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
