# Badge

Badge is a visual indicator for a small piece of information: a status, a count or a category label.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/badge

Badge is not interactive. Pick its color for meaning (danger, success, warning…), not for looks.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Badge } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Badge } from "@/components/ui";
```

## Do

- Keep Badge content very short (1–2 words or a number).
- Place the Badge next to the object it describes.

## Don't

- Don't use Badge as a button.
- Don't use the danger or success colors only as decoration.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `appearance` | `"filled" \| "tint" \| "outline" \| "ghost"` | `"filled"` | Display style. |
| `color` | `"brand" \| "danger" \| "success" \| "warning" \| "informative" \| "subtle"` | `"brand"` | Semantic color. |
| `size` | `"small" \| "medium" \| "large" \| "extra-large"` | `"medium"` | Height 16 / 20 / 24 / 32px. |
| `shape` | `"circular" \| "rounded" \| "square"` | `"circular"` | Corner rounding. |
| `icon` | `ReactNode` | — | Icon placed before the content. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Badge

```tsx
<Badge>New</Badge>
<Badge appearance="tint" color="success">Active</Badge>
<Badge color="danger">12</Badge>
```

### Appearance

filled (default), tint, outline, ghost.

```tsx
<Badge appearance="filled">Filled</Badge>
<Badge appearance="tint">Tint</Badge>
<Badge appearance="outline">Outline</Badge>
<Badge appearance="ghost">Ghost</Badge>
```

### Semantic colors

brand, danger, success, warning, informative, subtle.

```tsx
<Badge color="brand">Brand</Badge>
<Badge color="danger">Danger</Badge>
<Badge color="success">Success</Badge>
<Badge color="warning">Warning</Badge>
<Badge color="informative">Informative</Badge>
<Badge color="subtle">Subtle</Badge>
```

### Status tints

Lower contrast than filled, which suits dense tables and lists.

```tsx
<Badge appearance="tint" color="success">Approved</Badge>
<Badge appearance="tint" color="warning">Pending</Badge>
<Badge appearance="tint" color="danger">Rejected</Badge>
<Badge appearance="tint" color="informative">Draft</Badge>
```

### Size & shape

small → extra-large; circular (default), rounded, square.

```tsx
<Badge size="small">5</Badge>
<Badge size="medium">12</Badge>
<Badge size="large" shape="rounded">99+</Badge>
<Badge size="extra-large" shape="rounded" icon={<Star20Filled />}>Featured</Badge>
```
