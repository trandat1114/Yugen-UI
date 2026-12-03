# Heatmap

Heatmap colors a row × column matrix by magnitude, for hour / day patterns, cohort comparisons or retention tables.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/heatmap

By default it uses a single-hue sequential scale (light = small, dark = large); diverging switches to two poles around midpoint, with neutral gray at the middle. Cells are 2px apart, and row / column labels are truncated to fit (the full text is in the tooltip and table). Empty cells get a neutral hatch pattern and are read as “No data”. The legend is a color gradient with min / max labels. Keyboard: Tab into the matrix, arrows move between cells, Home/End go to the start/end of the row.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Heatmap } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Heatmap } from "@/components/ui";
```

## Do

- Use a sequential scale for unsigned magnitudes; use a diverging scale only when the midpoint means something (0, a target, an average).
- Fix the domain when comparing several heatmaps, so the same color means the same value.
- Order rows / columns naturally (days of the week, hours) or by value so patterns show up.

## Don't

- Don't use categorical colors for cells. A heatmap encodes magnitude, not identity.
- Don't give empty cells the lightest color. Missing data isn't the same as a small value.
- Don't cram number labels into small cells; the exact values are in the tooltip and table.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data / index` | `ChartDatum[] / string` | — | Each item is a row; index is the row label field. |
| `columns` | `{ key: string; label: string }[]` | — | Columns; null/missing = empty cell. |
| `domain` | `[number, number]` | `from the data` | Color domain; values outside it are clamped. |
| `diverging / midpoint` | `boolean / number` | `false / 0` | Diverging scale around midpoint. |
| `valueFormat` | `ChartNumberFormat` | — | Value format (legend, tooltip, table). |
| `rowHeight` | `number` | `32` | Height of each row (px); the total height is computed. |
| `legend` | `boolean` | `true` | Color gradient with min / max labels (and the midpoint). |
| `title, description, toolbar, locale, ariaLabel, indexLabel…` | `ChartFrameProps` | — | Same as BarChart: frame, “Data table” button, texture, animate (off under reduced motion). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Heatmap

```tsx
const visitsByHour = [
  { day: "Monday", h0: 12, h3: 4, h6: 38, h9: 96, h12: 84, h15: 102, h18: 75, h21: 41 },
  { day: "Tuesday", h0: 10, h3: 5, h6: 41, h9: 104, h12: 88, h15: 110, h18: 79, h21: 44 },
  { day: "Wednesday", h0: 11, h3: 3, h6: 36, h9: 99, h12: 91, h15: 107, h18: 72, h21: 39 },
  { day: "Thursday", h0: 14, h3: 6, h6: 40, h9: 101, h12: 86, h15: 98, h18: 70, h21: 47 },
  { day: "Friday", h0: 16, h3: 7, h6: 33, h9: 88, h12: 79, h15: 84, h18: 66, h21: 58 },
  { day: "Saturday", h0: 28, h3: 12, h6: 15, h9: 42, h12: 61, h15: 66, h18: 70, h21: 74 },
  { day: "Sunday", h0: 31, h3: 14, h6: 12, h9: 35, h12: 57, h15: 62, h18: 68, h21: 63 },
];
const hours = [0, 3, 6, 9, 12, 15, 18, 21].map((h) => ({ key: `h${h}`, label: `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}` }));

<Heatmap
  title="Visits by hour"
  description="Average of the last 4 weeks (thousands)"
  data={visitsByHour}
  index="day"
  columns={hours}
  indexLabel="Day"
  locale="en-US"
/>
```

### Diverging

Signed data (up / down): diverging + a symmetric domain so both poles are equally dark; 0 is gray.

```tsx
const growth = [
  { region: "North", q1: -12, q2: 4, q3: 18, q4: 25 },
  { region: "Central", q1: -24, q2: -8, q3: 2, q4: 9 },
  { region: "South", q1: 6, q2: 14, q3: 21, q4: 30 },
  { region: "West", q1: -30, q2: -18, q3: -5, q4: 3 },
];

<Heatmap
  title="Year-over-year growth"
  data={growth}
  index="region"
  columns={[
    { key: "q1", label: "Q1" },
    { key: "q2", label: "Q2" },
    { key: "q3", label: "Q3" },
    { key: "q4", label: "Q4" },
  ]}
  diverging
  domain={[-30, 30]}
  valueFormat={(v) => `${v > 0 ? "+" : ""}${v}%`}
  indexLabel="Region"
  locale="en-US"
/>
```

### Empty cells (cohort table)

null means “no data yet”. It is drawn with a neutral pattern, not the lightest color of the scale, which would read as “close to 0”.

```tsx
const cohorts = [
  { cohort: "May", m0: 1, m1: 0.46, m2: 0.38, m3: 0.33, m4: 0.3, m5: 0.28 },
  { cohort: "June", m0: 1, m1: 0.51, m2: 0.41, m3: 0.36, m4: 0.32, m5: null },
  { cohort: "July", m0: 1, m1: 0.49, m2: 0.4, m3: 0.35, m4: null, m5: null },
  { cohort: "August", m0: 1, m1: 0.55, m2: 0.44, m3: null, m4: null, m5: null },
  { cohort: "September", m0: 1, m1: 0.58, m2: null, m3: null, m4: null, m5: null },
  { cohort: "October", m0: 1, m1: null, m2: null, m3: null, m4: null, m5: null },
];
const months = Array.from({ length: 6 }, (_, i) => ({ key: `m${i}`, label: `Month ${i}` }));

<Heatmap
  title="Retention by signup cohort"
  data={cohorts}
  index="cohort"
  columns={months}
  domain={[0, 1]}
  valueFormat={{ style: "percent" }}
  rowHeight={28}
  indexLabel="Cohort"
  locale="en-US"
/>
```
