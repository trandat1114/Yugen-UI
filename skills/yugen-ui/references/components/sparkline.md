# Sparkline & StatTile

Sometimes the answer isn't a chart: StatTile leads with the number, plus a delta and a small trend sparkline.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/sparkline

Sparkline is an inline trend line without axes: gray as background, with the current point in an accent color. StatTile has a label, a value (sans semibold, proportional figures, not tabular), a signed delta with an icon and text (success/danger color based on goodDirection) and an optional sparkline. Use only one hero number per screen.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Sparkline, StatTile } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Sparkline, StatTile } from "@/components/ui";
```

## Do

- Use StatTile when the data is a single current number (+ a trend), instead of a single-bar chart.
- State the comparison period of the delta (“vs. last month”) and set goodDirection to match its meaning.
- Keep sparklines to ~12 points, gray as background, with only the current point in an accent color.

## Don't

- Don't use color as the only signal for the delta. Always include an icon and a signed number.
- Don't put several hero numbers on one screen.
- Don't use tabular-nums for a large standalone number.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Sparkline.data` | `(number \| null)[]` | — | null creates a gap. |
| `Sparkline.width / height` | `number \| "auto" / number` | `120 / 32` | "auto" = follows the parent element (measured with a ResizeObserver); a number measures nothing. |
| `Sparkline.variant` | `"line" \| "area"` | `"line"` | Line, or line + light fill. |
| `Sparkline.color` | `"neutral" \| 1–8` | `"neutral"` | Background gray or a categorical color slot. |
| `Sparkline.highlightLast / labels` | `boolean / string[]` | `true` | Dot on the last point; labels for the tooltip. |
| `StatTile.label / value` | `ReactNode / number \| string` | — | Numeric values abbreviate automatically from 10,000. |
| `StatTile.delta / deltaFormat / deltaLabel` | `number / format / ReactNode` | — | Signed change (percent by default). |
| `StatTile.goodDirection` | `"up" \| "down" \| "neutral"` | `"up"` | Which direction is good. |
| `StatTile.trend / trendLabels` | `(number \| null)[] / string[]` | — | Sparkline next to the value. |
| `StatTile.size` | `"medium" \| "large" \| "extra-large"` | `"medium"` | 28 / 40 / 68px. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Sparkline & StatTile

```tsx
const revenueTrend = [62,68,64,71,75,73,80,84,82,90,96,104];
const months = ["Nov","Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct"];

<StatTile
  label="Monthly revenue"
  value={1284000}
  valueFormat={{ style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2 }}
  delta={0.124}
  deltaLabel="vs last month"
  trend={revenueTrend}
  trendLabels={months}
  className="w-80"
  locale="en-US"
/>
```

### Sparkline in a sentence

Inline, as tall as the line of text; the aria-label summarizes the first, last, lowest and highest values automatically.

```tsx
const revenueTrend = [62,68,64,71,75,73,80,84,82,90,96,104];
const months = ["Nov","Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct"];

<p className="text-body1 text-foreground-2">
  Revenue <Sparkline data={revenueTrend} labels={months} width={96} height={24} /> grew steadily over 12 months.
</p>
```

### Variants

variant area; color picks a categorical color slot instead of the background gray.

```tsx
const revenueTrend = [62,68,64,71,75,73,80,84,82,90,96,104];
const churnTrend = [0.041,0.04,0.039,0.042,0.038,0.037,0.036,0.035,0.036,0.033,0.032,0.031];

<Sparkline data={revenueTrend} variant="area" />
<Sparkline data={revenueTrend} color={2} />
<Sparkline data={churnTrend} variant="area" color={4} />
```

### Down is good

goodDirection="down": a falling churn rate → success color, always with an icon and text.

```tsx
const churnTrend = [0.041,0.04,0.039,0.042,0.038,0.037,0.036,0.035,0.036,0.033,0.032,0.031];

<StatTile
  label="Churn rate"
  value={0.031}
  valueFormat={{ style: "percent", maximumFractionDigits: 1 }}
  delta={-0.008}
  deltaFormat={{ style: "percent", maximumFractionDigits: 1, signDisplay: "exceptZero" }}
  deltaLabel="vs last month"
  goodDirection="down"
  trend={churnTrend}
  className="w-72"
  locale="en-US"
/>
```

### Hero number

size="extra-large" (68px, same sans font) for the one number the screen leads with.

```tsx
<StatTile label="Active customers" value={128450} size="extra-large" delta={0.052} deltaLabel="vs last quarter" locale="en-US" />
```
