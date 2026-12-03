# RadarChart

RadarChart compares several series across the same axes with polygon or circular grids, dots, fills and a toggleable legend.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/radarchart

Hand-written SVG with memoized geometry and keyboard navigation axis by axis; for multi-criteria profiles that share one scale.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { RadarChart } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { RadarChart } from "@/components/ui";
```

## Do

- Keep the axes on one scale (set a shared domain), around 5–12 axes and at most 4 series.
- Use the data table or the tooltip when exact values matter.
- Use linesOnly when the series overlap a lot.

## Don't

- Don't use radar for measures on different scales, or for more than about 12 axes: use a horizontal BarChart.
- Don't treat the polygon's area as an exact measure.
- Don't rely on color to tell series apart in high contrast: patterns and dashes turn on automatically.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data / index / series` | `ChartDatum[] / string / ChartSeries[]` | — | Axis data and the series to compare. |
| `grid` | `"polygon" \| "circle" \| "none"` | `"polygon"` | Grid style. |
| `levels / domain` | `number / [number, number]` | `5 / computed` | Number of rings and the normalization range. |
| `gridFill` | `boolean` | `false` | Shades every other grid ring. |
| `axisLabel` | `(label: string, index: number) => string` | — | Changes the axis label text; the accessible name stays complete. |
| `tooltip` | `ChartTooltipConfig` | — | Tooltip key, title, values, icons or custom content (shared by every chart). |
| `dots / linesOnly / fill / legend` | `boolean` | `false / false / true / true` | Layers to draw, and a legend that hides series. |
| `title, locale, texture, defaultShowTable…` | `ChartFrameProps` | — | Shared frame, locale and accessibility props. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### RadarChart

```tsx
const radarProfile = [
  { axis: "Speed", alpha: 86, beta: 72 },
  { axis: "Quality", alpha: 78, beta: 88 },
  { axis: "Support", alpha: 92, beta: 68 },
  { axis: "Reach", alpha: 64, beta: 82 },
  { axis: "Value", alpha: 80, beta: 74 },
];

<RadarChart title="Product profile" data={radarProfile} index="axis" series={[{ key: "alpha", label: "Alpha" }, { key: "beta", label: "Beta" }]} />
```

### Circle grid & dots

A circle grid stresses the distance from the center; dots make each criterion easier to read.

Shared setup used by the example:

```tsx
const radarProfile = [
  { axis: "Speed", alpha: 86, beta: 72 },
  { axis: "Quality", alpha: 78, beta: 88 },
  { axis: "Support", alpha: 92, beta: 68 },
  { axis: "Reach", alpha: 64, beta: 82 },
  { axis: "Value", alpha: 80, beta: 74 },
];
```

```tsx
<RadarChart data={radarProfile} index="axis" series={[{ key: "alpha", label: "Alpha" }, { key: "beta", label: "Beta" }]} grid="circle" dots />
```

### Lines only

linesOnly drops the fill and dots mark each value: useful when the series overlap a lot.

Shared setup used by the example:

```tsx
const radarProfile = [
  { axis: "Speed", alpha: 86, beta: 72 },
  { axis: "Quality", alpha: 78, beta: 88 },
  { axis: "Support", alpha: 92, beta: 68 },
  { axis: "Reach", alpha: 64, beta: 82 },
  { axis: "Value", alpha: 80, beta: 74 },
];
```

```tsx
<RadarChart data={radarProfile} index="axis" series={[{ key: "alpha", label: "Alpha" }, { key: "beta", label: "Beta" }]} linesOnly dots />
```

### Axis labels with values

axisLabel changes the axis label text (here with Alpha's score); the name read on focus still has every value.

Shared setup used by the example:

```tsx
const radarProfile = [
  { axis: "Speed", alpha: 86, beta: 72 },
  { axis: "Quality", alpha: 78, beta: 88 },
  { axis: "Support", alpha: 92, beta: 68 },
  { axis: "Reach", alpha: 64, beta: 82 },
  { axis: "Value", alpha: 80, beta: 74 },
];
```

```tsx
<RadarChart data={radarProfile} index="axis" series={[{ key: "alpha", label: "Alpha" }, { key: "beta", label: "Beta" }]} axisLabel={(label, i) => `${label} ${radarProfile[i].alpha}`} />
```

### Filled grid

gridFill shades every other ring, which makes levels easier to read on an empty background.

Shared setup used by the example:

```tsx
const radarProfile = [
  { axis: "Speed", alpha: 86, beta: 72 },
  { axis: "Quality", alpha: 78, beta: 88 },
  { axis: "Support", alpha: 92, beta: 68 },
  { axis: "Reach", alpha: 64, beta: 82 },
  { axis: "Value", alpha: 80, beta: 74 },
];
```

```tsx
<RadarChart data={radarProfile} index="axis" series={[{ key: "alpha", label: "Alpha" }, { key: "beta", label: "Beta" }]} grid="circle" gridFill levels={4} />
```

### No grid

grid="none" when only the overall shape matters; the data table still has exact numbers.

Shared setup used by the example:

```tsx
const radarProfile = [
  { axis: "Speed", alpha: 86, beta: 72 },
  { axis: "Quality", alpha: 78, beta: 88 },
  { axis: "Support", alpha: 92, beta: 68 },
  { axis: "Reach", alpha: 64, beta: 82 },
  { axis: "Value", alpha: 80, beta: 74 },
];
```

```tsx
<RadarChart data={radarProfile} index="axis" series={[{ key: "alpha", label: "Alpha" }, { key: "beta", label: "Beta" }]} grid="none" dots />
```

### Long labels, missing values, narrow card

Long axis labels stay readable in a narrow card; a missing value (null) reads as “No data” and that series is not closed.

Shared setup used by the example:

```tsx
const radarSkills = [
  { axis: "Communication with stakeholders", lead: 90, junior: 55 },
  { axis: "System design", lead: 82, junior: 40 },
  { axis: "Code review", lead: 88, junior: null },
  { axis: "Mentoring", lead: 76, junior: 30 },
  { axis: "Incident response", lead: 70, junior: 62 },
  { axis: "Testing", lead: 84, junior: 71 },
];
```

```tsx
<div className="w-full max-w-xs">
  <RadarChart data={radarSkills} index="axis" series={[{ key: "lead", label: "Lead" }, { key: "junior", label: "Junior" }]} size={280} domain={[0, 100]} />
</div>
```
