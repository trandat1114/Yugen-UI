# TimePicker

TimePicker is a combobox-style input for picking a time from a list or typing it freely.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/timepicker

The list holds times `increment` minutes apart between `startHour` and `endHour`. Type "9", "930", "9h30", "21:15" or "9:30 PM", then press Enter or leave the field to confirm; while you type, the list highlights the nearest time. `onTimeChange(event, { selectedTime, selectedTimeText, errorType })` reports "invalid-input" / "out-of-start-bound" / "out-of-end-bound" so you can show the error through `<Field>`. The default hour cycle follows `locale` (vi-VN → 24-hour). Shares the input shell (`fieldAppearanceClass`) and the options with Combobox.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { TimePicker, Field, formatTime, parseTimeString, getTimesInRange } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { TimePicker, Field, formatTime, parseTimeString, getTimesInRange } from "@/components/ui";
```

## Do

- Wrap it in `<Field>` and show a message based on the `errorType` from onTimeChange.
- Pick an increment (15 / 30 minutes) that keeps the list short; other times can still be typed.
- Set startHour / endHour or minTime / maxTime instead of checking the value yourself after selection.

## Don't

- Don't use TimePicker for durations ("2 hours 30 minutes"). Use SpinButton.
- Don't format times differently from one screen to another. Use hourCycle / locale.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | `Date \| null` | — | Selected time (controlled / uncontrolled). |
| `onTimeChange` | `(event, { selectedTime, selectedTimeText, errorType? }) => void` | — | Called when an option is picked or typed text is confirmed (Enter / leaving the field). |
| `onValueChange` | `(value: Date \| null) => void` | — | Called when the selected time changes; null when the field is cleared or the typed text is invalid. |
| `increment` | `number` | `30` | Step between options (minutes). |
| `startHour / endHour` | `number` | `0 / 24` | First hour (included) and last hour (excluded). |
| `minTime / maxTime` | `Date` | — | Earliest / latest time (included, time part only). |
| `hourCycle` | `"h23" \| "h12"` | `from locale` | 24-hour, or 12-hour with day period labels. |
| `locale` | `string` | `"vi-VN"` | Sets the default hourCycle and the SA/CH, AM/PM labels. |
| `dateAnchor` | `Date` | `date of value / today` | Date the returned time is set on. |
| `formatDateToTimeString` | `(date: Date) => string` | — | Custom display format. |
| `appearance` | `"outline" \| "underline" \| "filled-darker" \| "filled-lighter"` | `"outline"` | Input shell style. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Height 24 / 32 / 40px. |
| `disabled / required / id / aria-*` | `—` | — | Passed by Field when wrapped in <Field>. |
| `formatTime / parseTimeString / getTimesInRange / getTimeBoundsError` | `helper` | — | Pure functions to format a time, parse typed text, generate the time list and check the bounds. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### TimePicker

```tsx
const TIME_ERRORS: Record<TimeSelectionErrorType, string> = {
  "invalid-input": "Couldn't read that time. Try 9, 930, 9:30 PM or 21:15.",
  "out-of-start-bound": "That's earlier than allowed.",
  "out-of-end-bound": "That's later than allowed.",
};

function TimePickerDemo() {
  const [time, setTime] = useState<Date | null>(null);
  const [error, setError] = useState<TimeSelectionErrorType>();
  return (
    <div className="flex w-72 flex-col gap-2">
      <Field
        label="Meeting time"
        hint="Type 9, 930, 9:30 PM or 21:15, or pick from the list"
        validationState={error ? "error" : "none"}
        validationMessage={error ? TIME_ERRORS[error] : undefined}
      >
        <TimePicker
          value={time}
          onTimeChange={(_, data) => {
            setTime(data.selectedTime);
            setError(data.errorType);
          }}
        />
      </Field>
      <span className="text-caption1 text-foreground-3">{time ? `Selected ${formatTime(time)}` : "No time selected"}</span>
    </div>
  );
}
```

### Working hours, 15-minute steps

startHour / endHour (endHour excluded) limit the list; typing "7" or "19:00" reports an out-of-range error.

Shared setup used by the example:

```tsx
const TIME_ERRORS: Record<TimeSelectionErrorType, string> = {
  "invalid-input": "Couldn't read that time. Try 9, 930, 9:30 PM or 21:15.",
  "out-of-start-bound": "That's earlier than allowed.",
  "out-of-end-bound": "That's later than allowed.",
};
```

```tsx
function WorkHoursDemo() {
  const [error, setError] = useState<TimeSelectionErrorType>();
  return (
    <Field
      label="Appointment (8 AM – 6 PM)"
      required
      validationState={error ? "error" : "none"}
      validationMessage={error ? TIME_ERRORS[error] : undefined}
      className="w-72"
    >
      <TimePicker startHour={8} endHour={18} increment={15} onTimeChange={(_, data) => setError(data.errorType)} />
    </Field>
  );
}
```

### minTime / maxTime & dateAnchor

Only the time part is compared; the returned time is set on the date of dateAnchor.

Shared setup used by the example:

```tsx
const TIME_ERRORS: Record<TimeSelectionErrorType, string> = {
  "invalid-input": "Couldn't read that time. Try 9, 930, 9:30 PM or 21:15.",
  "out-of-start-bound": "That's earlier than allowed.",
  "out-of-end-bound": "That's later than allowed.",
};
```

```tsx
function MinMaxDemo() {
  const [error, setError] = useState<TimeSelectionErrorType>();
  const day = new Date(2026, 9, 20);
  return (
    <Field
      label="Afternoon pickup, Oct 20"
      hint="Between 1:30 PM and 5:00 PM"
      validationState={error ? "error" : "none"}
      validationMessage={error ? TIME_ERRORS[error] : undefined}
      className="w-72"
    >
      <TimePicker
        dateAnchor={day}
        minTime={new Date(2026, 9, 20, 13, 30)}
        maxTime={new Date(2026, 9, 20, 17, 0)}
        onTimeChange={(_, data) => setError(data.errorType)}
      />
    </Field>
  );
}
```

### 12-hour (SA / CH, AM / PM)

hourCycle="h12" uses the locale's day period labels; locale="en-US" defaults to 12-hour.

```tsx
<div className="flex w-72 flex-col gap-3">
  <TimePicker locale="vi-VN" lang="vi" hourCycle="h12" aria-label="Giờ (12 giờ, vi-VN)" defaultValue={new Date(2026, 0, 1, 14, 30)} />
  <TimePicker locale="en-US" aria-label="Time (en-US)" defaultValue={new Date(2026, 0, 1, 9, 0)} />
</div>
```

### Size, appearance & disabled

small 24px, medium 32px, large 40px; appearance as in Input / Combobox.

```tsx
<div className="flex w-64 flex-col gap-3">
  <TimePicker size="small" aria-label="Time (small)" />
  <TimePicker appearance="underline" aria-label="Time (underline)" />
  <TimePicker appearance="filled-darker" size="large" aria-label="Time (filled-darker, large)" />
  <TimePicker disabled aria-label="Time (disabled)" defaultValue={new Date(2026, 0, 1, 8, 0)} />
</div>
```
