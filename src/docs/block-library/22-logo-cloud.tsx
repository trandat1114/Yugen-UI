import { cn } from "@/lib/cn";

export const meta = {
  title: "Logo cloud",
  description: "A row of customer wordmarks that wraps; swap the names for your own logo files",
  order: 22,
  category: "marketing",
  wide: true,
};

const CONTENT = {
  title: "Trusted by teams at",
  logos: ["Northwind", "Contoso", "Fabrikam", "Tailspin", "Litware", "Adatum"],
};

export type LogoCloudContent = typeof CONTENT;

const STYLES = ["font-semibold tracking-tight", "font-bold uppercase tracking-widest", "italic"];

/** Wordmarks set in type, so the block has no image files. Replace each <li> with an <img alt="…"> of the real logo. */
export default function LogoCloud({ content = CONTENT, id }: { content?: LogoCloudContent; id?: string }) {
  return (
    <section id={id} aria-label={content.title} className="@container px-4 py-10">
      <p className="text-center text-body1 text-foreground-3">{content.title}</p>
      <ul className="mx-auto mt-6 grid max-w-5xl grid-cols-2 items-center gap-x-8 gap-y-6 @md:grid-cols-3 @3xl:grid-cols-6">
        {content.logos.map((name, i) => (
          <li key={name} className={cn("text-center font-display text-subtitle1 text-foreground-3", STYLES[i % STYLES.length])}>
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}
