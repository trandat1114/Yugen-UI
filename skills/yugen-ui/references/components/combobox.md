# Combobox

Combobox combines a text input with a listbox: type to filter, then pick one or more options.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/combobox

Filtering ignores diacritics (typing “da nang” finds “Đà Nẵng”). Keyboard: arrow keys to move, Enter to select, Esc to close. multiselect shows a checkbox for each option; freeform keeps typed text that isn't in the list as the value.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Combobox } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Combobox } from "@/components/ui";
```

## Do

- Use it for long lists (more than ~10 items) when people know what they are looking for.
- Write a placeholder that tells people they can type to search.
- Turn on freeform when valid values aren't limited to the list.

## Don't

- Don't use it for a few short options. Use Dropdown or RadioGroup.
- Don't use multiselect when each selected value needs to stay clearly visible. Use TagPicker.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `(string \| { value, label?, disabled?, group? })[]` | — | List of options. |
| `value / defaultValue` | `string \| string[]` | — | string for single selection; string[] with multiselect. |
| `onValueChange` | `(value: string \| string[]) => void` | — | Called when an option is selected. |
| `multiselect` | `boolean` | `false` | Allows multiple selection (options get a checkbox). |
| `freeform` | `boolean` | `false` | Keeps typed text as the value. |
| `noResultsText` | `ReactNode` | `"No results found"` | Shown when filtering matches no options. |
| `appearance` | `"outline" \| "underline" \| "filled-darker" \| "filled-lighter"` | `"outline"` | Control style. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Height 24 / 32 / 40px. |
| `className / listboxClassName` | `string` | — | Class for the input / the listbox surface. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Combobox

```tsx
<Field label="City" className="w-72">
  <Combobox
    placeholder="Pick or type to search"
    options={["Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng", "Hải Phòng", "Cần Thơ", "Huế", "Nha Trang"]}
  />
</Field>
```

### Multiple selection

multiselect: the listbox stays open after each pick and the input lists the selected items.

```tsx
<Combobox
  multiselect
  aria-label="Skills"
  placeholder="Select skills"
  defaultValue={["react"]}
  options={[
    { value: "react", label: "React" },
    { value: "ts", label: "TypeScript" },
    { value: "tailwind", label: "Tailwind CSS" },
    { value: "node", label: "Node.js" },
    { value: "figma", label: "Figma" },
  ]}
/>
```

### Groups & disabled options

Options with a group are listed under that group's heading.

```tsx
<Combobox
  aria-label="Time zone"
  placeholder="Select a time zone"
  options={[
    { value: "bangkok", label: "Bangkok (UTC+7)", group: "Asia" },
    { value: "tokyo", label: "Tokyo (UTC+9)", group: "Asia" },
    { value: "london", label: "London (UTC+0)", group: "Europe" },
    { value: "paris", label: "Paris (UTC+1)", group: "Europe", disabled: true },
  ]}
/>
```

### Freeform (controlled)

Type a value that isn't in the list, then press Enter or leave the input to keep it.

```tsx
const [dessert, setDessert] = useState("");

<div className="flex flex-col gap-2">
  <Combobox
    freeform
    aria-label="Dessert"
    placeholder="Pick one or type your own"
    value={dessert}
    onValueChange={setDessert}
    options={["Ice cream", "Flan", "Mochi", "Cheesecake"]}
  />
  <span className="text-caption1 text-foreground-3">Value: {dessert || "(empty)"}</span>
</div>
```

### Appearance, size & disabled

Same appearance / size options as Input.

```tsx
<div className="grid gap-3 rounded-xlarge bg-background-1 p-4">
  <Combobox appearance="underline" size="small" aria-label="Underline" placeholder="Underline · small" options={["One", "Two"]} />
  <Combobox appearance="filled-darker" size="large" aria-label="Filled darker" placeholder="Filled darker · large" options={["One", "Two"]} />
  <Combobox disabled aria-label="Disabled" placeholder="Disabled" options={["One", "Two"]} />
</div>
```
