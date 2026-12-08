# Label

Label names a control so people know what to enter or choose.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/label

Label has three sizes, two weights, a * marker for required fields and a disabled state. Field already renders a label, so use Label on its own only when you build the form layout yourself.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Label } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Label } from "@/components/ui";
```

## Do

- Keep labels short and use sentence case.
- Always link the label to its control with htmlFor (or use Field).
- Mark required fields with required instead of writing “(required)”.

## Don't

- Don't use Label as a section heading. Use the subtitle style from the type ramp.
- Don't end a label with a colon.
- Don't give labels the brand color.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Font size 12 / 14 / 16px (large is semibold by default). |
| `weight` | `"regular" \| "semibold"` | — | Font weight; follows size by default. |
| `required` | `boolean \| ReactNode` | — | Shows a danger-colored * (or a custom marker). |
| `disabled` | `boolean` | — | Text in foreground-disabled. |
| `htmlFor` | `string` | — | id of the labeled control. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Label

```tsx
<div className="flex flex-col gap-2">
  <Label>Display name</Label>
  <Label weight="semibold">Contact details</Label>
  <Label required>Work email</Label>
</div>
```

### Size

small (12px), medium (14px, default), large (16px semibold).

```tsx
<Label size="small">Small</Label>
<Label size="medium">Medium</Label>
<Label size="large">Large</Label>
```

### Required & disabled

required adds a danger-colored *; disabled dims the label.

```tsx
<Label required>Full name</Label>
<Label disabled>Referral code</Label>
<Label required disabled>Required but locked</Label>
```

### Linked to an input

Link them with htmlFor + id (useId) so clicking the label focuses the input.

```tsx
const id = useId();

<div className="flex w-72 flex-col gap-1">
  <Label htmlFor={id} required>Phone number</Label>
  <Input id={id} type="tel" placeholder="(555) 123-4567" />
</div>
```
