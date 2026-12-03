# Zoom & brush

brush adds an overview strip under LineChart / AreaChart to zoom into a period without losing the context of the whole series.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/chartzoom

The overview strip draws all the data with thin lines; the bright window is the visible range and the rest is dimmed. Drag the window to move it, drag the handles at either edge to resize it, or click outside it to jump there. The window is a slider: ←/→ move by one point, Shift+←/→ shrink/grow, PageUp/PageDown move by one window, Home/End go to either end. The strip is always LTR like the plot area, so on RTL pages the arrow keys still move in the on-screen direction. The range is a pair of indexes [start, end]: domain / defaultDomain / onDomainChange; the “Reset” button returns to the full range. This page also covers 100% stacked areas (stackOffset="expand").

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

- Turn on brush for long series (a few dozen points or more) when readers need to look closely at one period.
- Set defaultDomain to the most recent period. Readers usually ask about “now” first.
- Use 100% stacked areas for questions about the mix; keep regular stacked areas when the total matters too.

## Don't

- Don't use brush to hide data. The data table always contains every point.
- Don't stack to 100% when series have negative values.
- Don't zoom a separate Y axis for each series. There is still one Y axis.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brush` | `boolean` | `false` | Overview strip + draggable window under the plot area (LineChart, AreaChart). |
| `domain / defaultDomain` | `[number, number]` | — | Visible index range (both ends included). |
| `onDomainChange` | `(domain: [number, number]) => void` | — | Called on drag, on key presses or when “Reset” is clicked. |
| `AreaChart.stacked` | `boolean` | `false` | AreaChart only: stacks the areas; the tooltip gets a total row. |
| `AreaChart.stackOffset` | `"none" \| "expand"` | `"none"` | AreaChart only, when stacked: expand = 100%. |
| `…` | `LineChartProps` | — | Every other prop is the same as on the LineChart page. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Zoom & brush

```tsx
const daily = Array.from({ length: 90 }, (_, i) => ({
  date: new Date(2026, 6, 1 + i),
  web: Math.round(1200 + i * 9 + Math.sin(i / 3) * 180),
  app: Math.round(800 + i * 14 + Math.cos(i / 4) * 140),
}));

<LineChart
  title="Daily visits"
  description="Drag the window below the chart to focus on a period"
  data={daily}
  index="date"
  series={[
    { key: "web", label: "Web" },
    { key: "app", label: "App" },
  ]}
  brush
  defaultDomain={[60, 89]}
  locale="en-US"
/>
```

### Stacked areas + brush

AreaChart stacked: the tooltip lists each series and a total row; the overview strip draws the top of each layer.

```tsx
const usage = Array.from({ length: 24 }, (_, i) => ({
  month: new Date(2025, i, 1),
  videos: 120 + i * 9,
  photos: 80 + i * 5 + (i % 3) * 6,
  docs: 30 + i * 2,
}));

<AreaChart
  title="Storage used (GB)"
  data={usage}
  index="month"
  xFormat={{ month: "numeric", year: "2-digit" }}
  xTooltipFormat={{ month: "long", year: "numeric" }}
  stacked
  brush
  series={[
    { key: "videos", label: "Videos" },
    { key: "photos", label: "Photos" },
    { key: "docs", label: "Documents" },
  ]}
  locale="en-US"
/>
```

### 100% stacked areas

stackOffset="expand" normalizes each point to 100%, for the question “how does the mix change?”. The Y axis is a share; the tooltip shows each value with its percentage and the total.

```tsx
const usage = Array.from({ length: 24 }, (_, i) => ({
  month: new Date(2025, i, 1),
  videos: 120 + i * 9,
  photos: 80 + i * 5 + (i % 3) * 6,
  docs: 30 + i * 2,
}));

<AreaChart
  title="Storage mix"
  data={usage}
  index="month"
  xFormat={{ month: "numeric", year: "2-digit" }}
  xTooltipFormat={{ month: "long", year: "numeric" }}
  stacked
  stackOffset="expand"
  series={[
    { key: "videos", label: "Videos" },
    { key: "photos", label: "Photos" },
    { key: "docs", label: "Documents" },
  ]}
  locale="en-US"
/>
```

### Controlled range

domain + onDomainChange: preset 7 / 30-day buttons stay in sync with the dragged window.

```tsx
const daily = Array.from({ length: 90 }, (_, i) => ({
  date: new Date(2026, 6, 1 + i),
  web: Math.round(1200 + i * 9 + Math.sin(i / 3) * 180),
  app: Math.round(800 + i * 14 + Math.cos(i / 4) * 140),
}));

function ControlledZoom() {
  const last = daily.length - 1;
  const [domain, setDomain] = useState<[number, number]>([last - 6, last]);
  const presets = [
    { label: "7 days", days: 7 },
    { label: "30 days", days: 30 },
    { label: "All", days: daily.length },
  ];
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-1">
        {presets.map((p) => (
          <ToggleButton
            key={p.label}
            size="small"
            checked={domain[1] === last && domain[1] - domain[0] + 1 === p.days}
            onCheckedChange={() => setDomain([last - p.days + 1, last])}
          >
            {p.label}
          </ToggleButton>
        ))}
      </div>
      <LineChart
        title="Web visits"
        data={daily}
        index="date"
        series={[{ key: "web", label: "Web" }]}
        brush
        domain={domain}
        onDomainChange={setDomain}
        locale="en-US"
      />
    </div>
  );
}
```
