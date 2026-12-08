# Stat

Stat shows one key number with its change and an optional small chart.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/stat

Numbers are formatted with the YugenProvider locale and shortened from 10,000 (12.9K). delta is a signed change shown as a percentage by default; goodDirection decides whether going up is good (green) or bad (red), and the direction is always spelled out for screen readers. chart takes a small chart, usually a Sparkline. StatTile in Yugen Labs is now Stat with a Sparkline drawn from trend.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Stat } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Stat } from "@/components/ui";
```

## Do

- Name the comparison period in deltaLabel (“vs last month”).
- Set goodDirection="down" for metrics where lower is better: error rate, wait time, cost.
- Use valueFormat with style currency / unit to get units right for the locale.

## Don't

- Don't put more than 4–5 Stats in one row; people won't know where to look.
- Don't color a change that is neither good nor bad. Set goodDirection="neutral".

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Label in sentence case, without a colon. |
| `value` | `number \| string` | — | Numbers are formatted for the locale; strings are shown as they are. |
| `valueFormat` | `Intl.NumberFormatOptions \| (value) => string` | `compact from 10,000` | Number format. |
| `delta` | `number` | — | Signed change (0.124 = +12.4%). |
| `deltaFormat` | `Intl.NumberFormatOptions \| (value) => string` | `percent` | Format of the delta. |
| `deltaLabel` | `ReactNode` | — | Comparison period. |
| `goodDirection` | `"up" \| "down" \| "neutral"` | `"up"` | Which direction is good: sets the success / danger color. |
| `size` | `"medium" \| "large" \| "extra-large"` | `"medium"` | Number size 28 / 40 / 68px. The old value "hero" is deprecated (removed in 1.0). |
| `icon` | `ReactNode` | — | Icon before the label. |
| `chart` | `ReactNode` | — | Small chart next to the number, usually a Sparkline. |
| `locale` | `string` | — | Locale for Intl.NumberFormat; defaults to YugenProvider. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Stat

```tsx
<div className="grid w-full grid-cols-[repeat(auto-fit,minmax(12rem,1fr))] gap-6">
  <Stat label="Revenue" value={128_400} valueFormat={{ notation: "compact", style: "currency", currency: "USD" }} delta={0.124} deltaLabel="vs. last month" />
  <Stat label="Orders" value={1_284} delta={0.031} deltaLabel="vs. last month" />
  <Stat label="Return rate" value="2.1%" delta={-0.004} deltaFormat={{ style: "percent", maximumFractionDigits: 1, signDisplay: "exceptZero" }} goodDirection="down" deltaLabel="vs. last month" />
</div>
```

### Small chart & icon

chart puts a chart next to the number; icon sits before the label.

```tsx
const REVENUE = [42, 45, 44, 51, 49, 56, 61, 58, 66, 71, 69, 78];

<Stat
  className="w-full max-w-sm"
  icon={<People20Regular />}
  label="Active users"
  value={78_200}
  delta={0.13}
  deltaLabel="vs. last month"
  chart={<Sparkline data={REVENUE} width={120} height={40} />}
/>
```

### Size

medium 28px, large 40px, extra-large 68px. At most one extra-large number per screen.

```tsx
<div className="flex flex-wrap items-end gap-10">
  <Stat size="medium" label="Medium" value={4_210} />
  <Stat size="large" label="Large" value={4_210} />
  <Stat size="extra-large" label="Extra large" value={4_210} />
</div>
```
