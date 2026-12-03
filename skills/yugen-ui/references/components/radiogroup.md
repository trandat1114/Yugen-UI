# RadioGroup

RadioGroup lets people choose exactly one option from a mutually exclusive set.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/radiogroup

A 16px circle with a stroke-accessible border; when selected, the border turns brand and a 10px brand dot appears. Unselected labels use foreground-3 and get darker on hover and when selected. Tab into the group, then use the arrow keys to change the selection.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { RadioGroup, Radio } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { RadioGroup, Radio } from "@/components/ui";
```

## Do

- Use it for 2–7 mutually exclusive options that people need to see all at once.
- Preselect the safest or most common option when it makes sense.
- Stack options vertically when labels are long; lay them out horizontally only when labels are very short.

## Don't

- Don't use it for a single on/off choice. Use Checkbox or Switch.
- Don't use it when there are too many options. Use Dropdown or Combobox.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `"vertical" \| "horizontal" \| "horizontal-stacked"` | `"vertical"` | Group layout. |
| `value / defaultValue` | `string` | — | Selected value. |
| `onValueChange` | `(value: string) => void` | — | Called when the selection changes. |
| `disabled / required / name / form` | `boolean / string` | — | Apply to the whole group. Each Radio is a native <input type="radio"> sharing the name (generated when not set): arrow keys select the next one, the value goes with the form. A Radio's ref points to HTMLInputElement. |
| `Radio.value` | `string` | — | Value of the option. |
| `Radio.label` | `ReactNode` | — | Clickable label. |
| `Radio.disabled` | `boolean` | — | Disables this option only. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### RadioGroup

```tsx
<RadioGroup defaultValue="email" aria-label="Notification channel">
  <Radio value="email" label="Email" />
  <Radio value="sms" label="Text message" />
  <Radio value="push" label="Push notification" />
</RadioGroup>
```

### Horizontal layout

layout="horizontal" when there are only a few short options.

```tsx
<RadioGroup layout="horizontal" defaultValue="m" aria-label="Shirt size">
  <Radio value="s" label="S" />
  <Radio value="m" label="M" />
  <Radio value="l" label="L" />
  <Radio value="xl" label="XL" />
</RadioGroup>
```

### Horizontal, labels below

layout="horizontal-stacked", suited to rating scales.

```tsx
<RadioGroup layout="horizontal-stacked" defaultValue="3" aria-label="Satisfaction">
  <Radio value="1" label="Very poor" />
  <Radio value="2" label="Poor" />
  <Radio value="3" label="Okay" />
  <Radio value="4" label="Good" />
  <Radio value="5" label="Very good" />
</RadioGroup>
```

### Disabled

Disable a single option or the whole group.

```tsx
<RadioGroup defaultValue="standard" aria-label="Delivery">
  <Radio value="standard" label="Standard" />
  <Radio value="express" label="Express (paused)" disabled />
</RadioGroup>
<RadioGroup defaultValue="a" disabled aria-label="Locked group">
  <Radio value="a" label="Selected" />
  <Radio value="b" label="Not selected" />
</RadioGroup>
```

### Controlled + Label

Name the group with Label + aria-labelledby.

```tsx
const labelId = useId();
const [plan, setPlan] = useState("monthly");

<div className="flex flex-col gap-1">
  <Label id={labelId}>Billing cycle</Label>
  <RadioGroup aria-labelledby={labelId} value={plan} onValueChange={setPlan}>
    <Radio value="monthly" label="Monthly" />
    <Radio value="yearly" label="Yearly (save 20%)" />
  </RadioGroup>
  <span className="text-caption1 text-foreground-3">Value: {plan}</span>
</div>
```
