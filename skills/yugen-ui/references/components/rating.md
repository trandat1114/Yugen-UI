# Rating

Rating lets people score with stars; RatingDisplay shows a read-only score.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/rating

Rating is a radio group: Tab into it, use the arrow keys to change the score, hover to preview. Supports half stars (step 0.5), three colors (brand, marigold, neutral) and four sizes. RatingDisplay adds the value and the number of ratings.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Rating, RatingDisplay } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Rating, RatingDisplay } from "@/components/ui";
```

## Do

- Always add an aria-label that names what is being rated.
- Show RatingDisplay with the count so people can judge how reliable the score is.
- Use one star color across the whole product.

## Don't

- Don't use Rating for choices that aren't a scale. Use RadioGroup.
- Don't rely on star color alone. Show the numeric value as well.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | `number` | `0` | Current score (0 = not rated). |
| `onValueChange` | `(value: number) => void` | — | Called when a score is picked. |
| `max` | `number` | `5` | Number of stars. |
| `step` | `1 \| 0.5` | `1` | Allows half stars. |
| `color` | `"neutral" \| "brand" \| "marigold"` | `"neutral"` | Star color. |
| `size` | `"small" \| "medium" \| "large" \| "extra-large"` | `"extra-large"` | Star size 12 / 16 / 20 / 28px. |
| `itemLabel` | `(value: number) => string` | — | Screen reader label for each score. |
| `RatingDisplay.count / compact` | `number / boolean` | — | Number of ratings; show a single star. |
| `RatingDisplay.size` | `RatingSize` | `"medium"` | Star and text size. |
| `RatingDisplay.showValue` | `boolean` | `true` | Shows the value next to the stars. The old name hideValue (inverted) is deprecated (removed in 1.0). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Rating

```tsx
<Rating defaultValue={3} aria-label="Product rating" />
```

### Color

neutral (default), brand, marigold.

```tsx
<div className="flex flex-col items-center gap-2">
  <Rating defaultValue={4} size="large" aria-label="Neutral" />
  <Rating defaultValue={4} size="large" color="brand" aria-label="Brand" />
  <Rating defaultValue={4} size="large" color="marigold" aria-label="Marigold" />
</div>
```

### Half stars (controlled)

step={0.5}: each star has two click targets.

```tsx
const [score, setScore] = useState(3.5);

<div className="flex flex-col items-center gap-2">
  <Rating step={0.5} value={score} onValueChange={setScore} color="marigold" aria-label="Service quality" />
  <span className="text-caption1 text-foreground-3">{score} / 5 stars</span>
</div>
```

### RatingDisplay

Read-only display with the value and count; compact shows a single star.

```tsx
<div className="flex flex-col items-start gap-2">
  <RatingDisplay value={4.5} count={1280} color="marigold" />
  <RatingDisplay value={3} count={86} size="large" />
  <RatingDisplay value={4.2} count={530} compact color="brand" />
</div>
```

### Size

small (12px), medium (16px), large (20px), extra-large (28px, default).

```tsx
<div className="flex flex-col items-center gap-2">
  <Rating size="small" defaultValue={4} aria-label="Small" />
  <Rating size="medium" defaultValue={4} aria-label="Medium" />
  <Rating size="large" defaultValue={4} aria-label="Large" />
  <Rating size="extra-large" defaultValue={4} aria-label="Extra large" />
</div>
```
