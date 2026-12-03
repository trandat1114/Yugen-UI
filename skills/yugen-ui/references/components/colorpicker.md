# ColorPicker

ColorPicker picks any color: a saturation / brightness area, hue and opacity bars, and HEX / RGB / HSL inputs.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/colorpicker

Drag or use the arrow keys on the color area (left / right: saturation, up / down: brightness, Shift ×10); the hue and opacity bars are sliders with full keyboard support. The inputs switch between HEX, RGB and HSL; typing applies as soon as the value is valid, and up / down arrows step each channel. The button that picks a color from the screen only shows when the browser has the EyeDropper API (Chrome, Edge). `swatches` shows preset colors with SwatchPicker, and the one matching the current color is marked. The value is hex ("#rrggbb", or "#rrggbbaa" with `alpha` below 100% opacity); `onValueChange` also gets rgb / hsl / hsv. The color tracks always run left → right, RTL included. Put it in a Popover for a color field.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { ColorPicker, parseColor, type ColorPickerChangeData } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { ColorPicker, parseColor, type ColorPickerChangeData } from "@/components/ui";
```

## Do

- Add `swatches` with your brand colors for quick, consistent picks.
- Show the color code next to the button that opens the picker, not just a swatch.
- Check contrast when a color people pick is used for text.

## Don't

- Don't use ColorPicker for a few fixed colors. Use SwatchPicker.
- Don't turn on `alpha` where the color can't be transparent.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | `string` | — | Selected color: hex, rgb() or hsl(). defaultValue is black by default. |
| `onValueChange` | `(value: string, data: ColorPickerChangeData) => void` | — | value is hex; data holds hex, rgb, hsl and hsv. |
| `alpha` | `boolean` | `false` | Shows the opacity bar and input. |
| `swatches` | `(string \| { color: string; label?: string })[]` | — | Preset colors, shown with SwatchPicker. |
| `defaultFormat` | `"hex" \| "rgb" \| "hsl"` | `"hex"` | Initial format of the inputs. |
| `eyeDropper` | `boolean` | `true` | Button that picks a color from the screen, where the browser supports it. |
| `disabled` | `boolean` | `false` | Disables the whole picker. |
| `ref` | `Ref<HTMLDivElement>` | — | Points to the outer element. |
| `parseColor(input)` | `(input: string) => RgbaColor \| null` | — | Reads hex, rgb() and hsl() into { r, g, b, a }. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### ColorPicker

```tsx
const BRAND_SWATCHES = ["#0f6cbd", "#c2347a", "#107c10", "#c50f1f", "#8764b8", "#ca5010", "#038387", "#605e5c"];

function ColorHero() {
  const [color, setColor] = useState("#c2347a");
  return (
    <div className="flex flex-col gap-2">
      <ColorPicker value={color} onValueChange={setColor} swatches={BRAND_SWATCHES} aria-label="Accent color" />
      <span className="text-caption1 text-foreground-3">Selected {color}</span>
    </div>
  );
}
```

### Opacity (alpha)

Adds an opacity bar and input; the value becomes 8-digit hex.

```tsx
function ColorAlpha() {
  const [color, setColor] = useState("#0f6cbd99");
  return (
    <div className="flex flex-col gap-2">
      <ColorPicker alpha defaultFormat="rgb" value={color} onValueChange={setColor} aria-label="Overlay color" />
      <span className="text-caption1 text-foreground-3">Selected {color}</span>
    </div>
  );
}
```

### In a Popover

A button showing the current color opens the ColorPicker.

Shared setup used by the example:

```tsx
const BRAND_SWATCHES = ["#0f6cbd", "#c2347a", "#107c10", "#c50f1f", "#8764b8", "#ca5010", "#038387", "#605e5c"];
```

```tsx
function ColorPopover() {
  const [color, setColor] = useState("#107c10");
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button aria-label={`Label color ${color}`} className="gap-2">
          <span className="size-4 rounded-small ring-1 ring-stroke-accessible" style={{ backgroundColor: color }} />
          <span className="font-mono">{color}</span>
        </Button>
      </PopoverTrigger>
      <PopoverSurface align="start">
        <ColorPicker value={color} onValueChange={setColor} swatches={BRAND_SWATCHES} aria-label="Label color" />
      </PopoverSurface>
    </Popover>
  );
}
```
