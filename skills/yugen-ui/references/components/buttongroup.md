# ButtonGroup

ButtonGroup joins adjacent buttons into one unified control for related actions.

- Category: Actions
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/buttongroup

Inner corners and overlapping borders are merged automatically (-ms-px in a row, -mt-px in a column). Use ButtonGroupSeparator when the buttons have no border (primary, subtle). Works with Button, ToggleButton and SplitButton.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { ButtonGroup, ButtonGroupSeparator } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { ButtonGroup, ButtonGroupSeparator } from "@/components/ui";
```

## Do

- Only group closely related actions (undo/redo, zoom in/out).
- Use the same appearance and size for every button in the group.
- Add an aria-label to icon-only buttons.

## Don't

- Don't group more than 5 buttons. Consider a Toolbar or Menu.
- Don't mix primary and secondary buttons in one group.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Button direction; corners and inner borders are merged automatically. |
| `children` | `ReactNode` | — | Button, ToggleButton, SplitButton, ButtonGroupSeparator. |
| `ButtonGroupSeparator.appearance` | `"default" \| "on-brand"` | `"default"` | on-brand between primary buttons. |
| `ButtonGroupSeparator.orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Opposite to the group's direction. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### ButtonGroup

```tsx
<ButtonGroup>
  <Button icon={<ArrowUndo20Regular className="rtl:-scale-x-100" />}>Undo</Button>
  <Button icon={<ArrowRedo20Regular className="rtl:-scale-x-100" />}>Redo</Button>
  <Button icon={<MoreHorizontal20Regular />} aria-label="More" />
</ButtonGroup>
```

### Vertical

orientation="vertical", often used for the zoom in / zoom out pair on a map or canvas.

```tsx
<ButtonGroup orientation="vertical">
  <Button icon={<ZoomIn20Regular />} aria-label="Zoom in" />
  <Button icon={<ZoomOut20Regular />} aria-label="Zoom out" />
</ButtonGroup>
```

### Separator

Primary buttons have no border, so add ButtonGroupSeparator appearance="on-brand" between them.

```tsx
<ButtonGroup>
  <Button appearance="primary" icon={<Save20Regular />}>Save</Button>
  <ButtonGroupSeparator appearance="on-brand" />
  <Button appearance="primary">Save a copy</Button>
</ButtonGroup>
```

### With SplitButton

A SplitButton inside the group gets merged corners too.

```tsx
<ButtonGroup>
  <Button icon={<Add20Regular />}>New</Button>
  <SplitButton
    menu={
      <>
        <MenuItem>Upload files</MenuItem>
        <MenuItem>Upload folder</MenuItem>
      </>
    }
  >
    Upload
  </SplitButton>
</ButtonGroup>
```
