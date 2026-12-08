# BarChart

BarChart compares magnitudes across categories with vertical columns or horizontal bars, grouped or stacked, including negative values.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/barchart

Hand-written SVG following the dataviz method: bars ≤ 24px thick, a 4px radius at the data end and square at the baseline, a 2px surface gap between bars / stacked segments, a single Y axis and a thin grid kept in the background. Hover the chart, or Tab into it and use the arrow keys, to see the tooltip; the “Data table” button switches to an equivalent table for screen readers.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { BarChart } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { BarChart } from "@/components/ui";
```

## Do

- Use columns to compare magnitudes; switch to horizontal bars when there are many categories or long names.
- One series = one color (slot 1) for every bar. The title already names the series, so no legend is needed.
- Turn on value labels only when there are few bars; otherwise leave it to the axis, the tooltip and the data table.

## Don't

- Don't use two Y axes. Split into two charts or index both to the same base (= 100).
- Don't shade bars darker by value for categories with no order. The bar length already shows that.
- Don't chart a single bar. Use StatTile.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `colorBy` | `"series" \| "category"` | `"series"` | One series: one color per category, and the legend lists the categories. |
| `activeIndex` | `number` | — | The emphasized category; the other bars fade while no bar is pointed at. |
| `tooltip` | `ChartTooltipConfig` | — | indicator, label, value, icons, render, hidden — shared by every chart. |
| `data` | `ChartDatum[]` | — | Array of data rows (objects). |
| `index` | `string` | — | Category field. |
| `series` | `{ key, label, color? }[]` | — | Value series; color (1–8) pins a color slot, otherwise slots follow the order. |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Vertical columns or horizontal bars. |
| `layout` | `"grouped" \| "stacked"` | `"grouped"` | Side by side or stacked. |
| `valueFormat / axisFormat` | `Intl.NumberFormatOptions \| (v) => string` | — | Value format; the axis abbreviates automatically from 1,000. |
| `showValues` | `boolean` | `false` | Labels at the end of each bar, only when they fit. |
| `diverging` | `boolean` | `false` | Single series: negative / positive in a diverging color pair. |
| `legend` | `boolean` | `≥ 2 series` | Legend that toggles series (colors stay the same when filtering). |
| `barSize` | `number` | `24` | Maximum bar thickness (px). |
| `title / description / toolbar` | `ReactNode` | — | ChartContainer frame. |
| `height` | `number` | `280 (vertical) · auto (horizontal)` | Height of the plot area, axis labels included. |
| `locale` | `string` | `"vi-VN"` | Locale for Intl. |
| `texture` | `boolean` | `auto` | Identifying patterns; turn on automatically in high contrast / forced-colors. |
| `ariaLabel, indexLabel, hideTableToggle, defaultShowTable, animate` | `…` | — | Accessible description, table column heading, table button, animation. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### BarChart

```tsx
const revenue = [
  { month: "May", online: 420000, store: 310000 },
  { month: "Jun", online: 465000, store: 298000 },
  { month: "Jul", online: 510000, store: 325000 },
  { month: "Aug", online: 488000, store: 340000 },
  { month: "Sep", online: 560000, store: 352000 },
  { month: "Oct", online: 615000, store: 360000 },
];

<BarChart
  title="Revenue by channel"
  description="Last 6 months"
  data={revenue}
  index="month"
  series={[
    { key: "online", label: "Online" },
    { key: "store", label: "In store" },
  ]}
  valueFormat={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
  locale="en-US"
/>
```

### Horizontal bars & value labels

Many categories or long names → horizontal bars. A single series doesn't need a legend; the value sits at the end of the bar.

```tsx
const topProducts = [
  { product: "Sora wireless headphones", sold: 1840 },
  { product: "Kohaku mechanical keyboard", sold: 1325 },
  { product: "Ergonomic mouse", sold: 1190 },
  { product: "27-inch 4K monitor", sold: 860 },
  { product: "Aluminum laptop stand", sold: 640 },
];

<BarChart
  title="Best sellers"
  data={topProducts}
  index="product"
  series={[{ key: "sold", label: "Units sold" }]}
  orientation="horizontal"
  showValues
  locale="en-US"
/>
```

### Stacked columns

Part-to-whole by category; 2px gaps between segments, and only the outermost segment has rounded corners. The tooltip lists every segment and the total.

```tsx
const quarterly = [
  { quarter: "Q1", hardware: 320, software: 210, services: 140 },
  { quarter: "Q2", hardware: 285, software: 245, services: 160 },
  { quarter: "Q3", hardware: 340, software: 270, services: 175 },
  { quarter: "Q4", hardware: 395, software: 310, services: 210 },
];

<BarChart
  title="Revenue by segment ($K)"
  data={quarterly}
  index="quarter"
  layout="stacked"
  series={[
    { key: "hardware", label: "Hardware" },
    { key: "software", label: "Software" },
    { key: "services", label: "Services" },
  ]}
  showValues
  locale="en-US"
/>
```

### Negative values (diverging)

Columns grow on both sides of the 0 baseline. diverging colors the two poles Sakura ↔ Ai; position already encodes the sign, color only adds emphasis.

```tsx
const profit = [
  { month: "May", profit: 120 },
  { month: "Jun", profit: -45 },
  { month: "Jul", profit: 80 },
  { month: "Aug", profit: -20 },
  { month: "Sep", profit: 150 },
  { month: "Oct", profit: 95 },
];

<BarChart
  title="Net profit ($K)"
  data={profit}
  index="month"
  series={[{ key: "profit", label: "Profit" }]}
  diverging
  locale="en-US"
/>
```

### Texture

A fallback channel for full color blindness, print and forced-colors: 45° / 135° patterns. Turns on automatically in the high-contrast theme.

```tsx
const channels = [
  { region: "North", web: 42, app: 35, store: 23 },
  { region: "Central", web: 30, app: 28, store: 42 },
  { region: "South", web: 46, app: 38, store: 16 },
];

<BarChart
  title="Sales channel mix (%)"
  data={channels}
  index="region"
  series={[
    { key: "web", label: "Website" },
    { key: "app", label: "App" },
    { key: "store", label: "In store" },
  ]}
  texture
  locale="en-US"
/>
```

### Switching series with buttons

Toolbar buttons choose the series on screen and show each series' total; the color follows the series, not the button.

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
function DeviceBars() {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const totals = {
    desktop: deviceVisits.reduce((sum, d) => sum + d.desktop, 0),
    mobile: deviceVisits.reduce((sum, d) => sum + d.mobile, 0),
  };
  return (
    <BarChart
      title="Visits by device"
      toolbar={
        <ToggleGroup type="single" size="small" value={device} onValueChange={(v) => v && setDevice(v as "desktop" | "mobile")} aria-label="Device">
          <ToggleGroupItem value="desktop">Desktop {totals.desktop}</ToggleGroupItem>
          <ToggleGroupItem value="mobile">Mobile {totals.mobile}</ToggleGroupItem>
        </ToggleGroup>
      }
      data={deviceVisits}
      index="month"
      series={[{ key: device, label: device === "desktop" ? "Desktop" : "Mobile", color: device === "desktop" ? 1 : 2 }]}
      locale="en-US"
    />
  );
}
```

### One color per category

colorBy="category" when the categories are entities with their own color (browsers, channels); the legend lists the categories.

Shared setup used by the example:

```tsx
const browserShare = [
  { browser: "Chrome", visitors: 275 },
  { browser: "Safari", visitors: 200 },
  { browser: "Firefox", visitors: 187 },
  { browser: "Edge", visitors: 173 },
  { browser: "Other", visitors: 90 },
];
```

```tsx
<BarChart title="Visitors by browser" data={browserShare} index="browser" series={[{ key: "visitors", label: "Visitors" }]} colorBy="category" orientation="horizontal" locale="en-US" />
```

### Active bar and custom labels

activeIndex emphasizes one category (the other bars fade); showValues takes a function to write the labels.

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
<BarChart
  title="Desktop visits"
  data={deviceVisits}
  index="month"
  series={[{ key: "desktop", label: "Desktop" }]}
  activeIndex={1}
  showValues={(value, index) => (index === 1 ? `${value} ▲` : String(value))}
  locale="en-US"
/>
```

### Custom tooltip

tooltip.render replaces the tooltip content with your own sentence, from each row's raw value; position and frame stay.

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
function TooltipContent() {
  return (
    <BarChart
      title="Visits by device"
      data={deviceVisits}
      index="month"
      layout="stacked"
      series={[
        { key: "desktop", label: "Desktop" },
        { key: "mobile", label: "Mobile" },
      ]}
      tooltip={{
        render: ({ title, rows }) => {
          const desktop = rows.find((r) => r.key === "desktop")?.value ?? 0;
          const mobile = rows.find((r) => r.key === "mobile")?.value ?? 0;
          return (
            <div className="flex flex-col gap-1">
              <span className="font-semibold text-foreground-1">{title}</span>
              <span>{Math.round((mobile / (desktop + mobile)) * 100)}% of visits came from phones.</span>
            </div>
          );
        },
      }}
      locale="en-US"
    />
  );
}
```
