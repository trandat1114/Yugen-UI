# ContextMenu

ContextMenu shows commands related to an area or element when people right-click it.

- Category: Navigation
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/contextmenu

Opens on right-click, long press on touch screens, or the Menu key / Shift+F10. Shares Menu's surface and item styles: icon, shortcut, checkbox, radio, label, divider, submenu.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuSeparator,
  ContextMenuCheckboxItem, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuLabel,
  ContextMenuSub, ContextMenuSubTrigger, ContextMenuSubContent,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuSeparator,
  ContextMenuCheckboxItem, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuLabel,
  ContextMenuSub, ContextMenuSubTrigger, ContextMenuSubContent,
} from "@/components/ui";
```

## Do

- Only include commands that relate directly to the clicked element.
- Make sure every command in the ContextMenu can also be reached another way (toolbar, menu).

## Don't

- Don't hide important features only in a ContextMenu.
- Don't override the browser's context menu on regular text areas.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ContextMenu.onOpenChange` | `(open: boolean) => void` | — | Called when it opens or closes. |
| `ContextMenu.modal` | `boolean` | `true` | true: while the menu is open, page scrolling is locked, an outside click only closes the menu and the rest of the page is hidden from screen readers. false: the page keeps scrolling and outside clicks reach it right away. See [Scroll lock](/concepts/positioning#scroll-lock). |
| `ContextMenuTrigger.asChild` | `boolean` | — | Uses the child element as the right-click area. |
| `ContextMenuItem.icon / secondaryContent` | `ReactNode` | — | Size 20 icon and a shortcut on the right. |
| `ContextMenuCheckboxItem.checked / onCheckedChange` | `boolean` | — | On/off (controlled). |
| `ContextMenuRadioGroup.value / onValueChange` | `string` | — | Exclusive choice. |
| `ContextMenuSub / ContextMenuSubTrigger / ContextMenuSubContent` | `—` | — | Submenu; ContextMenuSubTrigger takes an icon. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### ContextMenu

```tsx
<ContextMenu>
  <ContextMenuTrigger asChild>
    <div className="flex h-36 w-72 items-center justify-center rounded-xlarge border border-dashed border-stroke-1 text-body1 text-foreground-3 select-none">
      Right-click here
    </div>
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem icon={<Cut20Regular />} secondaryContent="Ctrl+X">Cut</ContextMenuItem>
    <ContextMenuItem icon={<Copy20Regular />} secondaryContent="Ctrl+C">Copy</ContextMenuItem>
    <ContextMenuItem icon={<ClipboardPaste20Regular />} secondaryContent="Ctrl+V">Paste</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem icon={<Delete20Regular />}>Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

### Checkbox, radio & submenu

```tsx
const [showGrid, setShowGrid] = useState(true);
const [sort, setSort] = useState("name");

<ContextMenu>
  <ContextMenuTrigger asChild>
    <div className="flex h-36 w-72 items-center justify-center rounded-xlarge border border-dashed border-stroke-1 text-body1 text-foreground-3 select-none">
      Right-click here
    </div>
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuSub>
      <ContextMenuSubTrigger icon={<Add20Regular />}>New</ContextMenuSubTrigger>
      <ContextMenuSubContent>
        <ContextMenuItem icon={<Folder20Regular />}>Folder</ContextMenuItem>
        <ContextMenuItem icon={<Document20Regular />}>Document</ContextMenuItem>
      </ContextMenuSubContent>
    </ContextMenuSub>
    <ContextMenuItem icon={<ArrowClockwise20Regular />}>Refresh</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>Show grid</ContextMenuCheckboxItem>
    <ContextMenuSeparator />
    <ContextMenuLabel>Sort by</ContextMenuLabel>
    <ContextMenuRadioGroup value={sort} onValueChange={setSort}>
      <ContextMenuRadioItem value="name">Name</ContextMenuRadioItem>
      <ContextMenuRadioItem value="date">Date modified</ContextMenuRadioItem>
      <ContextMenuRadioItem value="size">Size</ContextMenuRadioItem>
    </ContextMenuRadioGroup>
  </ContextMenuContent>
</ContextMenu>
```
