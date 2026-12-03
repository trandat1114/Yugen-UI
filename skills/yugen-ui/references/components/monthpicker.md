# MonthPicker · YearPicker

MonthPicker and YearPicker pick a month or a year, with the same field and keyboard as DatePicker.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/monthpicker

The popover shows a grid of the 12 months of a year (MonthPicker) or 12 years (YearPicker). The keyboard works like the day calendar: arrows move, Home / End go to the start / end of the row, PageUp / PageDown go to the previous / next year (or 12 years), Enter picks; opening the popover focuses the selected cell. The value is a `Date`: the 1st of the month, or January 1 of the year. minDate / maxDate dim cells out of range. Shown in the YugenProvider `locale` ("November 2026" in en-US); change it with `formatDate`. Needs no react-day-picker: import from `yugen-ui`.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { MonthPicker, YearPicker } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { MonthPicker, YearPicker } from "@/components/ui";
```

## Do

- Use MonthPicker when the day doesn't matter (card expiry, reporting period, pay month).
- Set minDate / maxDate instead of checking after selection.

## Don't

- Don't use YearPicker for a birth year across many decades if typing is faster; a number field may fit better.
- Don't read the day (getDate) of the value; it is always the 1st.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | `Date \| null` | — | Selected month (the 1st) or year (January 1). |
| `onValueChange` | `(date: Date \| null) => void` | — | Called when a value is picked or cleared; null when cleared. |
| `minDate / maxDate` | `Date` | — | Earliest and latest month / year that can be picked. |
| `formatDate` | `(date: Date) => string` | — | Display format; defaults to month + year (MonthPicker) or year (YearPicker) in the locale. |
| `placeholder` | `string` | `"Select a month…" / "Select a year…"` | Text when nothing is selected. |
| `clearable` | `boolean` | `false` | Shows a clear button when there is a value. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Height 24 / 32 / 40px. |
| `disabled / required / id / aria-*` | `—` | — | Passed by Field when wrapped in <Field>. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### MonthPicker · YearPicker

```tsx
function MonthHero() {
  const [expiry, setExpiry] = useState<Date | null>(null);
  const now = new Date();
  return (
    <Field label="Card expiry" className="w-72">
      <MonthPicker
        value={expiry}
        onValueChange={setExpiry}
        minDate={new Date(now.getFullYear(), now.getMonth(), 1)}
        maxDate={new Date(now.getFullYear() + 10, 11, 1)}
      />
    </Field>
  );
}
```

### YearPicker

maxDate is this year; clearable adds a clear button.

```tsx
function YearDemo() {
  const [year, setYear] = useState<Date | null>(new Date(2020, 0, 1));
  return (
    <div className="flex w-72 flex-col gap-2">
      <Field label="Graduation year">
        <YearPicker value={year} onValueChange={setYear} maxDate={new Date()} clearable />
      </Field>
      <span className="text-caption1 text-foreground-3">{year ? `Year ${year.getFullYear()}` : "No year selected"}</span>
    </div>
  );
}
```

### Report month, size & disabled

Same sizes and states as DatePicker.

```tsx
function MonthReport() {
  return (
    <div className="flex w-72 flex-col gap-3">
      <Field label="Report month">
        <MonthPicker defaultValue={new Date(2026, 9, 1)} clearable />
      </Field>
      <MonthPicker size="small" aria-label="Month (small)" />
      <MonthPicker disabled aria-label="Month (disabled)" defaultValue={new Date(2026, 0, 1)} />
    </div>
  );
}
```
