# Menu

Menu shows a list of commands or options when people interact with a button.

- Category: Navigation
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/menu

Supports icons, shortcuts (secondaryContent), groups with headings, dividers, radio items, checkbox items and submenus. Navigate with the arrow keys, Enter and Esc.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  Menu, MenuTrigger, MenuPopover, MenuItem, MenuDivider, MenuGroupHeader,
  MenuRadioGroup, MenuItemRadio, MenuItemCheckbox, MenuSub, MenuSubTrigger, MenuSubPopover,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  Menu, MenuTrigger, MenuPopover, MenuItem, MenuDivider, MenuGroupHeader,
  MenuRadioGroup, MenuItemRadio, MenuItemCheckbox, MenuSub, MenuSubTrigger, MenuSubPopover,
} from "@/components/ui";
```

## Do

- Labels are short verbs in sentence case.
- Group related commands with MenuDivider / MenuGroupHeader.
- Put destructive commands last, after a divider.

## Don't

- Don't put more than ~10 items in one menu.
- Don't nest submenus more than 1 level deep.
- Don't put complex interactive content (forms) in a menu. Use Popover.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Menu.modal` | `boolean` | `true` | true: while the menu is open, page scrolling is locked, an outside click only closes the menu and the rest of the page is hidden from screen readers. false: the page keeps scrolling and outside clicks reach it right away. See [Scroll lock](/concepts/positioning#scroll-lock). |
| `MenuItem.icon` | `ReactNode` | — | Icon, size 20. |
| `MenuItem.secondaryContent` | `ReactNode` | — | Shortcut or secondary information at the end of the item. MenuItemCheckbox and MenuItemRadio have it too. |
| `MenuPopover.align` | `"start" \| "center" \| "end"` | `"start"` | Alignment with the trigger. |
| `MenuPopover.material` | `"glass" \| "glass-clear"` | — | Yugen Labs — a glass menu, usually opened from a glass bar, that grows out of the button that opens it. MenuSubPopover has it too. |
| `MenuRadioGroup.value / onValueChange` | `string` | — | Selected radio item. |
| `MenuItemCheckbox.checked / defaultChecked` | `boolean` | — | On/off state. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Menu

```tsx
<Menu>
  <MenuTrigger asChild>
    <Button icon={<MoreHorizontal20Regular />} aria-label="More actions" />
  </MenuTrigger>
  <MenuPopover>
    <MenuItem icon={<ArrowReply20Regular className="rtl:-scale-x-100" />} secondaryContent="Ctrl+R">Reply</MenuItem>
    <MenuItem icon={<Share20Regular />}>Forward</MenuItem>
    <MenuItem icon={<Copy20Regular />} secondaryContent="Ctrl+C">Copy</MenuItem>
    <MenuDivider />
    <MenuItem icon={<Delete20Regular />}>Delete</MenuItem>
  </MenuPopover>
</Menu>
```

### Radio & checkbox

Mutually exclusive choices (radio) and on/off options (checkbox) inside the menu.

```tsx
const [sort, setSort] = useState("date");

<Menu>
  <MenuTrigger asChild><Button>Sort</Button></MenuTrigger>
  <MenuPopover>
    <MenuGroupHeader>Sort by</MenuGroupHeader>
    <MenuRadioGroup value={sort} onValueChange={setSort}>
      <MenuItemRadio value="date">Date modified</MenuItemRadio>
      <MenuItemRadio value="name">Name</MenuItemRadio>
      <MenuItemRadio value="size">Size</MenuItemRadio>
    </MenuRadioGroup>
    <MenuDivider />
    <MenuItemCheckbox defaultChecked>Show folders first</MenuItemCheckbox>
  </MenuPopover>
</Menu>
```

### Submenu

Groups secondary commands; nest at most 1 level.

```tsx
<Menu>
  <MenuTrigger asChild><Button icon={<Edit20Regular />}>File</Button></MenuTrigger>
  <MenuPopover>
    <MenuItem icon={<Folder20Regular />}>Open</MenuItem>
    <MenuSub>
      <MenuSubTrigger icon={<Share20Regular />}>Share</MenuSubTrigger>
      <MenuSubPopover>
        <MenuItem icon={<Mail20Regular />}>Email</MenuItem>
        <MenuItem icon={<Copy20Regular />}>Copy link</MenuItem>
      </MenuSubPopover>
    </MenuSub>
    <MenuItem disabled>Export PDF</MenuItem>
  </MenuPopover>
</Menu>
```
