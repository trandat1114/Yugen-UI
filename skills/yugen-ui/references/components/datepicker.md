# DatePicker

DatePicker is a Fluent-style input that opens a Calendar in a popover to pick a date, shown as dd/MM/yyyy.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/datepicker

The trigger shares Input's border style (accessible bottom border, brand bar on focus), with a calendar icon on the right and an optional clear button (clearable). Put it in a `<Field>` for a label, hint and error message. DateRangePicker picks a date range and shows two months side by side. Import them from `yugen-ui/dates` and install react-day-picker, an optional peer dependency: `npm i react-day-picker`.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { DatePicker, DateRangePicker } from "yugen-ui/dates";
import { Field } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { DatePicker, DateRangePicker } from "@/components/ui/dates";
import { Field } from "@/components/ui";
```

## Do

- Always provide a label (Field label or aria-label) and a format hint when needed.
- Use minDate / maxDate to block invalid dates.
- Turn on clearable for optional fields.

## Don't

- Don't use DatePicker for dates far from today (birth dates) without a quick way to jump between years.
- Don't format dates differently from one screen to another. Keep dd/MM/yyyy.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | `Date \| null` | — | Selected date (controlled / uncontrolled). |
| `onValueChange` | `(date: Date \| null) => void` | — | Called when a date is picked or cleared (null). The old name onSelectDate is deprecated (removed in 1.0). |
| `placeholder` | `string` | `"Select a date…"` | Text shown when the field is empty. |
| `clearable` | `boolean` | `false` | Shows a clear button when there is a value. |
| `minDate / maxDate` | `Date` | — | Range of dates that can be picked. |
| `formatDate` | `(date: Date) => string` | `dd/MM/yyyy` | Display format. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Height 24 / 32 / 40px. |
| `disabled / required / id / aria-*` | `—` | — | Passed automatically by Field when wrapped in <Field>. |
| `DateRangePicker.value / onValueChange` | `DateRange \| null / (range: DateRange \| null) => void` | — | Range { from, to }; numberOfMonths defaults to 2. The old name onSelectRange is deprecated (removed in 1.0). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### DatePicker

```tsx
function DatePickerDemo() {
  const [date, setDate] = useState<Date | null>(null);
  return (
    <Field label="Start date" hint="Leave it empty if the date isn't set yet." className="w-72">
      <DatePicker value={date} onValueChange={setDate} clearable />
    </Field>
  );
}
```

### Date limits & validation

minDate disables the days before today; Field shows the error / success message.

```tsx
function DeliveryDateDemo() {
  const [date, setDate] = useState<Date | null>(null);
  return (
    <Field
      label="Delivery date"
      required
      validationState={date ? "success" : "error"}
      validationMessage={date ? "We can deliver on this day." : "Pick a delivery date (today or later)."}
      className="w-72"
    >
      <DatePicker value={date} onValueChange={setDate} minDate={new Date()} />
    </Field>
  );
}
```

### Date range

DateRangePicker: the popover closes once both the start and end dates are picked.

```tsx
<Field label="Time off" className="w-80">
  <DateRangePicker clearable />
</Field>
```

### Size & disabled

small 24px, medium 32px, large 40px.

```tsx
<div className="flex w-64 flex-col gap-3">
  <DatePicker size="small" aria-label="Date (small)" />
  <DatePicker aria-label="Date (medium)" />
  <DatePicker size="large" aria-label="Date (large)" />
  <DatePicker disabled aria-label="Date (disabled)" defaultValue={new Date(2026, 0, 1)} />
</div>
```
