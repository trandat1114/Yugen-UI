# Slider

Slider picks a value (or a range) along a continuous track by dragging the thumb.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/slider

Use it when a rough sense of the value matters more than the exact number (volume, brightness). Keyboard: arrow keys, Home/End, PageUp/PageDown.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Slider } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Slider } from "@/components/ui";
```

## Do

- Always provide a label or aria-label.
- Show the value (showValue) when the number means something to people.

## Don't

- Don't use Slider when people need to enter an exact number. Use SpinButton.
- Don't use it for a wide range with small steps (hard to drag precisely).

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | `number[]` | — | One item = one thumb, two items = a range. |
| `onValueChange` | `(value: number[]) => void` | — | Called while dragging. |
| `min / max / step` | `number` | `0 / 100 / 1` | Range and step. |
| `size` | `"small" \| "medium"` | `"medium"` | Thumb 16 / 20px. |
| `label / showValue` | `ReactNode / boolean` | — | Label and value shown above the track. |
| `rootClassName` | `string` | — | Class for the outer wrapper (set the width here). |
| `material` | `"glass"` | — | Yugen Labs — the thumb turns to glass and grows while pressed or dragged. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Slider

```tsx
<Slider label="Brightness" showValue defaultValue={[70]} rootClassName="w-72" />
```

### With icon & value

Controlled with value / onValueChange.

```tsx
const [volume, setVolume] = useState([60]);

<div className="flex w-72 items-center gap-2">
  <Speaker220Regular />
  <Slider aria-label="Volume" value={volume} onValueChange={setVolume} />
  <span className="w-8 text-end">{volume[0]}</span>
</div>
```

### Range & step

Two thumbs select a range; step makes the thumbs move in increments.

```tsx
<Slider label="Price range ($)" showValue defaultValue={[20, 60]} step={5} rootClassName="w-72" />
```

### Size & disabled

small, medium (default).

```tsx
<Slider size="small" aria-label="Small" defaultValue={[40]} rootClassName="w-56" />
<Slider aria-label="Medium" defaultValue={[40]} rootClassName="w-56" />
<Slider aria-label="Disabled" defaultValue={[40]} disabled rootClassName="w-56" />
```

### Glass (Yugen Labs)

Press or drag: the thumb turns to glass and grows, so the track shows through it.

```tsx
<Slider label="Volume" material="glass" defaultValue={[60]} rootClassName="w-72" />
```
