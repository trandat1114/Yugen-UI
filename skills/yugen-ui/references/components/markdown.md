# Markdown

Markdown renders content written in Markdown (articles, release notes, CMS fields) with Prose typography, safely for untrusted content.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/markdown

Pass a Markdown string as children. Supports CommonMark and the common parts of GFM: headings, paragraphs, lists, task lists, quotes, tables, code fences (highlighted by CodeBlock), bold, italic, strikethrough, code, links and images. Not supported: HTML (shown as text), reference links `[x][id]`, footnotes and indented code. `javascript:` or `data:` links keep only their label; images accept http, https or relative URLs only, load lazily and need alt text (a development warning says when it's missing). Relative links (`/path`, `#id`) are kept; external links open in a new tab. `inline` is for one-line text: inline Markdown only, in a `<span>`. `renderLink` hands links to the app's router and `renderImage` hands images to a framework image component. Blocks are memoized: rendering again with the same content doesn't highlight code again. For text that arrives token by token (AI answers), use StreamingMarkdown.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Markdown } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Markdown } from "@/components/ui";
```

## Do

- Use Markdown for written or CMS content; use StreamingMarkdown for text that arrives token by token.
- Use inline for one-line text inside another layout (list items, table cells).
- Turn on headingIds when the page has a table of contents or links to headings.

## Don't

- Don't use Markdown to show HTML from a CMS: the HTML shows as text. Use Prose with sanitized HTML.
- Don't put Markdown inside Prose: Markdown already wraps itself in Prose.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `string` | — | Markdown content. No HTML. |
| `inline` | `boolean` | `false` | Inline Markdown only (bold, italic, strikethrough, code, links) in a <span>, without paragraphs. |
| `size` | `"medium" \| "large"` | `"medium"` | Prose text size: body1 (14px) or body2 (16px). |
| `headingOffset` | `number` | `1` | Added to heading levels: by default # renders as h2. |
| `headingIds` | `boolean \| ((text: string) => string)` | `false` | Gives headings an id from their text (accents removed, -2, -3 for duplicates); pass a function to make your own ids. |
| `breaks` | `boolean` | `false` | Single newlines become <br>. |
| `renderLink` | `(link: MarkdownLink) => ReactNode` | — | Renders every link yourself; MarkdownLink has href, title, children and external. |
| `images` | `boolean` | `true` | ![alt](src) becomes a lazily loaded image; false shows it as a link to the image. |
| `renderImage` | `(image: MarkdownImage) => ReactNode` | — | Renders images yourself; MarkdownImage has src, alt and title. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Markdown

```tsx
const NOTES = `## Getting started with the API

Every request needs an **API key** in the \`Authorization\` header. Create one under [Settings](#settings).

1. Create a read-only key.
2. Store the key in an environment variable.
3. Try \`GET /v1/orders\`.

| Plan     | Requests / min |
| -------- | -------------: |
| Free     |             60 |
| Pro      |          1,200 |
`;

<Markdown className="w-full max-w-prose">{NOTES}</Markdown>
```

### Inline

inline renders inline Markdown in a <span>, without a <p>: for list items, table cells, one-line descriptions.

```tsx
<ul className="flex flex-col gap-2 text-body1">
  <li><Markdown inline>{"Call `sonner.promise` to turn **loading** into the result."}</Markdown></li>
  <li><Markdown inline>{"HTML from a CMS? See [Prose](#prose)."}</Markdown></li>
</ul>
```

### Links through a router

renderLink gets href, title, the label and external; internal links go through the app's router (router.navigate, the router's <Link to>) instead of reloading the page. The example stands in state for the router.

```tsx
function RouterLinkDemo() {
  const [path, setPath] = useState("/");
  return (
    <div className="flex flex-col gap-2">
      <Markdown
        renderLink={({ href, title, children, external }) =>
          external ? (
            <a href={href} title={title} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ) : (
            // In an app: call your router's navigate(href).
            <a href={href} title={title} onClick={(e) => { e.preventDefault(); setPath(href); }}>
              {children}
            </a>
          )
        }
      >
        {"Read the [installation guide](/concepts/quick-start) or [Prose](/components/prose). Source code is on [GitHub](https://github.com)."}
      </Markdown>
      <p className="text-caption1 text-foreground-3">Path: {path}</p>
    </div>
  );
}
```

### Images through renderImage

renderImage gets the sanitized src, alt and title; pass width and height so the image holds its space before it loads.

```tsx
<Markdown
  className="w-full max-w-md"
  renderImage={({ src, alt }) => <img src={src === "/lake.png" ? sunset : src} alt={alt} width={640} height={400} className="h-auto w-full rounded-large" />}
>
  {"A quiet morning by the lake.\n\n![A lake at sunrise with hills behind it](/lake.png)"}
</Markdown>
```

### Untrusted content

HTML shows as text and a javascript: link keeps only its label; no need to sanitize first.

```tsx
<Markdown>{'<img src=x onerror="alert(1)"> and [click here](javascript:alert(1))'}</Markdown>
```
