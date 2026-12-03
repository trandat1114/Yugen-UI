# ToggleButton

ToggleButton has an on and an off state and turns an option on or off immediately.

- Category: Actions
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/togglebutton

Same appearance and size options as Button. When on, secondary gets a darker background, primary switches to a brand shade, outline gets a thicker border, and subtle / transparent color the icon and text brand. The icon can change with the state (icon → checkedIcon). Screen readers get the state from aria-pressed.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { ToggleButton } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { ToggleButton } from "@/components/ui";
```

## Do

- Use it for options that take effect immediately (pin, mute, bold).
- Switch to the Filled icon when on, for a stronger visual cue.
- Keep the label fixed and let aria-pressed describe the state.

## Don't

- Don't change the label with the state (“On” ↔ “Off”). It confuses screen reader users.
- Don't use it for settings that need saving or confirmation. Use Switch or Checkbox in a form.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `appearance` | `"secondary" \| "primary" \| "outline" \| "subtle" \| "transparent"` | `"secondary"` | Display style. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Height 24 / 32 / 40px. |
| `shape` | `"rounded" \| "circular" \| "square"` | `"rounded"` | Corner rounding. |
| `checked / defaultChecked` | `boolean` | — | On state (controlled / uncontrolled). |
| `onCheckedChange` | `(checked: boolean) => void` | — | Called when the button is clicked. |
| `icon / checkedIcon` | `ReactNode` | — | Icon when off / when on. |
| `iconPosition` | `"before" \| "after"` | `"before"` | Icon position. |
| `disabled` | `boolean` | — | Disables the button. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### ToggleButton

```tsx
<ToggleButton defaultChecked icon={<Star20Regular />} checkedIcon={<Star20Filled />}>
  Favorite
</ToggleButton>
```

### Appearance

The buttons below start in the on state. Click them to compare with the off state.

```tsx
<ToggleButton defaultChecked>Secondary</ToggleButton>
<ToggleButton appearance="primary" defaultChecked>Primary</ToggleButton>
<ToggleButton appearance="outline" defaultChecked>Outline</ToggleButton>
<ToggleButton appearance="subtle" defaultChecked icon={<Pin20Regular />} checkedIcon={<Pin20Filled />}>
  Subtle
</ToggleButton>
<ToggleButton appearance="transparent" defaultChecked>Transparent</ToggleButton>
```

### Controlled & icon swap

checked / onCheckedChange; the aria-label stays the same and aria-pressed conveys the state.

```tsx
const [muted, setMuted] = useState(false);

<div className="flex items-center gap-2">
  <ToggleButton
    checked={muted}
    onCheckedChange={setMuted}
    icon={<Mic20Regular />}
    checkedIcon={<MicOff20Regular />}
    aria-label="Mute"
  />
  <span className="text-body1 text-foreground-2">{muted ? "Muted" : "Mic on"}</span>
</div>
```

### Size & disabled

small, medium (default), large.

```tsx
<ToggleButton size="small" defaultChecked>Small</ToggleButton>
<ToggleButton size="medium" defaultChecked>Medium</ToggleButton>
<ToggleButton size="large" defaultChecked>Large</ToggleButton>
<ToggleButton disabled defaultChecked>Disabled</ToggleButton>
```
