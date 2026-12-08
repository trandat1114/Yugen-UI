# PieChart

PieChart shows part-to-whole data with solid slices, an optional separator, legend and accessible data table.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/piechart

PieChart shares data, locale, legend, textures, tooltip and the data table with DonutChart; use it when solid slices read better than a ring.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { PieChart } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { PieChart } from "@/components/ui";
```

## Do

- Use it for a quick part-to-whole with few slices (at most 6; the rest are grouped into “Other”).
- When values are close, use a BarChart.
- Write the shares with labels when readers need the numbers without opening a tooltip.

## Don't

- Don't use many slices or rely on color alone to tell them apart.
- Don't use a pie for a series over time.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `labels` | `"value" \| "percent" \| "label" \| (slice) => string` | — | Labels outside each slice; slices under 4% get none. |
| `activeIndex` | `number` | — | The emphasized slice while nothing is pointed at; the donut center shows its value. |
| `tooltip` | `ChartTooltipConfig` | — | indicator, label, value, icons, render, hidden — shared by every chart. |
| `data` | `{ label, value, color? }[]` | — | The slices; values that aren't finite or are ≤ 0 are skipped. |
| `separator` | `boolean` | `true` | A 2px surface gap between slices. |
| `maxSlices / otherLabel` | `number / string` | `6 / Other` | Slice limit and the name of the grouped slice. |
| `legend / valueFormat / locale` | `boolean / format / string` | `true / default / vi-VN` | Legend, number format and locale. |
| `title, description, texture, defaultShowTable…` | `ChartFrameProps` | — | Shared frame and accessibility props. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### PieChart

```tsx
const pieMix = [
  { label: "Web", value: 42 },
  { label: "App", value: 31 },
  { label: "Store", value: 19 },
  { label: "Partner", value: 8 },
];

<PieChart title="Traffic mix" data={pieMix} locale="en-US" />
```

### No gap between slices

separator={false} draws one solid shape; the data table keeps each slice's label and value.

Shared setup used by the example:

```tsx
const pieMix = [
  { label: "Web", value: 42 },
  { label: "App", value: 31 },
  { label: "Store", value: 19 },
  { label: "Partner", value: 8 },
];
```

```tsx
<PieChart data={pieMix} separator={false} legend />
```

### Percent labels

labels="percent" writes each slice's share outside it (slices under 4% get none); "value", "label" or a function work too.

Shared setup used by the example:

```tsx
const browserSlices = [
  { label: "Chrome", value: 275 },
  { label: "Safari", value: 200 },
  { label: "Firefox", value: 187 },
  { label: "Edge", value: 173 },
  { label: "Other", value: 90 },
];
```

```tsx
<PieChart title="Visitors by browser" data={browserSlices} labels="percent" legend={false} locale="en-US" />
```

### Custom labels

labels takes a function ({ label, value, share, index }) for your own text.

Shared setup used by the example:

```tsx
const browserSlices = [
  { label: "Chrome", value: 275 },
  { label: "Safari", value: 200 },
  { label: "Firefox", value: 187 },
  { label: "Edge", value: 173 },
  { label: "Other", value: 90 },
];
```

```tsx
<PieChart data={browserSlices} labels={({ label, share }) => `${label} ${Math.round(share * 100)}%`} legend={false} />
```

### Picking a slice

activeIndex emphasizes one slice (it pops out, the others fade) and puts its value in the donut center; here toolbar buttons pick the slice.

Shared setup used by the example:

```tsx
const browserSlices = [
  { label: "Chrome", value: 275 },
  { label: "Safari", value: 200 },
  { label: "Firefox", value: 187 },
  { label: "Edge", value: 173 },
  { label: "Other", value: 90 },
];
```

```tsx
function BrowserPicker() {
  const [index, setIndex] = useState(0);
  return (
    <DonutChart
      title="Visitors by browser"
      toolbar={
        <ToggleGroup type="single" size="small" value={String(index)} onValueChange={(v) => v && setIndex(Number(v))} aria-label="Browser">
          {browserSlices.slice(0, 4).map((b, i) => (
            <ToggleGroupItem key={b.label} value={String(i)}>
              {b.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      }
      data={browserSlices}
      activeIndex={index}
      locale="en-US"
    />
  );
}
```
