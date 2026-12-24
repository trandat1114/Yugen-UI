import { Link } from "@/components/ui";

export const meta = {
  title: "Footer with columns",
  description: "Brand and tagline, four link columns, and a bottom row with the copyright and legal links",
  order: 31,
  category: "marketing",
  wide: true,
};

const CONTENT = {
  brand: "Sakura Studio",
  tagline: "Docs, tasks and decisions in one calm place.",
  label: "Footer",
  columns: [
    { title: "Product", links: [{ label: "Features", href: "#features" }, { label: "Pricing", href: "#pricing" }, { label: "Changelog", href: "#changelog" }] },
    { title: "Resources", links: [{ label: "Documentation", href: "#docs" }, { label: "Blog", href: "#blog" }, { label: "Templates", href: "#templates" }] },
    { title: "Company", links: [{ label: "About", href: "#about" }, { label: "Careers", href: "#careers" }, { label: "Contact", href: "#contact" }] },
    { title: "Follow", links: [{ label: "GitHub", href: "#github" }, { label: "LinkedIn", href: "#linkedin" }, { label: "YouTube", href: "#youtube" }] },
  ],
  copyright: "© 2026 Sakura Studio. All rights reserved.",
  legal: [{ label: "Privacy", href: "#privacy" }, { label: "Terms", href: "#terms" }],
};

export type FooterColumnsContent = typeof CONTENT;

export default function FooterColumns({ content = CONTENT }: { content?: FooterColumnsContent }) {
  return (
    <footer className="@container border-t border-stroke-2 px-4 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 @3xl:grid-cols-[minmax(0,2fr)_minmax(0,5fr)]">
        <div>
          <p className="font-display text-subtitle2 font-semibold text-foreground-1">{content.brand}</p>
          <p className="mt-2 max-w-xs text-body1 text-foreground-2">{content.tagline}</p>
        </div>
        <nav aria-label={content.label} className="grid grid-cols-2 gap-8 @xl:grid-cols-4">
          {content.columns.map((column) => (
            <div key={column.title}>
              <p className="text-body1 font-semibold text-foreground-1">{column.title}</p>
              <ul className="mt-3 flex flex-col gap-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="rounded-small text-body1 text-foreground-2 hover:text-foreground-1 hover:underline">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t border-stroke-2 pt-6 text-caption1 text-foreground-3 @xl:flex-row @xl:justify-between">
        <p>{content.copyright}</p>
        <ul className="flex gap-4">
          {content.legal.map((link) => (
            <li key={link.href}>
              <Link href={link.href} appearance="subtle" className="text-caption1">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
