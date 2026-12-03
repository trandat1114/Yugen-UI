# Toolbar

Toolbar groups frequently used commands into a horizontal or vertical bar navigated with the arrow keys.

- Category: Actions
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/toolbar

Made of ToolbarButton (subtle), ToolbarToggleButton, ToolbarDivider and ToolbarGroup. Roving focus: Tab enters the toolbar once, and the arrow keys / Home / End move between items (wrapping around). The small, medium and large sizes match Button.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Toolbar, ToolbarButton, ToolbarToggleButton, ToolbarDivider, ToolbarGroup } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Toolbar, ToolbarButton, ToolbarToggleButton, ToolbarDivider, ToolbarGroup } from "@/components/ui";
```

## Do

- Always set an aria-label on the Toolbar and on every icon-only button.
- Group related commands with ToolbarDivider / ToolbarGroup.
- Put less used commands in a “More” menu at the end of the bar.

## Don't

- Don't put long text inputs or complex content in a toolbar.
- Don't use appearance primary on several buttons in one bar.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Applies to every ToolbarButton inside. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Bar direction and arrow keys. |
| `material` | `"glass" \| "glass-clear"` | — | Yugen Labs — a floating capsule bar in glass; buttons inside get concentric corners. Use glass-clear over images, with glass-scrim. |
| `aria-label` | `string` | — | Toolbar name for screen readers. |
| `ToolbarButton` | `ButtonProps & { vertical?: boolean }` | — | A Button with appearance="subtle" by default; vertical puts the icon above the label. |
| `ToolbarToggleButton` | `ToggleButtonProps` | — | A subtle ToggleButton with checked / onCheckedChange. |
| `ToolbarDivider / ToolbarGroup` | `HTMLAttributes` | — | 1px stroke-2 divider / item group. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Toolbar

```tsx
<Toolbar aria-label="Formatting">
  <ToolbarToggleButton icon={<TextBold20Regular />} aria-label="Bold" />
  <ToolbarToggleButton icon={<TextItalic20Regular />} aria-label="Italic" />
  <ToolbarToggleButton icon={<TextUnderline20Regular />} aria-label="Underline" />
  <ToolbarDivider />
  <ToolbarButton icon={<Link20Regular />} aria-label="Insert link" />
  <ToolbarButton icon={<Image20Regular />} aria-label="Insert image" />
</Toolbar>
```

### Groups & overflow menu

ToolbarGroup splits the bar into two ends; less used commands go into a Menu.

```tsx
<Toolbar aria-label="Editor" className="w-full max-w-120 justify-between">
  <ToolbarGroup>
    <ToolbarButton icon={<ArrowUndo20Regular className="rtl:-scale-x-100" />} aria-label="Undo" />
    <ToolbarButton icon={<ArrowRedo20Regular className="rtl:-scale-x-100" />} aria-label="Redo" />
    <ToolbarDivider />
    <ToolbarButton icon={<TextBulletListLtr20Regular />} aria-label="Bulleted list" />
    <ToolbarButton icon={<TextNumberListLtr20Regular />} aria-label="Numbered list" />
  </ToolbarGroup>
  <ToolbarGroup>
    <ToolbarButton icon={<Share20Regular />}>Share</ToolbarButton>
    <Menu>
      <MenuTrigger asChild>
        <ToolbarButton icon={<MoreHorizontal20Regular />} aria-label="More" />
      </MenuTrigger>
      <MenuPopover align="end">
        <MenuItem icon={<Print20Regular />}>Print</MenuItem>
        <MenuItem icon={<Save20Regular />}>Save a copy</MenuItem>
      </MenuPopover>
    </Menu>
  </ToolbarGroup>
</Toolbar>
```

### Size

small and large (medium is the default).

```tsx
<div className="flex flex-col items-center gap-3">
  <Toolbar size="small" aria-label="Toolbar small">
    <ToolbarButton icon={<Cut20Regular />} aria-label="Cut" />
    <ToolbarButton icon={<Copy20Regular />} aria-label="Copy" />
    <ToolbarButton icon={<ClipboardPaste20Regular />} aria-label="Paste" />
  </Toolbar>
  <Toolbar size="large" aria-label="Toolbar large">
    <ToolbarButton icon={<Cut20Regular />} aria-label="Cut" />
    <ToolbarButton icon={<Copy20Regular />} aria-label="Copy" />
    <ToolbarButton icon={<ClipboardPaste20Regular />} aria-label="Paste" />
  </Toolbar>
</div>
```

### Vertical

orientation="vertical" uses the up / down arrow keys.

```tsx
<Toolbar orientation="vertical" aria-label="Drawing tools">
  <ToolbarButton icon={<Edit20Regular />} aria-label="Pen" />
  <ToolbarButton icon={<Image20Regular />} aria-label="Image" />
  <ToolbarDivider />
  <ToolbarButton icon={<Delete20Regular />} aria-label="Delete" />
</Toolbar>
```
