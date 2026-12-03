# Textarea

Textarea lets people enter and edit longer, multi-line text.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/textarea

Textarea shares Input's look: a stroke-accessible bottom border and a brand bar that grows from the middle on focus. Put it in a Field for a label, hint and validation; set resize to let people drag it larger.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Textarea, Field } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Textarea, Field } from "@/components/ui";
```

## Do

- Use it for content that can run longer than one line (descriptions, feedback, notes).
- Allow vertical resize when the length of the content is hard to predict.
- State the character limit in hint, if there is one.

## Don't

- Don't use Textarea for single-line data such as a name or email. Use Input.
- Don't make a Textarea so short that people have to scroll right away.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `appearance` | `"outline" \| "filled-darker" \| "filled-lighter"` | `"outline"` | Input style. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Font size, padding and minimum height 40 / 52 / 64px. |
| `resize` | `"none" \| "vertical" \| "horizontal" \| "both"` | `"none"` | Directions people can resize it in. |
| `className` | `string` | — | Class for the outer wrapper (set the width here). |
| `textareaClassName` | `string` | — | Class for the textarea element itself. |
| `value, onChange, rows…` | `TextareaHTMLAttributes` | — | Native textarea attributes. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Textarea

```tsx
<Field label="Describe the issue" hint="List the steps to reproduce it." className="w-80">
  <Textarea placeholder="Add a description…" />
</Field>
```

### Appearance

outline (default), filled-darker, filled-lighter. Use the filled styles on a contrasting colored background.

```tsx
<div className="grid gap-3 rounded-xlarge bg-background-1 p-4">
  <Textarea placeholder="Outline" className="w-64" />
  <Textarea appearance="filled-darker" placeholder="Filled darker" className="w-64" />
  <Textarea appearance="filled-lighter" placeholder="Filled lighter" className="w-64" />
</div>
```

### Size

small, medium, large. Changes the font size, padding and minimum height.

```tsx
<Textarea size="small" placeholder="Small" className="w-56" />
<Textarea size="medium" placeholder="Medium" className="w-56" />
<Textarea size="large" placeholder="Large" className="w-56" />
```

### Resize

none (default), vertical, horizontal, both.

```tsx
<Textarea resize="vertical" placeholder="Resizes vertically" className="w-64" />
<Textarea resize="both" placeholder="Resizes in both directions" />
```

### Validation & disabled

Field passes aria-invalid / disabled down to the Textarea.

```tsx
<Field label="Notes" required validationState="error" validationMessage="Notes can't be empty." className="w-64">
  <Textarea />
</Field>
<Field label="System notes" disabled className="w-64">
  <Textarea defaultValue="Read only" />
</Field>
```
