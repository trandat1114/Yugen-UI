# Calendar

Calendar shows a monthly grid of days to pick a single date, several dates or a date range.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/calendar

Built on react-day-picker v10 with a Fluent look: 32px day cells with a 4px radius, today in bold brand text with an underline, selected days on a brand background, days inside a range tinted with brand-background-2. Month names, weekday names and the first day of the week follow `messages.calendar.locale` (en-US by default); for Vietnamese, `messages={{ ...messagesVi, calendar: calendarMessagesVi }}`. Import it from `yugen-ui/dates` and install react-day-picker, an optional peer dependency: `npm i react-day-picker`.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Calendar } from "yugen-ui/dates";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Calendar } from "@/components/ui/dates";
```

## Do

- Use Calendar on its own when the calendar is the main content (booking, picking time off).
- Disable invalid days with disabled instead of reporting an error after the pick.

## Don't

- Don't use Calendar for birth dates far from today. Allow typing or use a year dropdown (captionLayout="dropdown").
- Don't show more than 2 months side by side on narrow screens.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` | `"single" \| "multiple" \| "range"` | — | Selection mode. |
| `selected / onSelect` | `Date \| Date[] \| DateRange` | — | Value, depending on mode. |
| `required` | `boolean` | `false` | Clicking the selected day again keeps it selected. |
| `min / max` | `number` | — | Fewest / most days (multiple), nights (range). |
| `disabled / hidden` | `CalendarMatcher \| CalendarMatcher[]` | — | Disabled / hidden days: Date, Date[], DateRange, { before }, { after }, { dayOfWeek }, a (date) => boolean function. |
| `modifiers / modifiersClassNames` | `Record<string, CalendarMatcher> / Record<string, string>` | — | Named day groups and a class per group, e.g. { booked: [...] } and { booked: "line-through" }. |
| `month / defaultMonth / onMonthChange` | `Date / Date / (month: Date) => void` | — | The month shown. |
| `startMonth / endMonth` | `Date` | — | Limits of month navigation. |
| `numberOfMonths` | `number` | `1` | Number of months shown. |
| `captionLayout` | `"label" \| "dropdown" \| "dropdown-months" \| "dropdown-years"` | `"label"` | Month title or month / year dropdowns. |
| `showOutsideDays` | `boolean` | `true` | Shows days of the previous / next month (foreground-4). |
| `weekStartsOn` | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6` | — | First day of the week (0 = Sunday); defaults to the locale's. |
| `locale` | `CalendarLocale` | — | A date-fns locale, imported from react-day-picker/locale; defaults to messages.calendar.locale. |
| `timeZone` | `string` | — | IANA time zone, e.g. "Asia/Ho_Chi_Minh". |
| `excludeDisabled / resetOnSelect` | `boolean` | — | range: never span a disabled day / a click after a complete range starts a new one. |
| `navLayout / hideNavigation / disableNavigation / pagedNavigation / reverseMonths / reverseYears` | `"around" \| "after" / boolean` | — | Where the month navigation buttons go and how they behave. |
| `fixedWeeks / showWeekNumber / ISOWeek / firstWeekContainsDate / hideWeekdays / today` | `boolean / 1 \| 4 / Date` | — | Day grid: always six weeks, week numbers, ISO weeks, first week of the year, hidden weekday names, the day marked as today. |
| `autoFocus / footer / dir / role / id / title / lang` | `boolean / ReactNode / string` | — | Focus on mount, calendar footer, reading direction and HTML attributes. |
| `classNames / components / formatters / labels` | `react-day-picker` | — | Deprecated: react-day-picker props, still forwarded with a development warning, removed in 1.0 (#371). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Calendar

```tsx
function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="rounded-medium bg-background-1 p-2 shadow-4"
    />
  );
}
```

### Range selection

mode="range": the first and last days get a brand background, the days between a brand tint.

```tsx
function CalendarRangeDemo() {
  const [range, setRange] = useState<DateRange | undefined>(() => {
    const from = new Date();
    const to = new Date();
    to.setDate(from.getDate() + 4);
    return { from, to };
  });
  return <Calendar mode="range" selected={range} onSelect={setRange} />;
}
```

### Multiple days & disabled days

mode="multiple"; disabled={{ dayOfWeek: [0, 6] }} disables weekends.

```tsx
function CalendarMultipleDemo() {
  const [days, setDays] = useState<Date[] | undefined>([]);
  return (
    <div className="flex flex-col items-center gap-2">
      <Calendar mode="multiple" selected={days} onSelect={setDays} disabled={{ dayOfWeek: [0, 6] }} />
      <span className="text-caption1 text-foreground-3">Workdays selected: {days?.length ?? 0}</span>
    </div>
  );
}
```
