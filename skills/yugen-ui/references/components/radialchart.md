# RadialChart

RadialChart displays gauges, tracks, partial arcs, center labels and stacked segments with lightweight SVG.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/radialchart

For one progress value or a few stacked values; its own chunk, with no chart library.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { RadialChart } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { RadialChart } from "@/components/ui";
```

## Do

- Use it for progress, completion or a total with a clear maximum.
- Show the number in the center so readers don't estimate from the arc.

## Don't

- Don't compare many close values without numbers.
- Don't make the track or the animation the only signal.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rounded` | `boolean` | `false` | Rounds both ends of each arc. |
| `layout` | `"segments" \| "rings"` | `"segments"` | One ring with segments in a row, or one labeled concentric ring per datum. |
| `data / maxValue` | `{ label, value, color? }[] / number` | — | Values and the maximum; stacked uses several segments. |
| `startAngle / endAngle` | `number / number` | `0 / 360` | Angles in degrees; 0 is 12 o'clock, clockwise. |
| `stacked / track` | `boolean` | `false / true` | Segments in a row, and the background track. |
| `size / thickness / centerValue / centerLabel` | `number / number / ReactNode / ReactNode` | — | Size, thickness and the center content. |
| `legend / valueFormat / locale` | `boolean / format / string` | `true / default / vi-VN` | Legend and number format. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### RadialChart

```tsx
const radialProgress = [
  { label: "Completed", value: 72 },
  { label: "Remaining", value: 28 },
];

<RadialChart title="Sprint progress" data={radialProgress} stacked maxValue={100} centerValue="72%" centerLabel="complete" />
```

### Partial gauge

startAngle / endAngle draw an open gauge; the track keeps the rest in view.

```tsx
<RadialChart data={[{ label: "SLA", value: 86 }]} maxValue={100} endAngle={270} centerLabel="SLA" />
```

### Rounded ends

rounded rounds both ends of each arc; suits gauges and progress.

Shared setup used by the example:

```tsx
const radialProgress = [
  { label: "Completed", value: 72 },
  { label: "Remaining", value: 28 },
];
```

```tsx
<RadialChart data={radialProgress} maxValue={100} rounded startAngle={-120} endAngle={120} />
```

### One ring per value

layout="rings" draws each datum as its own concentric ring on one scale (maxValue or the largest value), labeled at the start of each ring.

Shared setup used by the example:

```tsx
const goals = [
  { label: "Move", value: 420 },
  { label: "Exercise", value: 28 },
  { label: "Stand", value: 10 },
];
```

```tsx
<RadialChart title="Daily goals" data={goals} layout="rings" rounded maxValue={500} locale="en-US" />
```
