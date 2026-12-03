# Link

Link takes people to another page, resource or location, inline in a paragraph or on its own.

- Category: Actions
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/link

The default appearance uses the brand link color and subtle uses foreground-2; both underline on hover. An inline link (inside a sentence) is always underlined and inherits the font size. Supports disabled, external pages (icon + target=_blank) and asChild to wrap a router link.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Link } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Link } from "@/components/ui";
```

## Do

- The label describes the destination (“View the quarterly report”), not “Click here”.
- Use inline for links inside a sentence so they are always underlined.
- Tell people when a link opens a new tab (external).

## Don't

- Don't use Link for actions that change data. Use Button.
- Don't color plain text brand to make it look like a link.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `appearance` | `"default" \| "subtle"` | `"default"` | Brand or neutral color. |
| `inline` | `boolean` | `false` | Inside a paragraph: always underlined, inherits the font size. |
| `disabled` | `boolean` | — | Removes href, sets aria-disabled and blocks clicks. |
| `external` | `boolean` | — | Adds an external-link icon, target="_blank" and rel="noopener noreferrer". |
| `asChild` | `boolean` | — | Applies the styles to the child element (a router link). |
| `href, target, onClick…` | `AnchorHTMLAttributes` | — | Passed to the <a> element. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Link

```tsx
<Link href="#/components/link">View all documents</Link>
```

### Appearance & disabled

default (brand), subtle (neutral), disabled.

```tsx
<Link href="#/components/link">Default</Link>
<Link href="#/components/link" appearance="subtle">Subtle</Link>
<Link href="#/components/link" disabled>Disabled</Link>
```

### Inline in a paragraph

inline is always underlined so the link doesn't rely on color alone.

```tsx
<p className="max-w-100 text-body1 text-foreground-1">
  By continuing, you agree to our <Link inline href="#/components/link">Terms of Service</Link> and{" "}
  <Link inline href="#/components/link">Privacy Policy</Link>.
</p>
```

### External page & asChild

external adds an icon and opens a new tab; asChild keeps the styles when wrapping another element.

```tsx
<Link href="https://fluent2.microsoft.design" external>Fluent 2 Design System</Link>
<Link asChild>
  <a href="#/components/button">Go to Button</a>
</Link>
```
