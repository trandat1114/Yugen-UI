# DonutChart

DonutChart gives a quick part-to-whole view with up to 6 slices; the tail is grouped into “Other” and the total sits in the middle.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/donutchart

A thin ring with parallel 2px surface gaps between slices, starting at 12 o'clock and going clockwise. The legend sits beside it with percentages (following the page's text direction); hover or use the arrow keys to see values. To compare values that are close together, use BarChart.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { DonutChart } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { DonutChart } from "@/components/ui";
```

## Do

- Use it only for a quick part-to-whole view with ≤ 6 slices; keep colors tied to entities (pass color when the data changes).
- Put the most important number in the middle of the ring.

## Don't

- Don't use a donut to compare values that are close together. Use BarChart or show the numbers.
- Don't use a 2-slice donut. Use StatTile or ProgressBar.
- Don't give “Other” a categorical color. It is always neutral gray.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ label, value, color? }[]` | — | Values ≤ 0 are skipped. |
| `maxSlices` | `number` | `6` | Maximum number of slices (“Other” included), never more than 6. |
| `otherLabel` | `string` | `"Other"` | Label of the grouped slice. |
| `centerValue / centerLabel` | `ReactNode` | `total / "Total"` | Content in the middle of the ring. |
| `size / thickness` | `number` | `200 / 12% size` | Ring diameter and thickness (px). |
| `legend` | `boolean` | `true` | Legend with percentages beside the ring. |
| `valueFormat, locale, title, description, texture…` | `…` | — | Same as BarChart. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### DonutChart

```tsx
const sources = [
  { label: "Search", value: 4200 },
  { label: "Social", value: 2800 },
  { label: "Referral", value: 1800 },
  { label: "Email", value: 1200 },
];

<DonutChart title="Customer sources" description="October" data={sources} locale="en-US" />
```

### Grouping the tail into “Other”

9 groups → the 5 largest + “Other” in neutral gray. The data table shows the grouped figure too.

```tsx
const provinces = [
  { label: "Tokyo", value: 3820 },
  { label: "Osaka", value: 3410 },
  { label: "Kyoto", value: 1240 },
  { label: "Yokohama", value: 980 },
  { label: "Nagoya", value: 760 },
  { label: "Sapporo", value: 420 },
  { label: "Fukuoka", value: 390 },
  { label: "Kobe", value: 310 },
  { label: "Nara", value: 260 },
];

<DonutChart title="Orders by city" data={provinces} valueFormat={{ maximumFractionDigits: 0 }} locale="en-US" />
```

### Custom center label

centerValue / centerLabel replace the default total; size and thickness change the size of the ring.

```tsx
const usage = [
  { label: "Videos", value: 41 },
  { label: "Photos", value: 32 },
  { label: "Documents", value: 9 },
  { label: "Apps", value: 6 },
];

<DonutChart
  title="Storage"
  data={usage}
  valueFormat={{ style: "unit", unit: "gigabyte" }}
  centerValue="88 GB"
  centerLabel="used of 128 GB"
  size={168}
  thickness={18}
  locale="en-US"
/>
```
