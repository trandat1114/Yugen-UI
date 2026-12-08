# Skeleton

Skeleton is a placeholder sketch of upcoming content that makes loading feel shorter.

- Category: Feedback
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/skeleton

Skeleton wraps SkeletonItems and sets aria-busy. Arrange SkeletonItems (rectangle / circle / square, 8 → 128px tall) to match the layout of the real content. The wave or pulse animation turns off when people enable reduced motion.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Skeleton, SkeletonItem } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Skeleton, SkeletonItem } from "@/components/ui";
```

## Do

- Match the real layout closely (a round avatar, a title line shorter than the body lines).
- Set an aria-label on the Skeleton that describes what is loading.

## Don't

- Don't use Skeleton for user actions (save, send). Use Spinner.
- Don't leave the Skeleton up forever when loading fails. Replace it with an error message.
- Don't mix wave and pulse in the same area.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Skeleton.animation` | `"wave" \| "pulse"` | `"wave"` | Animation for every child SkeletonItem. |
| `Skeleton.appearance` | `"opaque" \| "translucent"` | `"opaque"` | Solid or semi-transparent background. |
| `SkeletonItem.shape` | `"rectangle" \| "circle" \| "square"` | `"rectangle"` | Block shape. |
| `SkeletonItem.size` | `8 \| 12 \| 16 \| 20 \| 24 \| 28 \| 32 \| 36 \| 40 \| 48 \| 56 \| 64 \| 72 \| 96 \| 120 \| 128` | `16` | Height (rectangle) or side length (circle / square), in px. |
| `SkeletonItem.animation / appearance` | `—` | — | Overrides the value set on the parent Skeleton. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Skeleton

```tsx
<Skeleton className="w-80" aria-label="Loading post">
  <div className="flex items-center gap-3">
    <SkeletonItem shape="circle" size={40} />
    <div className="flex flex-1 flex-col gap-2">
      <SkeletonItem size={12} className="w-1/2" />
      <SkeletonItem size={12} className="w-1/3" />
    </div>
  </div>
  <SkeletonItem size={96} />
  <SkeletonItem size={12} />
  <SkeletonItem size={12} className="w-4/5" />
</Skeleton>
```

### Pulse

Fades the opacity in and out instead of a moving highlight.

```tsx
<Skeleton animation="pulse" className="w-72">
  <SkeletonItem size={16} className="w-2/3" />
  <SkeletonItem size={12} />
  <SkeletonItem size={12} className="w-5/6" />
</Skeleton>
```

### Shape

circle, square, rectangle.

```tsx
<Skeleton className="flex-row items-center gap-4">
  <SkeletonItem shape="circle" size={48} />
  <SkeletonItem shape="square" size={48} />
  <SkeletonItem shape="rectangle" size={48} className="w-32" />
</Skeleton>
```

### Translucent

Semi-transparent, for surfaces that have a background color.

```tsx
<div className="rounded-xlarge bg-background-4 p-4">
  <Skeleton appearance="translucent" className="w-64">
    <SkeletonItem shape="square" size={64} />
    <SkeletonItem size={12} />
    <SkeletonItem size={12} className="w-3/4" />
  </Skeleton>
</div>
```
