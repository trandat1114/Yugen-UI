import { Accordion, AccordionHeader, AccordionItem, AccordionPanel, Link } from "@/components/ui";

export const meta = {
  title: "FAQ",
  description: "Questions in an Accordion, one open at a time, beside a title and a contact link",
  order: 29,
  category: "marketing",
  wide: true,
};

const CONTENT = {
  title: "Questions, answered",
  lead: "Can't find what you are looking for?",
  contact: "Write to us",
  email: "hello@example.com",
  items: [
    { question: "Is there a free plan?", answer: "Yes. Starter is free for up to 5 people, with no time limit and no credit card." },
    { question: "Can I import from other tools?", answer: "Import Markdown, Word and HTML files, or connect your old wiki and we copy the pages for you." },
    { question: "Where is my data stored?", answer: "In the region you pick when you create the workspace: the US, the EU or Japan." },
    { question: "How does billing work for guests?", answer: "Guests are free. You pay for members only, per month or per year." },
  ],
};

export type FaqContent = typeof CONTENT;

export default function Faq({ content = CONTENT, id, level = 2 }: { content?: FaqContent; id?: string; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <section id={id} className="@container px-4 py-16 @3xl:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] @4xl:gap-16">
        <div>
          <Heading className="font-display text-title2 font-semibold text-foreground-1 @3xl:text-title1">{content.title}</Heading>
          <p className="mt-3 text-body2 text-foreground-2">
            {content.lead}{" "}
            <Link href={`mailto:${content.email}`} inline>
              {content.contact}
            </Link>
          </p>
        </div>
        <Accordion type="single" collapsible appearance="outline" expandIconPosition="end" defaultValue="0">
          {content.items.map((item, i) => (
            <AccordionItem key={item.question} value={String(i)}>
              <AccordionHeader>{item.question}</AccordionHeader>
              <AccordionPanel>{item.answer}</AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
