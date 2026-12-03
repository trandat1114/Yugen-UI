# Dropdown

Dropdown lets people pick one option from a custom listbox that opens below the field.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/dropdown

Unlike Select, the listbox is a custom surface (shadow-16, rounded-medium), so it supports a checkmark, groups with headings, disabled options and custom content. Keyboard: arrow keys, Home/End, type a character to jump, Enter to select, Esc to close. While the listbox is open, page scrolling is always locked; to keep the page scrollbar, see [Scroll lock](/concepts/positioning#scroll-lock).

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Dropdown, DropdownOption, DropdownGroup, DropdownDivider } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Dropdown, DropdownOption, DropdownGroup, DropdownDivider } from "@/components/ui";
```

## Do

- Use an action placeholder (“Choose a department”) when there is no default value.
- Group options with DropdownGroup when the list mixes several kinds of items.
- Keep option labels short and clearly distinct.

## Don't

- Don't use it when there are only 2–3 options that should always be visible. Use RadioGroup.
- Don't use it for very long lists without search. Use Combobox.
- Don't put actions (commands) in a Dropdown. Use Menu.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `ReactNode` | — | Shown when nothing is selected. |
| `value / defaultValue` | `string` | — | Selected value (controlled / uncontrolled). |
| `onValueChange` | `(value: string) => void` | — | Called when an option is selected. |
| `appearance` | `"outline" \| "underline" \| "filled-darker" \| "filled-lighter"` | `"outline"` | Trigger style. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Height 24 / 32 / 40px. |
| `disabled, required, name` | `boolean / string` | — | Same as on a native form control. |
| `className / listboxClassName` | `string` | — | Class for the trigger / the listbox surface. |
| `DropdownOption.media` | `ReactNode` | — | Icon before the option label. |
| `DropdownGroup.label` | `ReactNode` | — | Group heading. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Dropdown

```tsx
<Field label="Department" className="w-72">
  <Dropdown placeholder="Select a department">
    <DropdownOption value="design">Design</DropdownOption>
    <DropdownOption value="dev">Engineering</DropdownOption>
    <DropdownOption value="marketing">Marketing</DropdownOption>
    <DropdownOption value="sales">Sales</DropdownOption>
  </Dropdown>
</Field>
```

### Groups & disabled options

DropdownGroup adds a heading; groups are separated by a divider automatically.

```tsx
<Dropdown aria-label="Pet" placeholder="Select a pet">
  <DropdownGroup label="Land">
    <DropdownOption value="dog">Dog</DropdownOption>
    <DropdownOption value="cat">Cat</DropdownOption>
  </DropdownGroup>
  <DropdownGroup label="Water">
    <DropdownOption value="fish">Goldfish</DropdownOption>
    <DropdownOption value="turtle" disabled>Turtle (sold out)</DropdownOption>
  </DropdownGroup>
</Dropdown>
```

### Controlled

value / onValueChange.

```tsx
const [size, setSize] = useState("m");

<div className="flex flex-col gap-2">
  <Dropdown aria-label="Shirt size" value={size} onValueChange={setSize}>
    <DropdownOption value="s">S</DropdownOption>
    <DropdownOption value="m">M</DropdownOption>
    <DropdownOption value="l">L</DropdownOption>
  </Dropdown>
  <span className="text-caption1 text-foreground-3">Selected: {size.toUpperCase()}</span>
</div>
```

### Options with icons

media places an icon before the label.

```tsx
<Dropdown aria-label="Location" defaultValue="office">
  <DropdownOption value="office" media={<Location20Regular />}>Office</DropdownOption>
  <DropdownOption value="remote" media={<Globe20Regular />}>Remote</DropdownOption>
  <DropdownOption value="event" media={<Calendar20Regular />}>Event</DropdownOption>
</Dropdown>
```

### Appearance, size & disabled

Same appearance / size options as Input.

```tsx
<div className="grid gap-3 rounded-xlarge bg-background-1 p-4">
  <Dropdown appearance="underline" size="small" aria-label="Underline" placeholder="Underline · small">
    <DropdownOption value="a">Option A</DropdownOption>
  </Dropdown>
  <Dropdown appearance="filled-darker" aria-label="Filled darker" placeholder="Filled darker">
    <DropdownOption value="a">Option A</DropdownOption>
  </Dropdown>
  <Dropdown size="large" aria-label="Large" placeholder="Large">
    <DropdownOption value="a">Option A</DropdownOption>
  </Dropdown>
  <Dropdown disabled aria-label="Disabled" placeholder="Disabled">
    <DropdownOption value="a">Option A</DropdownOption>
  </Dropdown>
</div>
```
