# AspectRatio

AspectRatio keeps a frame at a fixed width-to-height ratio at any width, for video, images, banners or stories.

- Category: Layout
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/aspectratio

Uses the CSS aspect-ratio property, so the space is reserved from the start and the layout doesn't jump when an image or video finishes loading. The frame takes 100% of the container's width (override it with a className such as w-24), rounds its corners and clips overflowing content. The child fills the frame (Image fit="cover", BloomArt, size-full).

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { AspectRatio } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { AspectRatio } from "@/components/ui";
```

## Do

- Wrap images and videos loaded from the network in AspectRatio to reserve their space and avoid layout shift (CLS).
- Use the standard ratio for the content: 16:9 video, 4:3 photo, 1:1 avatar, 21:9 banner, 9:16 story.
- Make the child fill the frame: Image fit="cover" or the size-full class.

## Don't

- Don't set both a fixed height and a ratio. The height wins and the frame gets distorted.
- Don't put important text directly on an image or gradient without a background that guarantees contrast.
- Don't use 9:16 for content people read on desktop. It is too narrow.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ratio` | `number` | `1` | Width / height ratio, e.g. 16 / 9, 4 / 3, 21 / 9, 9 / 16. |
| `className` | `string` | — | Radius, background, width (w-full by default); the frame is always relative and overflow-hidden. |
| `style` | `CSSProperties` | — | Merged after aspect-ratio, so it can override it. |
| `...props` | `HTMLAttributes<HTMLDivElement>` | — | Passed to the outer div. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### AspectRatio

```tsx
<AspectRatio ratio={16 / 9} className="max-w-xl rounded-xlarge bg-gradient-dusk">
  <div className="flex size-full items-center justify-center">
    <Button appearance="secondary" shape="circular" size="large" icon={<Play24Filled />} aria-label="Play video" />
  </div>
  <span className="absolute inset-e-3 bottom-3 rounded-small bg-background-inverted px-1 text-caption1 text-foreground-inverted">
    4:32
  </span>
</AspectRatio>
```

### 4:3 illustration

The classic photo ratio; suits article cards and product thumbnails.

```tsx
<figure className="flex w-full max-w-xs flex-col gap-1">
  <AspectRatio ratio={4 / 3} className="rounded-xlarge">
    <BloomArt />
  </AspectRatio>
  <figcaption className="text-caption1 text-foreground-3">Brand bloom — 4:3</figcaption>
</figure>
```

### 1:1 avatar grid

Squares that scale with the grid columns; rounded-circular for avatars, rounded-xlarge for product images.

```tsx
const team = [
  { name: "Alex Chen", initials: "AC", tone: "bg-cranberry-bg text-cranberry-fg" },
  { name: "Maria Garcia", initials: "MG", tone: "bg-marigold-bg text-marigold-fg" },
  // …
];

<ul className="grid w-full max-w-xs grid-cols-4 gap-2">
  {team.map((person) => (
    <li key={person.name}>
      <AspectRatio ratio={1} className={`rounded-circular ${person.tone}`}>
        <span role="img" aria-label={person.name} className="flex size-full items-center justify-center text-subtitle2 font-semibold">
          {person.initials}
        </span>
      </AspectRatio>
    </li>
  ))}
</ul>
```

### 21:9 banner

A wide hero strip. The text sits on a neutral card for enough contrast instead of directly on the gradient.

```tsx
<AspectRatio ratio={21 / 9} className="rounded-xlarge bg-gradient-sakura">
  <div className="flex size-full items-end p-3">
    <div className="rounded-medium bg-background-1 px-3 py-2 shadow-4">
      <p className="text-subtitle2 font-semibold">Blossom season 2026</p>
      <p className="text-caption1 text-foreground-3">Bloom forecast by region</p>
    </div>
  </div>
</AspectRatio>
```

### 9:16 story

A full-screen portrait frame for phones; set a fixed width (w-24) and let the height follow.

```tsx
const stories = [
  { title: "Ueno", tone: "bg-gradient-sakura" },
  { title: "Kyoto", tone: "bg-gradient-sunset" },
  { title: "Hokkaido", tone: "bg-gradient-dusk" },
];

<div className="flex gap-2">
  {stories.map((story) => (
    <AspectRatio key={story.title} ratio={9 / 16} className={`w-24 rounded-2xlarge ${story.tone}`}>
      <div className="flex size-full flex-col justify-between p-2">
        <Star20Filled className="text-foreground-on-brand" />
        <span className="self-start rounded-small bg-background-1 px-1 text-caption1 font-semibold">{story.title}</span>
      </div>
    </AspectRatio>
  ))}
</div>
```
