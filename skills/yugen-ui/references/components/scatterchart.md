# ScatterChart

ScatterChart shows the relationship between two numeric measures (correlation, clusters, outliers), with bubbles and a trend line when needed.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/scatterchart

Markers are ≥ 8px with a 2px surface-colored ring, so overlapping points stay distinct. The tooltip follows the point nearest the pointer (Voronoi-style lookup), so there's no need to hit a small dot. Keyboard: Tab into the chart, then use the arrows to step through the points in X order. size turns points into bubbles whose area (not radius) is proportional to the value; the “Trend” button draws a least-squares line for each group and adds the slope and R² to the accessible description.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { ScatterChart } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { ScatterChart } from "@/components/ui";
```

## Do

- Use scatter when the question is “are these two measures related?”. Don't use it for one series over time (that's LineChart).
- Keep to ≤ 3 groups: in the all-pairs check, only the first 3 colors stay distinct for color-blind readers. With more, markers change shape automatically, or split into small multiples.
- Set label so the tooltip and table name each point; give xLabel / yLabel their units.
- Turn on the trend line when the point is the direction, with R² so readers know how reliable it is.

## Don't

- Don't encode a measure with radius. Bubbles always scale by area, and size doesn't suit negative data.
- Don't plot thousands of raw points. Sample them or bin them into cells (heatmap) first.
- Don't add a second Y axis for a group with a different scale.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data / x / y` | `ChartDatum[] / string / string` | — | X field (number or Date) and Y field (number). |
| `size` | `string` | — | Size field → bubbles (area ∝ value). |
| `maxRadius` | `number` | `24` | Radius of the largest bubble (px); the smallest is 5px (≥ 8px dot + 2px ring). |
| `group / series` | `string / ChartSeries[]` | — | Group field, and the order / labels / colors of the groups. The 9th group and beyond are merged into “Other”. |
| `label` | `string` | — | Point name field (tooltip title, first table column). |
| `xLabel / yLabel / sizeLabel` | `string` | — | Measure names in the tooltip, table and description. |
| `xType` | `"number" \| "time"` | `auto` | A Date → time. |
| `xFormat` | `Intl.NumberFormatOptions \| Intl.DateTimeFormatOptions \| (v) => string` | — | X format. |
| `valueFormat / axisFormat / sizeFormat` | `ChartNumberFormat` | — | Format of Y, the Y axis and size. |
| `includeZero` | `boolean` | `false` | Y axis starts at 0. |
| `shapes` | `boolean` | `texture or > 3 groups` | Also tells groups apart by marker shape. |
| `trendLine / defaultTrendLine / onTrendLineChange` | `boolean / boolean / (on) => void` | — | Least-squares trend line. |
| `hideTrendToggle` | `boolean` | `false` | Hides the “Trend” button. |
| `legend` | `boolean` | `≥ 2 groups` | Legend that toggles groups. |
| `title, description, toolbar, locale, ariaLabel, indexLabel…` | `ChartFrameProps` | — | Same as BarChart: frame, “Data table” button, texture, animate (off under reduced motion). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### ScatterChart

```tsx
const products = [
  { name: "Kaze headphones", group: "Audio", price: 45, rating: 3.8 },
  { name: "Kaze Pro headphones", group: "Audio", price: 129, rating: 4.4 },
  { name: "Oto Mini speaker", group: "Audio", price: 69, rating: 4.1 },
  { name: "Oto Max speaker", group: "Audio", price: 245, rating: 4.6 },
  { name: "Hibiki headphones", group: "Audio", price: 189, rating: 4.0 },
  { name: "Sora 24 monitor", group: "Monitors", price: 289, rating: 4.2 },
  { name: "Sora 27 monitor", group: "Monitors", price: 419, rating: 4.5 },
  { name: "Sora 32 monitor", group: "Monitors", price: 649, rating: 4.3 },
  { name: "Kumo 24 monitor", group: "Monitors", price: 219, rating: 3.6 },
  { name: "Ame keyboard", group: "Keyboards", price: 59, rating: 3.9 },
  { name: "Ame TKL keyboard", group: "Keyboards", price: 99, rating: 4.3 },
  { name: "Yuki keyboard", group: "Keyboards", price: 159, rating: 4.7 },
  { name: "Yuki Lite keyboard", group: "Keyboards", price: 119, rating: 4.4 },
  { name: "Hana keyboard", group: "Keyboards", price: 35, rating: 3.4 },
];

<ScatterChart
  title="Price and rating"
  description="14 products, 3 groups"
  data={products}
  x="price"
  y="rating"
  group="group"
  label="name"
  xLabel="Price ($)"
  yLabel="Rating"
  valueFormat={{ maximumFractionDigits: 1 }}
  locale="en-US"
/>
```

### Bubbles

size adds a third dimension: the radius follows the square root, so the area is proportional to the value. Large bubbles are drawn first and small ones sit on top.

```tsx
const stores = [
  { store: "Downtown", area: 120, revenue: 980, staff: 14 },
  { store: "Midtown", area: 85, revenue: 640, staff: 9 },
  { store: "East Side", area: 210, revenue: 1120, staff: 18 },
  { store: "Riverside", area: 95, revenue: 560, staff: 8 },
  { store: "Old Town", area: 70, revenue: 720, staff: 10 },
  { store: "University", area: 160, revenue: 890, staff: 12 },
  { store: "Harbor", area: 130, revenue: 610, staff: 7 },
  { store: "Waterfront", area: 180, revenue: 520, staff: 6 },
];

<ScatterChart
  title="Stores: floor area, revenue and staff"
  data={stores}
  x="area"
  y="revenue"
  size="staff"
  label="store"
  xLabel="Floor area (m²)"
  yLabel="Revenue ($K)"
  sizeLabel="Staff"
  includeZero
  locale="en-US"
/>
```

### Trend line

defaultTrendLine turns on the linear regression (dashed line) from the start. The slope and R² are read out in the description for screen readers.

```tsx
const study = Array.from({ length: 24 }, (_, i) => ({
  hours: 2 + i * 0.75,
  score: Math.round((4.2 + i * 0.2 + Math.sin(i * 1.7) * 0.8) * 10) / 10,
}));

<ScatterChart
  title="Study hours and exam scores"
  data={study}
  x="hours"
  y="score"
  xLabel="Study hours per week"
  yLabel="Score"
  valueFormat={{ maximumFractionDigits: 1 }}
  defaultTrendLine
  locale="en-US"
/>
```

### Time axis

x is a Date → time axis. series fixes the order and color of the groups instead of following the order they appear in.

```tsx
const latency = Array.from({ length: 40 }, (_, i) => ({
  at: new Date(2026, 9, 1 + Math.floor(i / 2)),
  server: i % 2 ? "Tokyo" : "Singapore",
  ms: Math.round(120 + (i % 2 ? 45 : 0) + Math.sin(i * 1.3) * 35 + i),
}));

<ScatterChart
  title="Response time"
  data={latency}
  x="at"
  y="ms"
  group="server"
  series={[
    { key: "Tokyo", label: "Tokyo" },
    { key: "Singapore", label: "Singapore" },
  ]}
  xLabel="Date"
  yLabel="Response (ms)"
  xFormat={{ day: "numeric", month: "numeric" }}
  locale="en-US"
/>
```
