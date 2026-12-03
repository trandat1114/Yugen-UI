# Checkbox

Checkbox lets people select one or more independent options from a set.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/checkbox

Supports an indeterminate state for a “select all” checkbox when only some of the child items are selected.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Checkbox } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Checkbox } from "@/components/ui";
```

## Do

- Stack checkbox lists vertically.
- Write the label to describe the checked state.

## Don't

- Don't use Checkbox for changes that take effect immediately. Use Switch.
- Don't use it for mutually exclusive options. Use RadioGroup.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Clickable label. |
| `checked / defaultChecked` | `boolean \| "indeterminate"` | — | Controlled / uncontrolled. |
| `onCheckedChange` | `(checked: boolean) => void` | — | Called when the value changes (a click or Space always gives a boolean). |
| `name / value / required / form` | `string / string / boolean / string` | — | Attributes of the native <input>: the value goes with the form, FormData and autofill. ref points to HTMLInputElement (type="checkbox"). |
| `size` | `"medium" \| "large"` | `"medium"` | Box size 16 / 20px. |
| `labelPosition` | `"after" \| "before"` | `"after"` | Label position. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Checkbox

```tsx
<Checkbox label="Keep me signed in" defaultChecked />
```

### States

unchecked, checked, indeterminate, disabled.

```tsx
<Checkbox label="Unchecked" />
<Checkbox label="Checked" defaultChecked />
<Checkbox label="Indeterminate" checked="indeterminate" />
<Checkbox label="Disabled" disabled />
```

### Size & label position

medium (16px), large (20px); label before or after.

```tsx
<Checkbox label="Large" size="large" defaultChecked />
<Checkbox label="Label before" labelPosition="before" />
```
