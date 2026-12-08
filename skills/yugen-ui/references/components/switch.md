# Switch

Switch turns a setting on or off, taking effect immediately.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/switch

Use it for system or app settings that don't need a Save button.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Switch } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Switch } from "@/components/ui";
```

## Do

- The label names what gets turned on, not the action (“Wi-Fi”, not “Turn on Wi-Fi”).

## Don't

- Don't use Switch in a form that has a Submit button. Use Checkbox.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Label. |
| `checked / defaultChecked` | `boolean` | — | Controlled / uncontrolled. |
| `onCheckedChange` | `(checked: boolean) => void` | — | Called when the value changes. |
| `name / value / required / form` | `string / string / boolean / string` | — | Attributes of the native <input>: the value goes with the form, FormData and autofill. ref points to HTMLInputElement (type="checkbox" role="switch"). |
| `labelPosition` | `"after" \| "before"` | `"after"` | Label position. |
| `material` | `"glass"` | — | Yugen Labs — the thumb turns to glass and stretches while pressed. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Switch

```tsx
<Switch label="Notifications" defaultChecked />
```

### States

off, on, disabled.

```tsx
<Switch label="Off" />
<Switch label="On" defaultChecked />
<Switch label="Disabled" disabled />
<Switch label="Disabled on" disabled defaultChecked />
```

### Label before

Suits settings lists aligned to the right.

```tsx
<Switch label="Airplane mode" labelPosition="before" />
```

### Glass (Yugen Labs)

Press and hold: the thumb turns to glass and stretches, like a switch on a glass bar.

```tsx
<Switch label="Wi-Fi" material="glass" defaultChecked />
```
