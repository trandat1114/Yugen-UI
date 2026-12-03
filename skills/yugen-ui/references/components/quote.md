# Quote

Quote shows an attributed quotation: a testimonial, an excerpt from a document or a statement in an article.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/quote

Quote uses standard semantics: a <figure> holding a <blockquote cite> and a <figcaption> (author, <cite> source), so screen readers announce a quotation and who said it. Three appearances: default (brand bar at the start), subtle (neutral bar, for body text) and emphasis (large text with quotation marks, for testimonials). The bar uses border-s, so it switches sides in RTL.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Quote } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Quote } from "@/components/ui";
```

## Do

- Name the author or source. A quote without one is hard to trust.
- Use emphasis for testimonials on landing pages; default / subtle in articles.
- Pass the URL to cite when quoting a page on the web.

## Don't

- Don't use Quote just to indent or highlight a paragraph. Use MessageBar or Card.
- Don't place several emphasis Quotes next to each other in one view.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Quoted content; a string is wrapped in a <p>. |
| `author` | `ReactNode` | — | Speaker or author. |
| `authorTitle` | `ReactNode` | — | Job title, organization. |
| `source` | `ReactNode` | — | Source name, shown in a <cite>. |
| `cite` | `string` | — | Source URL; set on the blockquote, and it turns source into a link. |
| `avatar` | `ReactNode` | — | Author's avatar. |
| `appearance` | `"default" \| "subtle" \| "emphasis"` | `"default"` | Display style. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Font size of the quote. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Quote

```tsx
function QuoteHero() {
  return (
    <Quote author="Hana Sato" authorTitle="Design lead, Sakura Bank" className="max-w-lg">
      Since we moved to Yugen UI, our team ships new screens twice as fast and still meets contrast requirements.
    </Quote>
  );
}
```

### Appearance & source

default with a source link (cite), subtle at size small, emphasis with an avatar.

```tsx
function QuoteAppearances() {
  return (
    <div className="flex max-w-xl flex-col gap-6">
      <Quote author="Fluent 2" source="Color" cite="https://fluent2.microsoft.design/color">
        Neutral colors form the foundation; brand color highlights what matters.
      </Quote>
      <Quote appearance="subtle" size="small" source="Design.md §4.3">
        Don't cover large areas with brand color; don't use brand color for body text.
      </Quote>
      <Quote
        appearance="emphasis"
        author="Alex Chen"
        authorTitle="CTO, Sakura Studio"
        avatar={<Avatar name="Alex Chen" size={40} color="colorful" />}
      >
        A library where dark mode, RTL and screen readers all work right from the start.
      </Quote>
    </div>
  );
}
```
