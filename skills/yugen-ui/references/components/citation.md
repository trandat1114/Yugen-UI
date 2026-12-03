# Citation

Citation adds numbered sources [1] inline in an answer; hover or focus for a quick preview of title, domain and snippet, click to open the card and link.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/citation

The chip is a Popover button. Hover or keyboard focus opens a preview card without moving focus; a click or Enter pins the card and moves focus to the link; Esc closes it and returns focus. The chip describes its source through aria-describedby. No favicon is loaded from other sites; the first letter of the domain is shown instead. CitationList lists the sources under the answer, numbered to match the chips.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Citation, CitationList, type CitationSource } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Citation, CitationList, type CitationSource } from "@/components/ui";
```

## Do

- Number the chips in the order the sources appear in CitationList.
- Provide a snippet so readers can check the source without leaving the page.
- Place the chip right after the clause the source supports.

## Don't

- Don't use a chip for a note that has no real source.
- Don't load favicons or preview images from other sites. Those requests expose information about the reader.
- Don't put more than 3 chips in a row. Combine them or point to CitationList.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `index` | `number` | — | Displayed number (from 1). |
| `source` | `{ title, url?, domain?, snippet?, meta? }` | — | Source details; url only accepts http / https / mailto. |
| `openDelay / closeDelay` | `number (ms)` | `250 / 200` | Delay before opening / closing on hover. |
| `CitationList.sources` | `CitationSource[]` | — | List of sources (2-column grid from sm). |
| `CitationList.title` | `ReactNode` | `"Sources"` | Heading, followed by the count. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Citation

Shared setup used by the example:

```tsx
const SOURCES: CitationSource[] = [
  {
    title: "Fluent 2 — Color",
    url: "https://fluent2.microsoft.design/color",
    snippet: "Neutral colors form the foundation; brand color is used sparingly for emphasis.",
  },
  {
    title: "WCAG 2.2 — Contrast (Minimum)",
    url: "https://www.w3.org/TR/WCAG22/#contrast-minimum",
    snippet: "Text has a contrast ratio of at least 4.5:1, large text at least 3:1.",
    meta: "W3C · 2023",
  },
  { title: "Design.md — Color rules", domain: "yugen-ui", snippet: "Brand color is only for CTAs, selected states, focus and links." },
];
```

```tsx
<div className="flex w-full max-w-xl flex-col gap-4">
  <p className="text-body1 text-foreground-1">
    Use the brand color only for primary actions and selected states
    <Citation index={1} source={SOURCES[0]} />
    <Citation index={3} source={SOURCES[2]} />. Text needs a contrast ratio of at least 4.5:1
    <Citation index={2} source={SOURCES[1]} />.
  </p>
  <CitationList sources={SOURCES} />
</div>
```

### From Markdown

Pass citations to StreamingMarkdown and every [n] with a matching source becomes a chip.

Shared setup used by the example:

```tsx
const SOURCES: CitationSource[] = [
  {
    title: "Fluent 2 — Color",
    url: "https://fluent2.microsoft.design/color",
    snippet: "Neutral colors form the foundation; brand color is used sparingly for emphasis.",
  },
  {
    title: "WCAG 2.2 — Contrast (Minimum)",
    url: "https://www.w3.org/TR/WCAG22/#contrast-minimum",
    snippet: "Text has a contrast ratio of at least 4.5:1, large text at least 3:1.",
    meta: "W3C · 2023",
  },
  { title: "Design.md — Color rules", domain: "yugen-ui", snippet: "Brand color is only for CTAs, selected states, focus and links." },
];

const CITED_MD = "Use the brand color only for primary actions and selected states[1][3]. Text needs a contrast ratio of at least **4.5:1**[2].";
```

```tsx
<StreamingMarkdown className="w-full max-w-xl" citations={SOURCES}>
  {CITED_MD}
</StreamingMarkdown>
```
