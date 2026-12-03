# DateRangePicker · preset

DateRangePicker with a list of quick range presets next to the calendar.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/daterangepresets

Pass `presets` (an array of `{ label, range: () => ({ from, to }) }`) to show quick choices next to the calendar; on narrow screens the list sits above it. `DEFAULT_RANGE_PRESETS` contains today, the last 7 days, the last 30 days, this month and last month, always computed from the current date; their labels follow `messages.dateRangePicker` of YugenProvider. The preset that matches the selected range is marked (aria-pressed); presets outside minDate / maxDate are disabled. All existing DateRangePicker props still work.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { DateRangePicker, DEFAULT_RANGE_PRESETS, type DateRangePreset } from "yugen-ui/dates";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { DateRangePicker, DEFAULT_RANGE_PRESETS, type DateRangePreset } from "@/components/ui/dates";
```

## Do

- Keep to the 3–6 presets used most in your domain; people can still pick dates on the calendar.
- Compute the range inside `range()` (not as a constant) so presets stay correct for the current date.

## Don't

- Don't add presets for future ranges when maxDate is today: they will be disabled.
- Don't use vague preset labels ("Recent"). State the number of days or months.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `presets` | `DateRangePreset[]` | — | { label, range: () => ({ from, to }) }, shown next to the calendar and above it on narrow screens. |
| `presetsLabel` | `string` | `"Date range presets"` | Label of the preset group for screen readers. |
| `DEFAULT_RANGE_PRESETS` | `DateRangePreset[]` | — | Today, last 7 days, last 30 days, this month (up to today), last month. |
| `numberOfMonths` | `number` | `2` | Number of months shown; 1 works better on mobile. |
| `value / onValueChange / minDate / maxDate / clearable…` | `—` | — | As in DateRangePicker (see the DatePicker page). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### DateRangePicker · preset

```tsx
function RangePresetsDemo() {
  const [range, setRange] = useState<DateRange | null>(null);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  return (
    <Field label="Report period" className="w-80">
      <DateRangePicker
        value={range}
        onValueChange={setRange}
        presets={DEFAULT_RANGE_PRESETS}
        numberOfMonths={isDesktop ? 2 : 1}
        clearable
      />
    </Field>
  );
}
```

### Custom presets & maxDate

maxDate is today, so “Next 30 days” is disabled.

```tsx
const QUARTER_PRESETS: DateRangePreset[] = [
  {
    label: "This quarter",
    range: () => {
      const now = new Date();
      const q = Math.floor(now.getMonth() / 3) * 3;
      return { from: new Date(now.getFullYear(), q, 1), to: new Date(now.getFullYear(), now.getMonth(), now.getDate()) };
    },
  },
  {
    label: "This year",
    range: () => {
      const now = new Date();
      return { from: new Date(now.getFullYear(), 0, 1), to: new Date(now.getFullYear(), now.getMonth(), now.getDate()) };
    },
  },
  {
    label: "Last year",
    range: () => {
      const y = new Date().getFullYear() - 1;
      return { from: new Date(y, 0, 1), to: new Date(y, 11, 31) };
    },
  },
  {
    label: "Next 30 days",
    range: () => {
      const now = new Date();
      return { from: now, to: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 29) };
    },
  },
];

<Field label="Reporting period" className="w-80">
  <DateRangePicker presets={QUARTER_PRESETS} maxDate={new Date()} numberOfMonths={1} />
</Field>
```
