# Focus management

useArrowNavigationGroup and useFocusableGroup manage keyboard focus for groups of elements, like Fluent's Tabster.

- Category: Utilities
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/focusmanagement

useArrowNavigationGroup uses a roving tabindex: Tab enters or leaves the group in one step, the arrow keys move between items (axis horizontal / vertical / both / grid), Home/End jump to the first/last item, circular wraps around and memorizeCurrent remembers the position. ←/→ flip in RTL. useFocusableGroup turns the container into a single Tab stop: Enter moves inside, Esc moves back out. Combine the two hooks to navigate between cards. Spread the whole hook result onto the container.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { useArrowNavigationGroup, useFocusableGroup } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { useArrowNavigationGroup, useFocusableGroup } from "@/components/ui";
```

## Do

- Use arrow navigation for toolbars, lists and tile grids: any group of many similar items.
- Set a suitable role and aria-label on the container (toolbar, group, list).
- Add useFocusableGroup for cards that contain several buttons.

## Don't

- Don't put text inputs inside an arrow group (the arrow keys move the caret).
- Don't set tabIndex on the children yourself. The hook manages the roving tabindex.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `axis` | `"horizontal" \| "vertical" \| "both" \| "grid"` | `"vertical"` | Which arrow keys are used. |
| `circular` | `boolean` | `false` | Wraps around at both ends. |
| `memorizeCurrent` | `boolean` | `false` | Tabbing back into the group focuses the most recently focused item. |
| `tabbable` | `boolean` | `false` | Keeps every item in the Tab order (turns off the roving tabindex). |
| `role` | `AriaRole` | — | Returned in the props object as well. |
| `useFocusableGroup({ tabBehavior })` | `"limited" \| "limited-trap-focus" \| "unlimited"` | `"limited"` | limited: Enter to go in, Esc to go out · trap: Tab cycles inside · unlimited: Tab moves through the items. |
| `(returns)` | `{ ref, onKeyDown, onFocus, onBlur, … }` | — | Spread it onto the container. If you need your own handlers, merge them with the returned ones. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Focus management

```tsx
function ArrowNavDemo() {
  const nav = useArrowNavigationGroup({ axis: "horizontal", circular: true });
  return (
    <div {...nav} role="toolbar" aria-label="Formatting" className="flex gap-1 rounded-medium bg-background-1 p-1 shadow-4">
      <Button appearance="subtle" icon={<TextBold20Regular />} aria-label="Bold" />
      <Button appearance="subtle" icon={<TextItalic20Regular />} aria-label="Italic" />
      <Button appearance="subtle" icon={<TextUnderline20Regular />} aria-label="Underline" />
      <Button appearance="subtle" icon={<TextAlignLeft20Regular />} aria-label="Align left" />
    </div>
  );
}
```

### Grid & memorizeCurrent

↑/↓ follow the visual columns, ←/→ follow the order. Tabbing out and back in returns to the item you left.

```tsx
function GridNavDemo() {
  const nav = useArrowNavigationGroup({ axis: "grid", memorizeCurrent: true });
  return (
    <div {...nav} role="group" aria-label="Apps" className="grid grid-cols-3 gap-2">
      {["Mail", "Calendar", "Contacts", "Files", "Notes", "To Do", "Photos", "Maps", "Settings"].map((app) => (
        <Button key={app} className="w-28">
          {app}
        </Button>
      ))}
    </div>
  );
}
```

### Vertical, circular

axis="vertical" + circular: ↓ on the last item goes back to the first.

```tsx
function VerticalNavDemo() {
  const nav = useArrowNavigationGroup({ axis: "vertical", circular: true });
  return (
    <div {...nav} role="group" aria-label="Folders" className="flex w-56 flex-col gap-0.5 rounded-medium bg-background-1 p-1 shadow-4">
      {["Inbox", "Sent", "Drafts", "Archive"].map((folder) => (
        <Button key={folder} appearance="subtle" className="justify-start">
          {folder}
        </Button>
      ))}
    </div>
  );
}
```

### useFocusableGroup inside an arrow group

←/→ move between cards; Enter goes into a card, Tab cycles through its buttons (limited-trap-focus), Esc returns to the card.

```tsx
function FocusableCard({ title }: { title: string }) {
  const group = useFocusableGroup({ tabBehavior: "limited-trap-focus" });
  return (
    <div {...group} role="listitem" aria-label={title} className="flex w-56 flex-col gap-2 rounded-medium bg-background-1 p-3 shadow-4">
      <span className="text-subtitle2 font-semibold">{title}</span>
      <div className="flex gap-1">
        <Button size="small" icon={<Heart20Regular />}>Like</Button>
        <Button size="small" icon={<Share20Regular />}>Share</Button>
      </div>
    </div>
  );
}

function CardGroupDemo() {
  const nav = useArrowNavigationGroup({ axis: "horizontal" });
  return (
    <div {...nav} role="list" aria-label="Posts" className="flex flex-wrap gap-3">
      {["Introducing Yugen UI", "The Sakura palette"].map((title) => (
        <FocusableCard key={title} title={title} />
      ))}
    </div>
  );
}
```
