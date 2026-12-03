# TagPicker

TagPicker selects multiple items and shows each one as a Tag right inside the input.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/tagpicker

Type to filter the suggestions (diacritics are ignored), press Enter to add, Backspace in an empty input to remove the last tag, Left arrow to move between tags. Selected options are hidden from the list.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { TagPicker } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { TagPicker } from "@/components/ui";
```

## Do

- Use it when people pick several items and need to see each selected item clearly.
- Add an Avatar or secondary text when picking people, so people with the same name can be told apart.
- Turn on freeform for keywords, email addresses and other values that aren't in the list.

## Don't

- Don't use it for single selection. Use Combobox or Dropdown.
- Don't let tags pile up until the input grows out of the layout. Consider limiting the count.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `(string \| { value, label?, media?, secondaryText?, disabled?, group? })[]` | — | Suggestions. |
| `value / defaultValue` | `string[]` | — | Selected values. |
| `onValueChange` | `(value: string[]) => void` | — | Called when a tag is added or removed. |
| `size` | `"medium" \| "large" \| "extra-large"` | `"medium"` | Minimum height 32 / 40 / 48px. |
| `appearance` | `"outline" \| "underline" \| "filled-darker" \| "filled-lighter"` | `"outline"` | Control style. |
| `tagAppearance / tagShape` | `TagAppearance / TagShape` | — | Style of the selected tags. |
| `freeform` | `boolean` | `false` | Enter creates a tag from the typed text. |
| `reorderable` | `boolean` | `false` | Drag a tag, or press Alt + arrow keys while a tag has focus, to change the order (Sortable). |
| `noResultsText` | `ReactNode` | — | Shown when no suggestions match. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### TagPicker

```tsx
<Field label="Post tags" className="w-96">
  <TagPicker
    placeholder="Add a tag"
    defaultValue={["design"]}
    options={[
      { value: "design", label: "Design" },
      { value: "frontend", label: "Frontend" },
      { value: "backend", label: "Backend" },
      { value: "ux", label: "User experience" },
      { value: "a11y", label: "Accessibility" },
    ]}
  />
</Field>
```

### Avatar & secondary text

media shows on both the option and the tag; size large uses small tags, which fit a 20px Avatar.

```tsx
<TagPicker
  size="large"
  aria-label="Recipients"
  placeholder="Select recipients"
  className="w-96"
  options={[
    { value: "alex", label: "Alex Chen", secondaryText: "Software engineer", media: <Avatar name="Alex Chen" size={20} color="colorful" /> },
    { value: "maria", label: "Maria Garcia", secondaryText: "Product designer", media: <Avatar name="Maria Garcia" size={20} color="colorful" /> },
    { value: "sam", label: "Sam Lee", secondaryText: "Project manager", media: <Avatar name="Sam Lee" size={20} color="colorful" /> },
  ]}
/>
```

### Freeform

Type a new keyword and press Enter to create a tag.

```tsx
<TagPicker freeform aria-label="Keywords" placeholder="Type and press Enter" className="w-80" options={["promo", "summer", "sale"]} />
```

### Controlled

value / onValueChange; tagAppearance and tagShape change the tag style.

```tsx
const [members, setMembers] = useState<string[]>(["Alex", "Maria"]);

<div className="flex w-96 flex-col gap-2">
  <TagPicker
    aria-label="Members"
    value={members}
    onValueChange={setMembers}
    options={["Alex", "Maria", "Sam", "Priya", "Jordan"]}
    tagAppearance="brand"
    tagShape="circular"
  />
  <span className="text-caption1 text-foreground-3">{members.length} members selected</span>
</div>
```

### Ordering tags

reorderable: drag a tag, or focus it (← from the input) and press Alt + ← → to change the order. Clicking a tag without dragging still removes it.

```tsx
<TagPicker
  reorderable
  aria-label="Criteria, in order of priority"
  className="w-96"
  defaultValue={["Price", "Durability", "Design"]}
  options={["Price", "Durability", "Design", "Warranty", "Delivery speed"]}
/>
```

### Size

medium (extra-small tags), large (small tags), extra-large (medium tags).

```tsx
<div className="grid w-96 gap-3">
  <TagPicker aria-label="Medium" defaultValue={["A"]} options={["A", "B", "C"]} />
  <TagPicker size="large" aria-label="Large" defaultValue={["A"]} options={["A", "B", "C"]} />
  <TagPicker size="extra-large" aria-label="Extra large" defaultValue={["A"]} options={["A", "B", "C"]} />
</div>
```
