# ScrollArea

ScrollArea replaces the browser's default scrollbar with a thin Fluent-style one that appears on hover.

- Category: Layout
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/scrollarea

Built on Radix Scroll Area, so native scrolling (wheel, touch, keyboard) still works. orientation picks a vertical scrollbar, a horizontal one or both.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { ScrollArea, ScrollBar } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { ScrollArea, ScrollBar } from "@/components/ui";
```

## Do

- Give the ScrollArea a fixed height or width so the scroll region is clear.
- Use it for panels and long lists inside small surfaces (Popover, Card, Drawer).

## Don't

- Don't wrap the whole page in a ScrollArea. Let the browser scroll the page.
- Don't nest scroll areas that scroll in the same direction.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"vertical" \| "horizontal" \| "both"` | `"vertical"` | Scrollbars shown. |
| `type` | `"hover" \| "scroll" \| "auto" \| "always"` | `"hover"` | When the scrollbars appear (Radix). |
| `viewportClassName` | `string` | — | Class for the inner viewport. |
| `ScrollBar.orientation` | `"vertical" \| "horizontal"` | `"vertical"` | For composing the Radix primitives yourself. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### ScrollArea

```tsx
const versions = Array.from({ length: 30 }, (_, i) => "v2." + (30 - i) + ".0");

<ScrollArea className="h-72 w-56 rounded-medium border border-stroke-2 bg-background-1">
  <div className="p-4">
    <p className="mb-2 text-body1 font-semibold">Versions</p>
    {versions.map((version) => (
      <div key={version}>
        <div className="py-2 text-body1">{version}</div>
        <Divider appearance="subtle" />
      </div>
    ))}
  </div>
</ScrollArea>
```

### Horizontal

orientation="horizontal" for strips of cards or images.

```tsx
// mountain, sunset, landscape, scenery: any image URL (generated SVGs here).
<ScrollArea orientation="horizontal" className="w-full max-w-sm rounded-medium border border-stroke-2 bg-background-1">
  <div className="flex w-max gap-3 p-3">
    {scenery.map((item) => (
      <figure key={item.title} className="m-0 shrink-0">
        <Image src={item.src} alt={item.title} fit="cover" shape="rounded" className="h-28 w-40" />
        <figcaption className="pt-1 text-caption1 text-foreground-3">{item.title}</figcaption>
      </figure>
    ))}
  </div>
</ScrollArea>
```

### Both directions

orientation="both" for a grid larger than its frame.

```tsx
<ScrollArea orientation="both" className="h-56 w-full max-w-sm rounded-medium border border-stroke-2 bg-background-1">
  <div className="grid w-max grid-cols-10 gap-2 p-3">
    {Array.from({ length: 80 }, (_, i) => (
      <div key={i} className="flex size-16 items-center justify-center rounded-medium bg-background-3 text-caption1 text-foreground-2">
        {i + 1}
      </div>
    ))}
  </div>
</ScrollArea>
```
