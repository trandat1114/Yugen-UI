# Input

Input lets people enter and edit a single line of text.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/input

Input has Field built in: label, required marker, hint and validation message. On focus, a brand-colored bar grows from the middle of the bottom edge.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Input } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Input } from "@/components/ui";
```

## Do

- Always show a visible label.
- Use hint for the expected format (e.g. DD/MM/YYYY).
- Mark required fields with required.

## Don't

- Don't use a placeholder in place of a label.
- Don't show vague errors such as “Invalid”.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | — | Label linked to the input through htmlFor. |
| `appearance` | `"outline" \| "underline" \| "filled-darker" \| "filled-lighter" \| "glass"` | `"outline"` | Input style. glass (Yugen Labs): a rounded field inside a glass bar. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Height 24 / 32 / 40px. |
| `validationState` | `"none" \| "error" \| "warning" \| "success"` | `"none"` | Validation state. |
| `validationMessage` | `ReactNode` | — | Message shown with validationState. |
| `hint` | `ReactNode` | — | Hint below the input. |
| `contentBefore / contentAfter` | `ReactNode` | — | Content inside the input, before or after the text. |
| `rootClassName` | `string` | — | Class for the outer Field wrapper (set the width here). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Input

```tsx
<Input
  label="Work email"
  placeholder="name@company.com"
  hint="We'll send a verification link to this address."
  rootClassName="w-80"
/>
```

### Appearance

outline (default), underline, filled-darker, filled-lighter.

```tsx
<Input placeholder="Outline" />
<Input appearance="underline" placeholder="Underline" />
<Input appearance="filled-darker" placeholder="Filled darker" />
<Input appearance="filled-lighter" placeholder="Filled lighter" />
```

### Validation

validationState + validationMessage. An error should always say how to fix it.

```tsx
<Input
  label="Password"
  type="password"
  required
  defaultValue="123"
  validationState="error"
  validationMessage="Password must be at least 8 characters."
  rootClassName="w-64"
/>
<Input
  label="Username"
  defaultValue="alex.chen"
  validationState="success"
  validationMessage="This username is available."
  rootClassName="w-64"
/>
```

### Content before / after

An icon or unit inside the input.

```tsx
<Input contentBefore={<Search20Regular />} placeholder="Search" rootClassName="w-64" />
<Input contentBefore={<Person20Regular />} contentAfter={<span className="text-caption1">@company.com</span>} placeholder="name" rootClassName="w-64" />
```

### Size & disabled

small (24px), medium (32px), large (40px).

```tsx
<Input size="small" placeholder="Small" rootClassName="w-40" />
<Input size="medium" placeholder="Medium" rootClassName="w-40" />
<Input size="large" placeholder="Large" rootClassName="w-40" />
<Input disabled placeholder="Disabled" rootClassName="w-40" />
```
