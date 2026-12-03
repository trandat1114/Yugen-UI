# ToggleGroup

ToggleGroup groups related ToggleButtons to pick one or several options.

- Category: Actions
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/togglegroup

type="single" for mutually exclusive choices (text alignment), type="multiple" for independent options (bold, italic, underline). Secondary and outline items are joined with shared borders; subtle and transparent items stand apart. The arrow keys move within the group.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { ToggleGroup, ToggleGroupItem } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { ToggleGroup, ToggleGroupItem } from "@/components/ui";
```

## Do

- Set an aria-label on the group and on every icon-only item.
- Use single for mutually exclusive choices, multiple for independent options.

## Don't

- Don't use it in place of Tabs to switch page content.
- Don't use more than about 6 items. For more, use Menu or Select.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"single" \| "multiple"` | — | Required. Single or multiple selection. |
| `value / defaultValue` | `string \| string[]` | — | Selected value: a string with single, an array with multiple. |
| `onValueChange` | `(value) => void` | — | Called when the selection changes. |
| `appearance` | `"secondary" \| "outline" \| "subtle" \| "transparent"` | `"secondary"` | Secondary/outline join borders; subtle/transparent keep items apart. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Item size. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Group direction and arrow keys. |
| `ToggleGroupItem.value / icon` | `string / ReactNode` | — | Item value and icon. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### ToggleGroup

```tsx
<ToggleGroup type="multiple" defaultValue={["bold"]} aria-label="Text formatting">
  <ToggleGroupItem value="bold" icon={<TextBold20Regular />} aria-label="Bold" />
  <ToggleGroupItem value="italic" icon={<TextItalic20Regular />} aria-label="Italic" />
  <ToggleGroupItem value="underline" icon={<TextUnderline20Regular />} aria-label="Underline" />
</ToggleGroup>
```

### Single selection

Controlled; empty values are ignored so one item always stays selected.

```tsx
const [align, setAlign] = useState("left");

<ToggleGroup type="single" value={align} onValueChange={(v) => v && setAlign(v)} aria-label="Text alignment">
  <ToggleGroupItem value="left" icon={<TextAlignLeft20Regular />} aria-label="Align left" />
  <ToggleGroupItem value="center" icon={<TextAlignCenter20Regular />} aria-label="Align center" />
  <ToggleGroupItem value="right" icon={<TextAlignRight20Regular />} aria-label="Align right" />
</ToggleGroup>
```

### Subtle, with labels

appearance="subtle": items stand apart, and the selected one gets a background and a brand icon.

```tsx
<ToggleGroup type="single" defaultValue="list" appearance="subtle" aria-label="View">
  <ToggleGroupItem value="list" icon={<List20Regular />}>List</ToggleGroupItem>
  <ToggleGroupItem value="grid" icon={<Grid20Regular />}>Grid</ToggleGroupItem>
</ToggleGroup>
```

### Outline, small

A compact time range picker.

```tsx
<ToggleGroup type="single" defaultValue="week" appearance="outline" size="small" aria-label="Time range">
  <ToggleGroupItem value="day">Day</ToggleGroupItem>
  <ToggleGroupItem value="week">Week</ToggleGroupItem>
  <ToggleGroupItem value="month">Month</ToggleGroupItem>
</ToggleGroup>
```
