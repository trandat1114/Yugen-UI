# SwatchPicker

SwatchPicker lets people pick a color (or material) from a grid of swatches.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/swatchpicker

Made of ColorSwatch (any CSS color; this is data, so HEX is allowed), ImageSwatch (a pattern image) and EmptySwatch (an empty swatch, e.g. "Add color"). The selected swatch has a 2px brand-stroke ring with a background-1 gap inside. Keyboard: arrow keys move focus (flipped in RTL), Enter/Space selects, and Tab enters or leaves the group in one step.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { SwatchPicker, ColorSwatch, ImageSwatch, EmptySwatch } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { SwatchPicker, ColorSwatch, ImageSwatch, EmptySwatch } from "@/components/ui";
```

## Do

- Give each swatch an aria-label with a readable color name (“Cherry blossom pink”), not just the HEX code.
- Show the name of the selected color nearby, so the choice doesn't rely on color alone.
- In the grid layout, group colors of the same family by row or column.

## Don't

- Don't use SwatchPicker for choices that aren't colors or materials. Use RadioGroup.
- Don't show too many swatches (>40). Consider a free color input (input type="color") or a HEX input.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selectedValue / defaultSelectedValue` | `string` | — | Selected value (controlled / uncontrolled). |
| `onSelectionChange` | `(value: string) => void` | — | Called when a new swatch is selected (click, Enter, Space). |
| `layout` | `"row" \| "grid"` | `"row"` | Row (wraps) or grid. |
| `columnCount` | `number` | — | Number of columns when layout="grid". |
| `size` | `"extra-small" \| "small" \| "medium" \| "large"` | `"medium"` | 20 / 24 / 28 / 32px. |
| `shape` | `"square" \| "rounded" \| "circular"` | `"square"` | Swatch shape. |
| `spacing` | `"small" \| "medium"` | `"medium"` | Gap 2 / 4px. |
| `ColorSwatch.color / value` | `string` | — | CSS color (data) and the value returned on selection. |
| `ImageSwatch.src` | `string` | — | Pattern image URL. |
| `*.disabled / aria-label / icon` | `boolean / string / ReactNode` | — | Disables the swatch, screen reader label, icon over the swatch. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### SwatchPicker

```tsx
const colors = [
  { value: "#C2347A", label: "Sakura pink" },
  { value: "#A855C9", label: "Orchid" },
  { value: "#6A5AE0", label: "Indigo" },
  { value: "#0F6CBD", label: "Blue" },
  { value: "#23A99B", label: "Teal" },
  { value: "#EAA300", label: "Marigold" },
  { value: "#D4704A", label: "Peach" },
];

function SwatchPickerDemo() {
  const [color, setColor] = useState("#C2347A");
  const current = colors.find((c) => c.value === color);
  return (
    <div className="flex flex-col items-start gap-3">
      <SwatchPicker aria-label="Accent color" selectedValue={color} onSelectionChange={setColor}>
        {colors.map((c) => (
          <ColorSwatch key={c.value} value={c.value} color={c.value} aria-label={c.label} />
        ))}
      </SwatchPicker>
      <span className="flex items-center gap-2 text-body1 text-foreground-2">
        <span className="size-4 rounded-circular" style={{ backgroundColor: color }} />
        Selected: {current?.label}
      </span>
    </div>
  );
}
```

### Grid

layout="grid" + columnCount; ↑/↓ move by column, ←/→ in order.

```tsx
const palette = [
  { value: "#FDEDF3", label: "Pink 160" },
  { value: "#FFA7C9", label: "Pink 130" },
  { value: "#E24A92", label: "Pink 90" },
  { value: "#C2347A", label: "Pink 80" },
  { value: "#61213F", label: "Pink 40" },
  { value: "#EBF3FC", label: "Blue 160" },
  { value: "#96C6FA", label: "Blue 130" },
  { value: "#2886DE", label: "Blue 90" },
  { value: "#0F6CBD", label: "Blue 80" },
  { value: "#0E4775", label: "Blue 40" },
];

<SwatchPicker layout="grid" columnCount={5} shape="rounded" aria-label="Palette" defaultSelectedValue="#0F6CBD">
  {palette.map((c) => (
    <ColorSwatch key={c.value} value={c.value} color={c.value} aria-label={c.label} />
  ))}
</SwatchPicker>
```

### Size & shape

size extra-small 20 · small 24 · medium 28 · large 32px; shape square, rounded, circular.

```tsx
<div className="flex flex-col gap-3">
  <SwatchPicker size="extra-small" shape="circular" aria-label="Extra small" defaultSelectedValue="#C2347A">
    <ColorSwatch value="#C2347A" color="#C2347A" aria-label="Sakura pink" />
    <ColorSwatch value="#6A5AE0" color="#6A5AE0" aria-label="Indigo" />
    <ColorSwatch value="#23A99B" color="#23A99B" aria-label="Teal" />
  </SwatchPicker>
  <SwatchPicker size="small" shape="rounded" aria-label="Small" defaultSelectedValue="#6A5AE0">
    <ColorSwatch value="#C2347A" color="#C2347A" aria-label="Sakura pink" />
    <ColorSwatch value="#6A5AE0" color="#6A5AE0" aria-label="Indigo" />
    <ColorSwatch value="#23A99B" color="#23A99B" aria-label="Teal" />
  </SwatchPicker>
  <SwatchPicker size="medium" aria-label="Medium" defaultSelectedValue="#23A99B">
    <ColorSwatch value="#C2347A" color="#C2347A" aria-label="Sakura pink" />
    <ColorSwatch value="#6A5AE0" color="#6A5AE0" aria-label="Indigo" />
    <ColorSwatch value="#23A99B" color="#23A99B" aria-label="Teal" />
  </SwatchPicker>
  <SwatchPicker size="large" shape="circular" aria-label="Large" defaultSelectedValue="#C2347A">
    <ColorSwatch value="#C2347A" color="#C2347A" aria-label="Sakura pink" />
    <ColorSwatch value="#6A5AE0" color="#6A5AE0" aria-label="Indigo" />
    <ColorSwatch value="#23A99B" color="#23A99B" aria-label="Teal" />
  </SwatchPicker>
</div>
```

### Image, empty & disabled

ImageSwatch for materials; disabled swatches are skipped by keyboard navigation; EmptySwatch works as an add button.

```tsx
// wood, marble, fabric: any image URL (generated SVGs here).
<SwatchPicker size="large" shape="rounded" aria-label="Material" defaultSelectedValue="wood">
  <ImageSwatch value="wood" src={wood} aria-label="Wood" />
  <ImageSwatch value="marble" src={marble} aria-label="Marble" />
  <ImageSwatch value="fabric" src={fabric} aria-label="Fabric" />
  <ColorSwatch value="black" color="#242424" aria-label="Black (sold out)" disabled />
  <EmptySwatch aria-label="Add material">
    <Add16Regular />
  </EmptySwatch>
</SwatchPicker>
```
