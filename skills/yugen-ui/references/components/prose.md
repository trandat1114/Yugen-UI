# Prose

Prose styles long content from Markdown or a CMS: headings, paragraphs, lists, tables, code, quotes and images on the Yugen type ramp.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/prose

Wrap content in `<Prose>` (or add the theme's `yugen-prose` class). Fonts and rhythm come from the variables `--prose-font-body`, `--prose-font-heading`, `--prose-font-mono`, `--prose-size`, `--prose-leading` and `--prose-flow`; the theme has the presets `yugen-prose-docs`, `yugen-prose-article`, `yugen-prose-chat` and `yugen-prose-compact`, and the Typeset page (/typeset) builds your own. HTML elements inside are styled without classes. The selectors have zero specificity, so a class on an element always wins; add the `not-prose` class to anything that should opt out. CodeBlock, Table, Quote and Timeline already carry `not-prose`. Size large (16px) suits long articles, medium (14px) docs and notes. Prose does not sanitize HTML: content from users must be sanitized first.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Prose } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Prose } from "@/components/ui";
```

## Do

- Limit the line length (max-w-prose, about 65 characters) for long content.
- Sanitize HTML from a CMS or from users before rendering it.
- Use not-prose for interface parts in the middle of content (buttons, menus, forms).

## Don't

- Don't wrap a whole app screen in Prose; wrap only the content.
- Don't use Prose to style a short piece of text. Use Text.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"medium" \| "large"` | `"medium"` | Base text size: body1 (14px) or body2 (16px). |
| `asChild` | `boolean` | `false` | Renders into its only child (for example <article>). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Prose

```tsx
<Prose className="w-full max-w-prose">
  <h2>Getting started with the API</h2>
  <p>
    Every request needs an <strong>API key</strong> in the <code>Authorization</code> header. Create one under <a href="#">Settings › Developer</a>.
  </p>
  <ol>
    <li>Create a read-only key.</li>
    <li>Store the key in an environment variable, not in source code.</li>
    <li>Try the <code>/v1/orders</code> endpoint.</li>
  </ol>
  <blockquote>
    <p>Revoke a leaked key right away. A new key works within a few seconds.</p>
  </blockquote>
  <h3>Rate limits</h3>
  <table>
    <thead>
      <tr><th>Plan</th><th>Requests / min</th></tr>
    </thead>
    <tbody>
      <tr><td>Free</td><td>60</td></tr>
      <tr><td>Pro</td><td>1,200</td></tr>
    </tbody>
  </table>
</Prose>
```

### Article & HTML from a CMS

asChild renders into <article>; sanitized HTML can go in through dangerouslySetInnerHTML.

```tsx
const POST_HTML = [
  "<p>Autumn in Kyoto starts in late October, when the maples at <em>Tōfuku-ji</em> turn red.</p>",
  "<h2>When to go</h2>",
  "<ul><li>Early morning, before 8 a.m., to beat the crowds.</li><li>On a weekday rather than a weekend.</li></ul>",
].join("");

function ArticleDemo() {
  return (
    <Prose asChild size="large" className="w-full max-w-prose">
      <article dangerouslySetInnerHTML={{ __html: POST_HTML }} />
    </Prose>
  );
}
```

### Opting out with not-prose

An element with the not-prose class (and everything inside it) keeps its own styles.

```tsx
<Prose className="w-full max-w-prose">
  <p>The list below is a menu, not part of the article:</p>
  <ul className="not-prose flex flex-wrap gap-2">
    <li><Button size="small">Copy link</Button></li>
    <li><Button size="small">Share</Button></li>
  </ul>
</Prose>
```
