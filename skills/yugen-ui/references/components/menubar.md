# Menubar

Menubar is a persistent horizontal, desktop-style menu bar holding command groups like File, Edit, View…

- Category: Navigation
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/menubar

Triggers are subtle buttons (subtle-pressed background while open). The surface and items share Menu's styles: 32px items, icon, shortcut (secondaryContent), checkbox, radio, label, divider and submenu. While a menu is open, the left / right arrow keys move between menus.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem, MenubarSeparator,
  MenubarCheckboxItem, MenubarRadioGroup, MenubarRadioItem, MenubarLabel,
  MenubarSub, MenubarSubTrigger, MenubarSubContent,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem, MenubarSeparator,
  MenubarCheckboxItem, MenubarRadioGroup, MenubarRadioItem, MenubarLabel,
  MenubarSub, MenubarSubTrigger, MenubarSubContent,
} from "@/components/ui";
```

## Do

- Use it in editors and tools with many grouped commands.
- Show shortcuts with secondaryContent so people learn them over time.
- Keep the Menubar fixed at the top of the work area.

## Don't

- Don't use Menubar for website navigation. Use Nav or Tabs.
- Don't nest submenus more than 1 level deep.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Menubar.value / onValueChange` | `string` | — | Open menu (controlled). |
| `MenubarContent.align / sideOffset` | `"start" \| "center" \| "end" / number` | `"start" / 6` | Surface position relative to the trigger. |
| `MenubarItem.icon / secondaryContent` | `ReactNode` | — | Size 20 icon and a shortcut on the right. |
| `MenubarItem.onSelect / disabled` | `(e: Event) => void / boolean` | — | Selection handler / disables the item. |
| `MenubarCheckboxItem.checked / onCheckedChange` | `boolean` | — | On/off (controlled). |
| `MenubarRadioGroup.value / onValueChange` | `string` | — | Exclusive choice. |
| `MenubarSub / MenubarSubTrigger / MenubarSubContent` | `—` | — | Submenu; MenubarSubTrigger takes an icon. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Menubar

```tsx
<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem icon={<DocumentAdd20Regular />} secondaryContent="Ctrl+N">New</MenubarItem>
      <MenubarItem icon={<FolderOpen20Regular />} secondaryContent="Ctrl+O">Open</MenubarItem>
      <MenubarSeparator />
      <MenubarItem icon={<Print20Regular />} secondaryContent="Ctrl+P">Print</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
  <MenubarMenu>
    <MenubarTrigger>Edit</MenubarTrigger>
    <MenubarContent>
      <MenubarItem icon={<ArrowUndo20Regular className="rtl:-scale-x-100" />} secondaryContent="Ctrl+Z">Undo</MenubarItem>
      <MenubarItem icon={<ArrowRedo20Regular className="rtl:-scale-x-100" />} secondaryContent="Ctrl+Y">Redo</MenubarItem>
      <MenubarSeparator />
      <MenubarItem icon={<Cut20Regular />} secondaryContent="Ctrl+X">Cut</MenubarItem>
      <MenubarItem icon={<Copy20Regular />} secondaryContent="Ctrl+C">Copy</MenubarItem>
      <MenubarItem icon={<ClipboardPaste20Regular />} secondaryContent="Ctrl+V">Paste</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
  <MenubarMenu>
    <MenubarTrigger>Help</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>Documentation</MenubarItem>
      <MenubarItem>Keyboard shortcuts</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

### Checkbox, radio & submenu

On/off states and exclusive choices right in the menu; submenus nest 1 level deep.

```tsx
const [ruler, setRuler] = useState(true);
const [grid, setGrid] = useState(false);
const [zoom, setZoom] = useState("100");

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>View</MenubarTrigger>
    <MenubarContent>
      <MenubarCheckboxItem checked={ruler} onCheckedChange={setRuler}>Ruler</MenubarCheckboxItem>
      <MenubarCheckboxItem checked={grid} onCheckedChange={setGrid} secondaryContent="Ctrl+'">Grid</MenubarCheckboxItem>
      <MenubarSeparator />
      <MenubarLabel>Zoom</MenubarLabel>
      <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
        <MenubarRadioItem value="75">75%</MenubarRadioItem>
        <MenubarRadioItem value="100">100%</MenubarRadioItem>
        <MenubarRadioItem value="150">150%</MenubarRadioItem>
      </MenubarRadioGroup>
    </MenubarContent>
  </MenubarMenu>
  <MenubarMenu>
    <MenubarTrigger>Share</MenubarTrigger>
    <MenubarContent>
      <MenubarSub>
        <MenubarSubTrigger icon={<Share20Regular />}>Send via</MenubarSubTrigger>
        <MenubarSubContent>
          <MenubarItem icon={<Mail20Regular />}>Email</MenubarItem>
          <MenubarItem icon={<Link20Regular />}>Copy link</MenubarItem>
        </MenubarSubContent>
      </MenubarSub>
      <MenubarItem disabled>Publish</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```
