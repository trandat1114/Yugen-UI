# Article

Article, ArticleHeader, ArticleMeta, ArticleBody and ArticleToc lay out a long Markdown post: title, author and dates, reading width and a table of contents.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/article

Each part is its own component, to compose into your page. Article is an <article>; pass toc to put the table of contents on the right, sticky from the lg breakpoint (before the content on narrow screens). ArticleHeader is a <header> with an h1 title (titleAs changes the level), an excerpt, an eyebrow line and a cover in a 16:9 frame that holds its space. ArticleMeta shows the author, the published and updated dates in <time> elements, the reading time and the tags. ArticleBody limits the reading width; wide tables and code scroll inside their own box. ArticleToc takes the headings from markdownHeadings(), with the same ids <Markdown headingIds> renders (duplicates become -2, -3), so its links work before JavaScript loads; one IntersectionObserver marks the section being read with aria-current. readingTime() estimates minutes, and articleJsonLd() builds schema.org data for your app's script tag.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Article, ArticleHeader, ArticleMeta, ArticleBody, ArticleToc, Markdown, markdownHeadings } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Article, ArticleHeader, ArticleMeta, ArticleBody, ArticleToc, Markdown, markdownHeadings } from "@/components/ui";
```

## Do

- Use the same Markdown string for markdownHeadings() and <Markdown headingIds> so the ids match.
- Set ArticleToc's offset to the height of the page's sticky header.
- Let the app render the JSON-LD (articleJsonLd) and meta tags in <head>.

## Don't

- Don't skip heading levels (h2 then h4) just for the text size.
- Don't put wide tables or code outside ArticleBody: the page would scroll sideways on phones.
- Don't use the cover image instead of the title; the title is always text.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Article.toc` | `ReactNode` | — | Table of contents beside the content (sticky from lg). |
| `ArticleHeader.title / titleAs` | `ReactNode / "h1" \| "h2" \| "h3"` | `— / "h1"` | Title and its heading level. |
| `ArticleHeader.excerpt / eyebrow / meta / cover` | `ReactNode` | — | Excerpt, eyebrow line, ArticleMeta, 16:9 cover. |
| `ArticleMeta.author` | `{ name, avatar?, href? }` | — | Author; href becomes a rel="author" link. |
| `ArticleMeta.published / updated` | `Date \| number \| string` | — | Published / updated date (the update is hidden on the same day). |
| `ArticleMeta.readingTime / tags / renderTag / locale` | `number / string[] / (tag) => ReactNode / string` | — | Minutes to read, tags, how a tag renders, locale for dates. |
| `ArticleBody.width` | `"reading" \| "wide" \| "full"` | `"reading"` | About 70 characters, 90 characters, or the container. |
| `ArticleToc.items` | `{ id, text, level }[]` | — | Headings, usually from markdownHeadings(). |
| `ArticleToc.maxLevel / title / trackActive / offset` | `number / ReactNode / boolean / number` | `3 / — / true / 0` | Deepest level, title, tracking the section being read, sticky header height (px). |
| `markdownHeadings(markdown, options)` | `MarkdownHeading[]` | — | Headings with the ids Markdown renders; options: headingOffset, slug. |
| `readingTime(text, wpm) / articleJsonLd(input)` | `number / object` | — | Minutes to read (220 words per minute by default, code ignored) and schema.org Article data. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Article

````tsx
const POST = [
  "## Why rhythm beats borders",
  "",
  "Most screens use borders to separate things that spacing could separate on its own. Start with a **4 px grid** and let headings carry the structure.",
  "",
  "## Spacing scale",
  "",
  "| Token | Value | Use |",
  "| --- | ---: | --- |",
  "| spacing-2 | 8 px | inside controls |",
  "| spacing-4 | 16 px | between fields |",
  "| spacing-8 | 32 px | between sections |",
  "",
  "## A very long heading that has to wrap on small screens without overflowing the page",
  "",
  "Long headings wrap instead of pushing the layout sideways.",
  "",
  "## Applying it in code",
  "",
  "```tsx",
  "<Stack gap=\"4\">",
  "  <Field label=\"Name\" />",
  "  <Field label=\"Email\" />",
  "</Stack>",
  "```",
  "",
  "## Spacing scale",
  "",
  "A second section with the same title gets its own id in the table of contents.",
].join("\n");

const HEADINGS = markdownHeadings(POST);

function ArticleDemo() {
  return (
    <Article toc={<ArticleToc items={HEADINGS} offset={64} />} className="w-full">
      <ArticleHeader
        eyebrow="Design notes"
        title="Calm interfaces with spacing, not borders"
        excerpt="How a spacing scale and clear headings replace most dividers."
        meta={
          <ArticleMeta
            author={{ name: "Linh Tran", avatar: <Avatar name="Linh Tran" size={24} /> }}
            published="2026-11-02"
            updated="2026-11-20"
            readingTime={readingTime(POST)}
            tags={["design", "spacing"]}
          />
        }
      />
      <ArticleBody className="mt-6">
        <Markdown headingIds size="large">{POST}</Markdown>
      </ArticleBody>
    </Article>
  );
}
````

### Without a table of contents

Leave toc out for short posts; ArticleToc renders nothing when there are no headings.

```tsx
<Article className="w-full max-w-xl">
  <ArticleHeader title="Release 2.4" titleAs="h2" meta={<ArticleMeta published="2026-11-18" readingTime={2} />} />
  <ArticleBody className="mt-4">
    <Markdown>{"Faster search and a new export button."}</Markdown>
  </ArticleBody>
</Article>
```
