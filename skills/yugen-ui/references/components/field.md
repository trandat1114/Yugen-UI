# Field

Field wraps an input control with its label, required marker, hint and validation message.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/field

Field generates an id, links the label to the control and sets aria-describedby / aria-invalid. Pass an element (Textarea, Select…) or, for controls that don't take an id directly, a render prop (props) => <Control {...props} />.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Field } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Field } from "@/components/ui";
```

## Do

- Put every input control in a Field (or give it its own label).
- Make validationMessage say how to fix the error.

## Don't

- Don't use a placeholder in place of a label.
- Don't nest a Field inside a Field.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Label, linked to the control through htmlFor. |
| `required` | `boolean` | — | Shows a red * and passes required down to the control. |
| `hint` | `ReactNode` | — | Hint below the control. |
| `validationState` | `"none" \| "error" \| "warning" \| "success"` | `"none"` | Validation state. Inside Form or HookForm, leave it out and Field shows its control's error by name. |
| `validationMessage` | `ReactNode` | — | Message with a status icon. |
| `name` | `string` | — | Name of the control whose error Field shows inside Form or HookForm. Default: the child control's name. When set, it is also passed to the control. |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Label layout. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Label size. |
| `children` | `ReactElement \| (props) => ReactNode` | — | The control, or a render prop that receives id and aria-* props. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Field

```tsx
<Field label="Description" hint="Up to 200 characters." required className="w-80">
  <Textarea placeholder="Write a short bio…" />
</Field>
```

### Validation

validationState error / warning / success with a validationMessage that shows an icon.

```tsx
<Field label="Domain" validationState="error" validationMessage="This domain is already taken." className="w-64">
  <Select defaultValue="yugen">
    <option value="yugen">yugen.dev</option>
    <option value="sakura">sakura.dev</option>
  </Select>
</Field>
<Field label="Password" validationState="success" validationMessage="Strong password." className="w-64">
  <Textarea defaultValue="••••••••••••" rows={1} />
</Field>
```

### Horizontal

Label on the left, control on the right. Use it for wide settings forms.

```tsx
<Field label="Full name" orientation="horizontal" className="w-96">
  <Textarea rows={1} placeholder="Alex Chen" />
</Field>
```

### Render-prop

For controls that need to receive props their own way (RadioGroup, custom components…).

```tsx
<Field label="Plan" hint="You can change this at any time." className="w-72">
  {(props) => (
    <RadioGroup {...props} defaultValue="pro">
      <Radio value="free" label="Free" />
      <Radio value="pro" label="Pro" />
    </RadioGroup>
  )}
</Field>
```
