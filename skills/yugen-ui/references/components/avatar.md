# Avatar

Avatar represents a person or entity with a photo, initials or an icon.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/avatar

Always pass the real name. It is used for the initials, the colorful color and the screen reader label.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Avatar } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Avatar } from "@/components/ui";
```

## Do

- Use color="colorful" when several people appear side by side, so they are easier to tell apart.
- Use square for entities that aren't people.

## Don't

- Don't pass an empty or made-up name.
- Don't set the avatar background color with className.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Required. Used for the initials, the color and the aria-label. |
| `src` | `string` | — | Profile image; falls back to the initials if it fails to load. |
| `image` | `{ srcSet, sizes, loading, decoding, crossOrigin, referrerPolicy, fetchPriority }` | — | Attributes for the <img>. The name stays on the role="img" wrapper. |
| `renderImage` | `(props) => ReactNode` | — | Renders the image with another component, e.g. (props) => <Image {...props} width={48} height={48} /> from Next.js. The initials still show when the image fails. |
| `onLoadingStatusChange` | `(status: "loading" \| "loaded" \| "error") => void` | — | Image load state, reported for each src. |
| `fallbackDelay` | `number` | `400` | Milliseconds to wait before showing the initials while the image loads. |
| `size` | `20 \| 24 \| 32 \| 40 \| 48 \| 64 \| 96` | `32` | Size in px. |
| `color` | `"neutral" \| "brand" \| "colorful"` | `"neutral"` | Color palette. |
| `shape` | `"circular" \| "square"` | `"circular"` | Shape. |
| `presence` | `"available" \| "busy" \| "away" \| "offline"` | — | Status dot. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Avatar

```tsx
<Avatar name="Alex Chen" size={48} color="colorful" presence="available" />
<Avatar name="Maria Garcia" size={48} color="colorful" presence="busy" />
<Avatar name="Sam Lee" size={48} color="colorful" presence="away" />
```

### Size

20, 24, 32 (default), 40, 48, 64, 96.

```tsx
<Avatar name="Priya Patel" size={24} />
<Avatar name="Priya Patel" size={32} />
<Avatar name="Priya Patel" size={40} />
<Avatar name="Priya Patel" size={48} />
<Avatar name="Priya Patel" size={64} />
```

### Color

neutral (default), brand, colorful (a stable color derived from a hash of name).

```tsx
<Avatar name="Jordan Kim" size={40} />
<Avatar name="Jordan Kim" size={40} color="brand" />
<Avatar name="Taylor Nguyen" size={40} color="colorful" />
<Avatar name="Chris Novak" size={40} color="colorful" />
<Avatar name="Hana Sato" size={40} color="colorful" />
```

### Presence

available, busy, away, offline.

```tsx
<Avatar name="Maria Garcia" size={40} color="colorful" presence="available" />
<Avatar name="Maria Garcia" size={40} color="colorful" presence="busy" />
<Avatar name="Maria Garcia" size={40} color="colorful" presence="away" />
<Avatar name="Maria Garcia" size={40} color="colorful" presence="offline" />
```

### Shape

circular for people; square for groups, apps and bots.

```tsx
<Avatar name="Design Team" size={48} shape="square" color="brand" />
<Avatar name="Support Bot" size={48} shape="square" color="colorful" />
```

### Image

src for a photo; an image that fails to load falls back to the initials; square for logos. image passes srcSet, sizes, loading… to the <img>, and renderImage uses a framework image component such as Next.js <Image>.

```tsx
<Avatar name="Alex Chen" src={portraits[0]} size={48} />
<Avatar name="Maria Garcia" src={brokenPhoto} size={48} color="colorful" />
<Avatar name="Design Team" src={logo} size={48} shape="square" image={{ loading: "lazy" }} />
```
