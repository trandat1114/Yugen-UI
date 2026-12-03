# VisuallyHidden

VisuallyHidden hides content from the screen while keeping it available to screen readers.

- Category: Utilities
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/visuallyhidden

Applies the sr-only class. Use asChild to merge it into an existing element and focusable to show it again when it receives focus (skip link). The visuallyHiddenClass constant can be used directly in className.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { VisuallyHidden } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { VisuallyHidden } from "@/components/ui";
```

## Do

- Use it for icon-only button labels, table captions and link context.
- Set focusable on skip links.

## Don't

- Don't hide interactive content (except focusable skip links).
- Don't add it to an element that already has a visible label: screen readers would read it twice.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Merges the sr-only class into the child element instead of rendering a <span>. |
| `focusable` | `boolean` | `false` | Shows the content again when the element (or a child) receives focus. |
| `visuallyHiddenClass` | `"sr-only"` | — | Class constant for direct use. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### VisuallyHidden

```tsx
<Button iconOnly icon={<Heart20Regular />}>
  <VisuallyHidden>Add to favorites</VisuallyHidden>
</Button>
```

### Skip link (focusable)

Press Tab into the example frame: the hidden button appears when it receives focus.

```tsx
<div className="flex flex-col items-start gap-2">
  <VisuallyHidden asChild focusable>
    <Button appearance="primary">Skip to main content</Button>
  </VisuallyHidden>
  <span className="text-body1 text-foreground-2">Press Tab to reveal the hidden button.</span>
</div>
```

### Extra context for a link

Sighted users see “Read more”; screen readers hear “Read more about version 2.0”.

```tsx
<p className="text-body1 text-foreground-2">
  Version 2.0 is out.{" "}
  <Link href="#/components/visuallyhidden">
    Read more<VisuallyHidden> about version 2.0</VisuallyHidden>
  </Link>
</p>
```
