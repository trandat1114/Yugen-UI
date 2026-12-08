# Breadcrumb

Breadcrumb shows where you are in a hierarchy and lets you jump back to parent levels.

- Category: Navigation
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/breadcrumb

The last item is the current page: semibold text, aria-current="page", not clickable. Three sizes: small, medium, large. Pass items + maxDisplayedItems to collapse the middle items into a “…” menu automatically.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Breadcrumb, BreadcrumbItem, BreadcrumbButton, BreadcrumbDivider } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Breadcrumb, BreadcrumbItem, BreadcrumbButton, BreadcrumbDivider } from "@/components/ui";
```

## Do

- Place the Breadcrumb at the top of the page, above the title.
- Collapse the middle items when the path is long; always keep the root and the current item.
- Make each item's label match the title of the page it leads to.

## Don't

- Don't use Breadcrumb in place of the main navigation.
- Don't make the current item clickable.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Height 24 / 32 / 40px. |
| `items` | `{ key?, label, href?, onClick?, icon? }[]` | — | Data mode: dividers are inserted automatically and the last item is the current page. |
| `maxDisplayedItems` | `number` | — | Maximum number of visible items (with items); the middle ones go into the “…” menu. The menu's code loads on demand, right after the “…” button appears. |
| `overflowIndex` | `number` | `1` | Number of leading items kept before the “…” button. |
| `BreadcrumbButton.current` | `boolean` | — | Current page: semibold, aria-current="page", not clickable. |
| `BreadcrumbButton.href / icon / asChild` | `string / ReactNode / boolean` | — | With href it renders an <a>, without it a <button>; asChild for router links. |
| `aria-label` | `string` | `"Breadcrumb"` | Label of the <nav> element. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Breadcrumb

```tsx
<Breadcrumb>
  <BreadcrumbItem>
    <BreadcrumbButton>Home</BreadcrumbButton>
  </BreadcrumbItem>
  <BreadcrumbDivider />
  <BreadcrumbItem>
    <BreadcrumbButton>Documents</BreadcrumbButton>
  </BreadcrumbItem>
  <BreadcrumbDivider />
  <BreadcrumbItem>
    <BreadcrumbButton current>Quarterly report</BreadcrumbButton>
  </BreadcrumbItem>
</Breadcrumb>
```

### Size & icon

small, large; the icon goes on the root item.

```tsx
<div className="flex flex-col items-center gap-3">
  <Breadcrumb size="small">
    <BreadcrumbItem>
      <BreadcrumbButton icon={<Home20Regular />}>Home</BreadcrumbButton>
    </BreadcrumbItem>
    <BreadcrumbDivider />
    <BreadcrumbItem>
      <BreadcrumbButton current>Settings</BreadcrumbButton>
    </BreadcrumbItem>
  </Breadcrumb>
  <Breadcrumb size="large">
    <BreadcrumbItem>
      <BreadcrumbButton icon={<Home20Regular />}>Home</BreadcrumbButton>
    </BreadcrumbItem>
    <BreadcrumbDivider />
    <BreadcrumbItem>
      <BreadcrumbButton current>Settings</BreadcrumbButton>
    </BreadcrumbItem>
  </Breadcrumb>
</div>
```

### Collapsing middle items

items + maxDisplayedItems: items beyond the limit go into a “…” menu.

```tsx
<Breadcrumb
  maxDisplayedItems={3}
  items={[
    { label: "Home", icon: <Home20Regular /> },
    { label: "Projects" },
    { label: "2026" },
    { label: "Design" },
    { label: "Fluent 2" },
    { label: "Breadcrumb" },
  ]}
/>
```
