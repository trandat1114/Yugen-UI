# SpinButton

SpinButton lets people type a number and step it up or down with buttons or the keyboard.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/spinbutton

Two stacked arrow buttons on the right (press and hold to repeat). Keyboard: ↑/↓ by step, PageUp/PageDown by stepPage, Home/End to min/max, Enter to commit a typed number. The value is always clamped to [min, max].

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { SpinButton } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { SpinButton } from "@/components/ui";
```

## Do

- Use it for small numbers that change in small steps (quantity, number of guests, font size).
- Always set a sensible min/max to rule out meaningless values.
- Show the unit with formatValue rather than in the label, where that fits.

## Don't

- Don't use it for large numbers or values that don't change in steps (phone numbers, postal codes). Use Input.
- Don't use it when the relative value matters more than the exact number. Use Slider.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | `number \| null` | — | Numeric value (null = empty). |
| `onValueChange` | `(value: number \| null) => void` | — | Called when the value changes. |
| `min / max` | `number` | — | Limits; the matching button is disabled at the limit. |
| `step / stepPage` | `number` | `1 / step × 10` | Step for ↑↓ and for PageUp/PageDown. |
| `precision` | `number` | — | Number of decimal places (derived from step by default). |
| `displayValue` | `string` | — | Text shown instead of the number (controlled). |
| `formatValue / parseValue` | `(v: number) => string / (text: string) => number \| null` | — | Custom number formatting and parsing. |
| `appearance` | `"outline" \| "underline" \| "filled-darker" \| "filled-lighter"` | `"outline"` | Control style. |
| `size` | `"small" \| "medium"` | `"medium"` | Height 24 / 32px. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### SpinButton

```tsx
<Field label="Quantity" className="w-48">
  <SpinButton defaultValue={1} min={0} max={99} />
</Field>
```

### Decimal step

step={0.1}: the number of decimal places is derived from step.

```tsx
<SpinButton aria-label="Multiplier" defaultValue={1.5} step={0.1} min={0} max={5} className="w-40" />
```

### Display format

formatValue adds a unit; non-numeric characters are ignored while typing.

```tsx
<SpinButton aria-label="Discount" defaultValue={10} step={5} min={0} max={100} formatValue={(v) => v + "%"} className="w-40" />
```

### Controlled

value / onValueChange (null when the input is empty).

```tsx
const [guests, setGuests] = useState<number | null>(2);

<div className="flex flex-col gap-2">
  <SpinButton aria-label="Guests" value={guests} onValueChange={setGuests} min={1} max={10} className="w-40" />
  <span className="text-caption1 text-foreground-3">Room for {guests ?? 0} guests</span>
</div>
```

### Appearance, size & disabled

outline, underline, filled-darker, filled-lighter; size small / medium.

```tsx
<div className="grid w-48 gap-3 rounded-xlarge bg-background-1 p-4">
  <SpinButton aria-label="Outline" defaultValue={1} />
  <SpinButton appearance="underline" aria-label="Underline" defaultValue={2} />
  <SpinButton appearance="filled-darker" aria-label="Filled darker" defaultValue={3} />
  <SpinButton appearance="filled-lighter" aria-label="Filled lighter" defaultValue={3} />
  <SpinButton size="small" aria-label="Small" defaultValue={4} />
  <SpinButton disabled aria-label="Disabled" defaultValue={5} />
</div>
```
