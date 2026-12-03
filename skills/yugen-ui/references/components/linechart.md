# LineChart

LineChart and AreaChart show trends over time or across ordered categories, with several series on one axis.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/linechart

2px lines with rounded caps, a ~10% fill (AreaChart), a crosshair that snaps to the nearest X point and one tooltip listing every series. The X axis takes strings (evenly spaced) or Dates (on a real time scale). With ≤ 4 series, series names are written at the end of each line; they turn off when the labels collide.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { LineChart, AreaChart } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { LineChart, AreaChart } from "@/components/ui";
```

## Do

- Use lines for trends; AreaChart for a single series or for part-to-whole over time (stacked).
- Label lines directly at their end when there are ≤ 4 series; with more, rely on the legend, the tooltip or small multiples.
- When the story is about one series, use highlight instead of eight equally weighted colors.

## Don't

- Don't put two measures with different scales on two Y axes. Split the chart or index them (= 100 at the first point).
- Don't stack heavy fills that cover each other. The fill is only a light ~10% layer; the line is the main mark.
- Don't label every point. Label only the last point or the extremes.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `gradient (AreaChart)` | `boolean` | `false` | Fades the area toward the axis. |
| `series[].icon` | `ReactNode` | — | The series' icon, instead of the color key in the legend and the tooltip. |
| `tooltip` | `ChartTooltipConfig` | — | indicator, label, value, icons, render, hidden — shared by every chart. |
| `data / index / series` | `ChartDatum[] / string / ChartSeries[]` | — | Data sorted by X in ascending order. |
| `xType` | `"category" \| "time"` | `auto` | A Date → time (positions on a time scale). |
| `xFormat / xTooltipFormat` | `Intl.DateTimeFormatOptions \| (v) => string` | — | Axis labels / tooltip & table labels. |
| `valueFormat / axisFormat` | `Intl.NumberFormatOptions \| (v) => string` | — | Value and axis format. |
| `markers` | `boolean` | `false` | Dots at every point. |
| `renderMarker` | `(point: LineChartMarker) => ReactNode` | — | Your own dots (x, y, index, series, value); turns markers on. |
| `valueLabels` | `boolean \| (value, index, series) => string` | `false` | Each value above its point; close points are labeled at intervals. |
| `curve` | `"monotone" \| "linear" \| "step"` | `"monotone"` | monotone doesn't overshoot the data peaks; step for values that change in steps. |
| `endLabels` | `boolean` | `≤ 4 series` | Labels at the end of each line; turn off if they collide. |
| `highlight` | `string` | — | Key of the highlighted series (the other series turn gray). |
| `includeZero` | `boolean` | `false (Line) · true (Area)` | Y axis starts at 0. |
| `AreaChart.stacked` | `boolean` | `false` | AreaChart only: stacks the areas. |
| `title, description, toolbar, height, locale, texture, legend…` | `ChartFrameProps` | — | Same as BarChart. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### LineChart

```tsx
const traffic = [
  { month: "Jan", search: 4200, social: 2100, direct: 1500 },
  { month: "Feb", search: 4350, social: 2600, direct: 1550 },
  { month: "Mar", search: 4800, social: 2450, direct: 1620 },
  { month: "Apr", search: 5100, social: 3100, direct: 1700 },
  { month: "May", search: 5050, social: 3600, direct: 1680 },
  { month: "Jun", search: 5600, social: 3900, direct: 1810 },
  { month: "Jul", search: 6100, social: 3700, direct: 1900 },
  { month: "Aug", search: 6400, social: 4200, direct: 1950 },
];

<LineChart
  title="Visits by source"
  description="January – August"
  data={traffic}
  index="month"
  series={[
    { key: "search", label: "Search" },
    { key: "social", label: "Social" },
    { key: "direct", label: "Direct" },
  ]}
  locale="en-US"
/>
```

### Time axis & markers

index is a Date → positions follow real time, and axis labels are formatted with Intl (en-US). markers draws dots ≥ 8px with a surface-colored ring.

```tsx
const visits = [
  { date: new Date(2026, 9, 1), visits: 1240 },
  { date: new Date(2026, 9, 2), visits: 1310 },
  { date: new Date(2026, 9, 3), visits: 980 },
  { date: new Date(2026, 9, 4), visits: 920 },
  { date: new Date(2026, 9, 5), visits: 1405 },
  { date: new Date(2026, 9, 6), visits: 1520 },
  { date: new Date(2026, 9, 7), visits: 1490 },
  { date: new Date(2026, 9, 8), visits: 1610 },
  { date: new Date(2026, 9, 9), visits: 1580 },
  { date: new Date(2026, 9, 10), visits: 1150 },
  { date: new Date(2026, 9, 11), visits: 1090 },
  { date: new Date(2026, 9, 12), visits: 1720 },
  { date: new Date(2026, 9, 13), visits: 1810 },
  { date: new Date(2026, 9, 14), visits: 1765 },
];

<LineChart
  title="Daily visits"
  data={visits}
  index="date"
  series={[{ key: "visits", label: "Visits" }]}
  markers
  locale="en-US"
/>
```

### AreaChart

Single series: a light fill under the line, and the Y axis always starts at 0. The last value is labeled directly.

```tsx
const activeUsers = [
  { week: "Week 1", users: 8200 },
  { week: "Week 2", users: 8650 },
  { week: "Week 3", users: 9100 },
  { week: "Week 4", users: 8900 },
  { week: "Week 5", users: 9800 },
  { week: "Week 6", users: 10400 },
  { week: "Week 7", users: 11200 },
];

<AreaChart
  title="Active users"
  data={activeUsers}
  index="week"
  series={[{ key: "users", label: "Users" }]}
  locale="en-US"
/>
```

### Stacked areas

stacked adds the series together for part-to-whole over time; the tooltip gets an extra total row.

```tsx
const storage = [
  { month: "May", photos: 18, videos: 22, docs: 6 },
  { month: "Jun", photos: 21, videos: 26, docs: 6 },
  { month: "Jul", photos: 24, videos: 31, docs: 7 },
  { month: "Aug", photos: 27, videos: 35, docs: 8 },
  { month: "Sep", photos: 30, videos: 38, docs: 8 },
  { month: "Oct", photos: 32, videos: 41, docs: 9 },
];

<AreaChart
  title="Storage used (GB)"
  data={storage}
  index="month"
  stacked
  series={[
    { key: "videos", label: "Videos" },
    { key: "photos", label: "Photos" },
    { key: "docs", label: "Documents" },
  ]}
  locale="en-US"
/>
```

### Highlighting one series

When the story is “the Pro plan is growing fast”: highlight colors one series and turns the others gray as background.

```tsx
const productLines = [
  { month: "May", basic: 210, pro: 120, team: 90, enterprise: 60 },
  { month: "Jun", basic: 205, pro: 135, team: 95, enterprise: 62 },
  { month: "Jul", basic: 215, pro: 160, team: 92, enterprise: 66 },
  { month: "Aug", basic: 208, pro: 190, team: 98, enterprise: 65 },
  { month: "Sep", basic: 212, pro: 230, team: 101, enterprise: 70 },
  { month: "Oct", basic: 206, pro: 265, team: 104, enterprise: 72 },
];

<LineChart
  title="Subscriptions by plan"
  data={productLines}
  index="month"
  highlight="pro"
  series={[
    { key: "basic", label: "Basic" },
    { key: "pro", label: "Pro" },
    { key: "team", label: "Team" },
    { key: "enterprise", label: "Enterprise" },
  ]}
  locale="en-US"
/>
```

### Value labels

valueLabels writes each value right above its point, with valueFormat; close points are labeled at intervals. Best with few points, when readers need the exact numbers.

```tsx
const revenue = [
  { month: "May", online: 420000, store: 310000 },
  { month: "Jun", online: 465000, store: 298000 },
  { month: "Jul", online: 510000, store: 325000 },
  { month: "Aug", online: 488000, store: 340000 },
  { month: "Sep", online: 560000, store: 352000 },
  { month: "Oct", online: 615000, store: 360000 },
];

<LineChart
  title="Online revenue"
  data={revenue}
  index="month"
  series={[{ key: "online", label: "Online" }]}
  markers
  valueLabels
  valueFormat={{ notation: "compact", style: "currency", currency: "USD" }}
  locale="en-US"
/>
```

### Custom dots

renderMarker draws your own dots; they take the series color. Here the highest month gets a bigger dot.

```tsx
const revenue = [
  { month: "May", online: 420000, store: 310000 },
  { month: "Jun", online: 465000, store: 298000 },
  { month: "Jul", online: 510000, store: 325000 },
  { month: "Aug", online: 488000, store: 340000 },
  { month: "Sep", online: 560000, store: 352000 },
  { month: "Oct", online: 615000, store: 360000 },
];

<LineChart
  title="Store revenue"
  data={revenue}
  index="month"
  series={[{ key: "store", label: "Store" }]}
  renderMarker={({ x, y, value }) => <circle cx={x} cy={y} r={value === 360000 ? 7 : 3} strokeWidth={2} />}
  valueFormat={{ notation: "compact", style: "currency", currency: "USD" }}
  locale="en-US"
/>
```

### AreaChart gradient and icon legend

gradient fades the area toward the axis; each series' icon replaces the color key in the legend and the tooltip.

Shared setup used by the example:

```tsx
const deviceVisits = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 214, mobile: 140 },
];
```

```tsx
<AreaChart
  title="Visits by device"
  data={deviceVisits}
  index="month"
  gradient
  series={[
    { key: "desktop", label: "Desktop", icon: <Globe20Regular /> },
    { key: "mobile", label: "Mobile", icon: <Phone20Regular /> },
  ]}
  locale="en-US"
/>
```

### Steps and range selection

curve="step" for values that change in steps; brush adds a handle to view one range (keyboard: arrows, Home, End).

Shared setup used by the example:

```tsx
const visits = [
  { date: new Date(2026, 9, 1), visits: 1240 },
  { date: new Date(2026, 9, 2), visits: 1310 },
  { date: new Date(2026, 9, 3), visits: 980 },
  { date: new Date(2026, 9, 4), visits: 920 },
  { date: new Date(2026, 9, 5), visits: 1405 },
  { date: new Date(2026, 9, 6), visits: 1520 },
  { date: new Date(2026, 9, 7), visits: 1490 },
  { date: new Date(2026, 9, 8), visits: 1610 },
  { date: new Date(2026, 9, 9), visits: 1580 },
  { date: new Date(2026, 9, 10), visits: 1150 },
  { date: new Date(2026, 9, 11), visits: 1090 },
  { date: new Date(2026, 9, 12), visits: 1720 },
  { date: new Date(2026, 9, 13), visits: 1810 },
  { date: new Date(2026, 9, 14), visits: 1765 },
];
```

```tsx
<AreaChart title="Daily visits" data={visits} index="date" series={[{ key: "visits", label: "Visits" }]} curve="step" brush locale="en-US" />
```

### Tooltip variants

tooltip: a dot indicator, label rewrites the title, value reformats the values; series icons replace the color key.

Shared setup used by the example:

```tsx
const deviceVisits = [
  { month: "Jan", desktop: 186, mobile: 80 },
  { month: "Feb", desktop: 305, mobile: 200 },
  { month: "Mar", desktop: 237, mobile: 120 },
  { month: "Apr", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "Jun", desktop: 214, mobile: 140 },
];
```

```tsx
function TooltipVariants() {
  return (
    <LineChart
      title="Visits by device"
      data={deviceVisits}
      index="month"
      series={[
        { key: "desktop", label: "Desktop", icon: <Globe20Regular /> },
        { key: "mobile", label: "Mobile", icon: <Phone20Regular /> },
      ]}
      tooltip={{
        indicator: "dot",
        label: (label) => `${label} 2026`,
        value: (v) => `${v.toLocaleString("en-US")} visits`,
      }}
      locale="en-US"
    />
  );
}
```
