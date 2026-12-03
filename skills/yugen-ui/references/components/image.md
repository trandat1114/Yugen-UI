# Image

Image displays a picture with fit, corner radius, border and shadow options; AspectRatio keeps the frame at the right ratio.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/image

fit sets how the image fills its container (none, center, contain, cover). AspectRatio (from shadcn) uses CSS aspect-ratio to reserve the space before the image loads, so the layout doesn't jump.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Image, AspectRatio } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Image, AspectRatio } from "@/components/ui";
```

## Do

- Always write alt text that describes the content; use alt="" for purely decorative images.
- Use AspectRatio for images loaded over the network so the layout doesn't jump.
- Use fit="cover" for thumbnails and "contain" when the whole image must be visible.

## Don't

- Don't stretch an image with a width/height that doesn't match its ratio without setting fit.
- Don't use circular for images that aren't portraits or logos.
- Don't place important text over an image without a background that guarantees contrast.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `fit` | `"none" \| "center" \| "contain" \| "cover" \| "default"` | `"default"` | How the image fills its container (object-fit). |
| `shape` | `"square" \| "rounded" \| "circular"` | `"square"` | Corner radius 0 / 4px / round. |
| `bordered` | `boolean` | `false` | 1px stroke-1 border. |
| `shadow` | `boolean` | `false` | shadow-4 drop shadow. |
| `block` | `boolean` | `false` | The image takes the full width of its container. |
| `AspectRatio.ratio` | `number` | `1` | Width / height ratio, e.g. 16 / 9. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Image

```tsx
// mountain, sunset, landscape, scenery: any image URL (generated SVGs here).
<div className="flex flex-wrap items-center justify-center gap-4">
  <Image src={mountain} alt="Mountains and a lake in the morning" shape="rounded" shadow className="w-56" />
  <Image src={sunset} alt="Hills at sunset" shape="circular" fit="cover" bordered className="size-32" />
</div>
```

### Fit

How the image fills a fixed 144 × 112 frame.

```tsx
<div className="grid grid-cols-2 gap-3">
  {(["none", "center", "contain", "cover"] as const).map((fit) => (
    <div key={fit} className="flex flex-col gap-1">
      <div className="h-28 w-36 overflow-hidden rounded-medium border border-stroke-2 bg-background-4">
        <Image src={landscape} alt="" fit={fit} />
      </div>
      <span className="text-caption1 text-foreground-3">fit="{fit}"</span>
    </div>
  ))}
</div>
```

### Shape

square (default), rounded, circular.

```tsx
<div className="flex items-center gap-4">
  <Image src={sunset} alt="" fit="cover" shape="square" className="size-24" />
  <Image src={sunset} alt="" fit="cover" shape="rounded" className="size-24" />
  <Image src={sunset} alt="" fit="cover" shape="circular" className="size-24" />
</div>
```

### Border & shadow

bordered adds a stroke-1 border; shadow uses shadow-4, like Card.

```tsx
<div className="flex items-center gap-4">
  <Image src={mountain} alt="" bordered shape="rounded" className="w-36" />
  <Image src={mountain} alt="" shadow shape="rounded" className="w-36" />
</div>
```

### AspectRatio

16 / 9 and 1 / 1 frames; the content fills the frame.

```tsx
<div className="grid w-full grid-cols-2 items-center gap-3">
  <AspectRatio ratio={16 / 9} className="rounded-xlarge">
    <Image src={mountain} alt="Mountains and a lake in the morning" fit="cover" />
  </AspectRatio>
  <AspectRatio ratio={1} className="rounded-xlarge">
    <BloomArt />
  </AspectRatio>
</div>
```
