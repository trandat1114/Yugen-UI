# DateTimePicker

DateTimePicker picks a date and a time in one popover: the calendar on top, the time field below.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/datetimepicker

The calendar is the DatePicker Calendar and the time field is a TimePicker (type "9", "930", "9:30 PM" freely or pick from a list `timeIncrement` minutes apart). Picking a date keeps the selected time (00:00 by default); a time picked before any date is used when a date is picked. The Done button closes the popover; the value updates as soon as you pick. Shows a numeric date and a time in the `locale` (12- or 24-hour from the locale or `hourCycle`). minDate / maxDate limit the date part. Import it from `yugen-ui/dates` and install react-day-picker, an optional peer dependency: `npm i react-day-picker`.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { DateTimePicker } from "yugen-ui/dates";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { DateTimePicker } from "@/components/ui/dates";
```

## Do

- Use it when the exact moment matters (appointments, deadlines with a time).
- Name the time zone in the hint when people are in different places.

## Don't

- Don't use DateTimePicker when only the date matters. Use DatePicker.
- Don't set a tiny time step (1 minute); the list gets too long, and other times can still be typed.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | `Date \| null` | — | Selected date and time. |
| `onValueChange` | `(date: Date \| null) => void` | — | Called when the date or time changes, or the value is cleared. |
| `timeIncrement` | `number` | `30` | Step between times in the list (minutes). |
| `hourCycle` | `"h23" \| "h12"` | `from locale` | 24-hour or 12-hour. |
| `minDate / maxDate` | `Date` | — | Earliest / latest date (date part only). |
| `formatDate` | `(date: Date) => string` | — | Display format; defaults to a numeric date + time in the locale. |
| `placeholder` | `string` | `"Select date and time…"` | Text when nothing is selected. |
| `clearable` | `boolean` | `false` | Shows a clear button when there is a value. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Height 24 / 32 / 40px. |
| `disabled / required / id / aria-*` | `—` | — | Passed by Field when wrapped in <Field>. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### DateTimePicker

```tsx
function DateTimeHero() {
  const [start, setStart] = useState<Date | null>(null);
  return (
    <div className="flex w-80 flex-col gap-2">
      <Field label="Meeting starts">
        <DateTimePicker value={start} onValueChange={setStart} minDate={new Date()} timeIncrement={15} clearable />
      </Field>
      <span className="text-caption1 text-foreground-3">{start ? start.toISOString() : "Not scheduled"}</span>
    </div>
  );
}
```

### 24- / 12-hour

hourCycle overrides the cycle from the locale.

```tsx
function DateTimeCycle() {
  return (
    <div className="flex w-80 flex-col gap-3">
      <Field label="Departure (24-hour)">
        <DateTimePicker hourCycle="h23" defaultValue={new Date(2026, 10, 20, 18, 45)} />
      </Field>
      <Field label="Check-in (12-hour)">
        <DateTimePicker hourCycle="h12" defaultValue={new Date(2026, 10, 20, 14, 0)} />
      </Field>
    </div>
  );
}
```
