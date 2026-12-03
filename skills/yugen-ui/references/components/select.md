# Select

Select picks one value from a list using the browser's native select element.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/select

Select uses the native <select> element, so the list opens in the operating system's style. That works well on mobile and in simple forms. For options with icons, custom groups or the same look on every platform, use Dropdown.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Select, Field } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Select, Field } from "@/components/ui";
```

## Do

- Use it for short to medium lists of plain-text values.
- Prefer Select in mobile forms: the OS picker is easy to use.
- Order options in a meaningful way (alphabetically, by frequency or logically).

## Don't

- Don't use it when options need an icon, avatar or secondary text. Use Dropdown.
- Don't use it for very long lists that need search. Use Combobox.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `appearance` | `"outline" \| "underline" \| "filled-darker" \| "filled-lighter"` | `"outline"` | Control style. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Height 24 / 32 / 40px. |
| `className` | `string` | — | Class for the outer wrapper (set the width here). |
| `selectClassName` | `string` | — | Class for the select element itself. |
| `value, defaultValue, onChange, disabled…` | `SelectHTMLAttributes` | — | Native select attributes. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Select

```tsx
<Field label="Country" className="w-64">
  <Select defaultValue="us">
    <option value="us">United States</option>
    <option value="jp">Japan</option>
    <option value="kr">South Korea</option>
    <option value="sg">Singapore</option>
  </Select>
</Field>
```

### Appearance

outline (default), underline, filled-darker, filled-lighter.

```tsx
<div className="grid w-64 gap-3 rounded-xlarge bg-background-1 p-4">
  <Select aria-label="Outline"><option>Outline</option></Select>
  <Select appearance="underline" aria-label="Underline"><option>Underline</option></Select>
  <Select appearance="filled-darker" aria-label="Filled darker"><option>Filled darker</option></Select>
  <Select appearance="filled-lighter" aria-label="Filled lighter"><option>Filled lighter</option></Select>
</div>
```

### Size

small (24px), medium (32px), large (40px).

```tsx
<Select size="small" aria-label="Small" className="w-40"><option>Small</option></Select>
<Select size="medium" aria-label="Medium" className="w-40"><option>Medium</option></Select>
<Select size="large" aria-label="Large" className="w-40"><option>Large</option></Select>
```

### Option groups & disabled

optgroup groups options; a single option or the whole Select can be disabled.

```tsx
<Select aria-label="Time zone" defaultValue="bangkok" className="w-64">
  <optgroup label="Asia">
    <option value="bangkok">(UTC+07:00) Bangkok</option>
    <option value="tokyo">(UTC+09:00) Tokyo</option>
  </optgroup>
  <optgroup label="Europe">
    <option value="london">(UTC+00:00) London</option>
    <option value="paris" disabled>(UTC+01:00) Paris</option>
  </optgroup>
</Select>
<Select aria-label="Disabled" disabled className="w-40"><option>Disabled</option></Select>
```
