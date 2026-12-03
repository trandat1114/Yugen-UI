# MenuButton

MenuButton is a button with a trailing chevron that opens a Menu of options.

- Category: Actions
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/menubutton

Takes every Button prop plus `menu` (the MenuPopover content). The chevron rotates 180° while the menu is open (data-[state=open]), and the button keeps its pressed color. Unlike SplitButton, the whole button only opens the menu; there is no default action.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { MenuButton, MenuItem } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { MenuButton, MenuItem } from "@/components/ui";
```

## Do

- The label names the group of options (Sort, Export, View…).
- Use it when the options are equal and none of them is the default.
- Icon-only buttons always have an aria-label.

## Don't

- Don't use it when there is a clear default action. Use SplitButton.
- Don't put complex forms in the menu. Use Popover.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `menu` | `ReactNode` | — | MenuPopover content: MenuItem, MenuItemRadio, MenuDivider… |
| `menuIcon` | `ReactNode` | `<ChevronDown20Regular />` | Trailing icon; rotates 180° when the menu opens. |
| `open / defaultOpen / onOpenChange` | `boolean / (open: boolean) => void` | — | Controls the menu state. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Menu alignment relative to the button. |
| `appearance / size / shape / icon / disabled…` | `ButtonProps` | — | Passed to the inner Button. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### MenuButton

```tsx
<MenuButton
  icon={<ArrowSort20Regular />}
  menu={
    <>
      <MenuItem>Newest</MenuItem>
      <MenuItem>Oldest</MenuItem>
      <MenuItem>By name</MenuItem>
    </>
  }
>
  Sort
</MenuButton>
```

### Appearance

primary, secondary (default), outline, subtle, transparent.

```tsx
<MenuButton appearance="primary" menu={<MenuItem>Option</MenuItem>}>Primary</MenuButton>
<MenuButton menu={<MenuItem>Option</MenuItem>}>Secondary</MenuButton>
<MenuButton appearance="outline" menu={<MenuItem>Option</MenuItem>}>Outline</MenuButton>
<MenuButton appearance="subtle" menu={<MenuItem>Option</MenuItem>}>Subtle</MenuButton>
<MenuButton appearance="transparent" menu={<MenuItem>Option</MenuItem>}>Transparent</MenuButton>
```

### Size

small, medium, large.

```tsx
<MenuButton size="small" menu={<MenuItem>Option</MenuItem>}>Small</MenuButton>
<MenuButton size="medium" menu={<MenuItem>Option</MenuItem>}>Medium</MenuButton>
<MenuButton size="large" menu={<MenuItem>Option</MenuItem>}>Large</MenuButton>
```

### Icon-only, menuIcon & disabled

Without a label, the button shrinks to the icon and chevron (it needs an aria-label). menuIcon replaces the default chevron.

```tsx
<MenuButton
  aria-label="New"
  icon={<Add20Regular />}
  menu={
    <>
      <MenuItem icon={<Document20Regular />}>Document</MenuItem>
      <MenuItem icon={<Folder20Regular />}>Folder</MenuItem>
    </>
  }
/>
<MenuButton appearance="subtle" menuIcon={<MoreHorizontal20Regular />} menu={<MenuItem>Rename</MenuItem>}>
  Actions
</MenuButton>
<MenuButton disabled menu={<MenuItem>Option</MenuItem>}>Unavailable</MenuButton>
```

### Controlled open state

open / onOpenChange to keep it in sync with outside state.

```tsx
function ControlledMenuButtonDemo() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState("Grid");
  return (
    <div className="flex items-center gap-3">
      <MenuButton
        open={open}
        onOpenChange={setOpen}
        icon={<Grid20Regular />}
        menu={
          <>
            <MenuItem onSelect={() => setView("Grid")}>Grid</MenuItem>
            <MenuItem onSelect={() => setView("List")}>List</MenuItem>
          </>
        }
      >
        View: {view}
      </MenuButton>
      <span className="text-caption1 text-foreground-3">Menu {open ? "open" : "closed"}</span>
    </div>
  );
}
```
