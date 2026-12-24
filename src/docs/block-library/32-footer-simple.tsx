export const meta = {
  title: "Footer, simple",
  description: "One row with the brand, a few links and the copyright; wraps on narrow screens",
  order: 32,
  category: "marketing",
  wide: true,
};

const CONTENT = {
  brand: "Sakura Studio",
  label: "Footer",
  links: [
    { label: "Pricing", href: "#pricing" },
    { label: "Docs", href: "#docs" },
    { label: "Privacy", href: "#privacy" },
    { label: "Contact", href: "#contact" },
  ],
  copyright: "© 2026 Sakura Studio. All rights reserved.",
};

export type FooterSimpleContent = typeof CONTENT;

export default function FooterSimple({ content = CONTENT }: { content?: FooterSimpleContent }) {
  return (
    <footer className="@container border-t border-stroke-2 px-4 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 @2xl:flex-row @2xl:items-center @2xl:justify-between">
        <p className="font-display text-subtitle2 font-semibold text-foreground-1">{content.brand}</p>
        <nav aria-label={content.label}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {content.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="rounded-small text-body1 text-foreground-2 hover:text-foreground-1 hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-caption1 text-foreground-3">{content.copyright}</p>
      </div>
    </footer>
  );
}
