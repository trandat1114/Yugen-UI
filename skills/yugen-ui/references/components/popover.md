# Popover

Popover shows floating, interactive content anchored to a trigger element.

- Category: Surfaces & overlays
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/popover

Unlike Tooltip, Popover opens on click and can hold buttons and short forms. Its surface uses the shared popoverSurfaceClass (shadow-16, rounded-medium), like HoverCard, Combobox and DatePicker.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Popover, PopoverTrigger, PopoverSurface, PopoverClose } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Popover, PopoverTrigger, PopoverSurface, PopoverClose } from "@/components/ui";
```

## Do

- Keep the content short and focused on one task.
- Give people a clear way to close it (a button, Esc, a click outside).

## Don't

- Don't put long or multi-step forms in it. Use Dialog or Drawer.
- Don't use Popover for plain annotations. Use Tooltip.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Popover.open / onOpenChange` | `boolean / (open) => void` | — | Controls the open state. |
| `PopoverSurface.size` | `"small" \| "medium" \| "large"` | `"medium"` | Padding 8 / 16 / 20px. |
| `PopoverSurface.appearance` | `"normal" \| "brand" \| "inverted"` | `"normal"` | Surface color. |
| `PopoverSurface.withArrow` | `boolean` | `false` | Shows the arrow. |
| `PopoverSurface.material` | `"glass" \| "glass-clear"` | — | Yugen Labs — a glass surface (the arrow matches it) that grows out of the button that opens it. |
| `PopoverSurface.side / align` | `Radix` | `"bottom" / "center"` | Position relative to the trigger. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Popover

```tsx
<Popover>
  <PopoverTrigger asChild>
    <Button icon={<Settings20Regular />}>Display</Button>
  </PopoverTrigger>
  <PopoverSurface withArrow className="flex w-72 flex-col gap-3">
    <p className="text-subtitle2 font-semibold">Display options</p>
    <Switch label="Compact mode" defaultChecked />
    <Switch label="Show previews" />
    <div className="flex justify-end">
      <PopoverClose asChild>
        <Button appearance="primary" size="small">Done</Button>
      </PopoverClose>
    </div>
  </PopoverSurface>
</Popover>
```

### Appearance

normal (default), brand for teaching and onboarding, inverted.

```tsx
<Popover>
  <PopoverTrigger asChild><Button>Brand</Button></PopoverTrigger>
  <PopoverSurface appearance="brand" withArrow size="small">Tip: press / to search.</PopoverSurface>
</Popover>
<Popover>
  <PopoverTrigger asChild><Button>Inverted</Button></PopoverTrigger>
  <PopoverSurface appearance="inverted" withArrow size="small">Link copied.</PopoverSurface>
</Popover>
```

### Short form

Edit a single value without opening a Dialog.

```tsx
<Popover>
  <PopoverTrigger asChild>
    <Button appearance="subtle" icon={<Info16Regular />}>Rename</Button>
  </PopoverTrigger>
  <PopoverSurface side="bottom" align="start" className="flex w-72 flex-col gap-2">
    <Input label="New name" defaultValue="Q3 report" />
    <PopoverClose asChild>
      <Button appearance="primary" size="small" className="self-end">Save</Button>
    </PopoverClose>
  </PopoverSurface>
</Popover>
```
