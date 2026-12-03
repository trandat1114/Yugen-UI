# Sortable

Sortable reorders lists by drag and drop or with the keyboard; every step is announced to screen readers.

- Category: Utilities
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/sortable

Sortable is a list people can reorder: SortableItem is each item, SortableHandle its handle. Drag the handle with a mouse, pen or finger; an item swaps places once it passes the middle of its neighbor, and the frame scrolls by itself near its edges. With a keyboard: focus the handle, press Space or Enter to pick the item up, the arrow keys to move it, Space or Enter to drop it and Escape to cancel; each step is announced through useAnnounce. Without dragging, click a handle to pick its item up, then click another item's handle to put it there. `onValueChange` runs during the drag so the UI keeps up; save the order in `onSortEnd`. SortableGroup joins several lists (Kanban columns): items can move to another list, with the arrow keys across the list direction. When an item already uses Space / Enter for something else (a button, menu item or Tag), set `handle` to make the whole item the handle and `shortcuts` to move it with Alt + arrow keys; DataGridColumnPicker and TagPicker (`reorderable`) work this way. Horizontal and grid lists follow RTL; with reduced motion on, items swap without sliding. No drag-and-drop library underneath.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Sortable, SortableGroup, SortableItem, SortableHandle, arrayMove } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Sortable, SortableGroup, SortableItem, SortableHandle, arrayMove } from "@/components/ui";
```

## Do

- Save the order in onSortEnd; onValueChange also runs during the drag.
- Give SortableItem a `label` when the item has a lot of text, so announcements stay short.
- Add Move up / down commands when people may not notice the handle.

## Don't

- Don't put a SortableHandle inside an item with role option or menuitem: those can't contain buttons. Use `handle` and `shortcuts`.
- Don't make a list draggable when its order is automatic (by date, by name).
- Don't change an item's id between renders: `key` and `value` must stay stable.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string[]` | — | Item ids in order. Leave it out inside a SortableGroup. |
| `onValueChange` | `(value: string[]) => void` | — | Called each time the order changes, including during a drag; Escape calls it again with the order from pick-up. |
| `onSortStart` | `(data: { item, from }) => void` | — | When an item is picked up. |
| `onSortEnd` | `(data: { item, from, to, canceled }) => void` | — | Once per drop, including moves with the shortcut. `from` / `to` are `{ list, index }`; `canceled` on Escape. Save the order here. |
| `orientation` | `"vertical" \| "horizontal" \| "grid"` | `"vertical"` | The list direction: which arrow keys move an item and how the drop position is found while dragging. |
| `listId` | `string` | — | The list's key in the SortableGroup `value`. |
| `label` | `string` | — | The list name in announcements when an item changes lists. Defaults to aria-label / aria-labelledby. |
| `disabled` | `boolean` | `false` | Items in this list can't be dragged and other items can't be dropped in. |
| `asChild` | `boolean` | `false` | Attach to the child element (List, ul, tbody) instead of rendering a div. |
| `SortableGroup.value` | `Record<string, string[]>` | — | The order of every list, by listId. |
| `SortableGroup.onValueChange` | `(value: Record<string, string[]>) => void` | — | Like Sortable's onValueChange, for the whole group. |
| `SortableGroup.onSortStart / onSortEnd` | `(data) => void` | — | Like Sortable's; `from.list` / `to.list` tell which list the item is in. |
| `SortableItem.value` | `string` | — | The item id, present in the list's value. |
| `SortableItem.label` | `string` | — | The item name in announcements and in the handle label. Defaults to the item's text. |
| `SortableItem.disabled` | `boolean` | `false` | Can't be picked up; the item still moves aside when others pass. |
| `SortableItem.handle` | `boolean` | `false` | The whole item is the handle for mouse / touch dragging. |
| `SortableItem.shortcuts` | `boolean` | `false` | Alt + arrow keys on the item move it right away, without picking it up. |
| `SortableItem.asChild` | `boolean` | `false` | Attach to the child element (ListItem, li, tr, Card) instead of rendering a div. |
| `SortableHandle.asChild` | `boolean` | `false` | Use the child element as the handle instead of the default icon button. |
| `arrayMove(array, from, to)` | `T[]` | — | A new array with the element at `from` moved to `to`. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Sortable

Shared setup used by the example:

```tsx
const TASKS = [
  { id: "login", title: "Sign-in screen", description: "Due Friday" },
  { id: "orders", title: "Order list", description: "Waiting on API" },
  { id: "payment", title: "Payment", description: "High priority" },
  { id: "docs", title: "Release notes", description: "After launch" },
];
```

```tsx
function TaskList() {
  const [order, setOrder] = useState(() => TASKS.map((t) => t.id));
  return (
    <Sortable asChild value={order} onValueChange={setOrder}>
      <List aria-label="Tasks" appearance="outline" className="w-full max-w-md">
        {order.map((id) => {
          const task = TASKS.find((t) => t.id === id)!;
          return (
            <SortableItem key={id} value={id} label={task.title} asChild>
              <ListItem media={<SortableHandle />} title={task.title} description={task.description} />
            </SortableItem>
          );
        })}
      </List>
    </Sortable>
  );
}
```

### Horizontal

orientation="horizontal": ← → move the item, flipped in RTL.

```tsx
function Priorities() {
  const [order, setOrder] = useState(["Fast", "Cheap", "Durable"]);
  return (
    <Sortable orientation="horizontal" value={order} onValueChange={setOrder} role="list" aria-label="Priority order" className="flex gap-2">
      {order.map((name, i) => (
        <SortableItem
          key={name}
          value={name}
          label={name}
          role="listitem"
          className="flex items-center gap-1 rounded-large border border-stroke-1 bg-background-1 py-1 ps-1 pe-3"
        >
          <SortableHandle />
          <span className="text-caption1 text-foreground-3">{i + 1}</span>
          {name}
        </SortableItem>
      ))}
    </Sortable>
  );
}
```

### Grid

orientation="grid": items wrap; ← → go to the next item, ↑ ↓ to the row above or below.

```tsx
const PHOTOS = ["Sakura", "Fuji", "Kyoto", "Nara", "Nikko", "Osaka"];

function Gallery() {
  const [order, setOrder] = useState(PHOTOS);
  return (
    <Sortable orientation="grid" value={order} onValueChange={setOrder} role="list" aria-label="Album photos" className="grid w-full max-w-sm grid-cols-3 gap-2">
      {order.map((name) => (
        <SortableItem
          key={name}
          value={name}
          label={name}
          role="listitem"
          className="relative flex aspect-square items-end rounded-large bg-brand-background-2 p-2 text-caption1 text-brand-foreground-2"
        >
          <SortableHandle className="absolute inset-e-1 top-1" />
          {name}
        </SortableItem>
      ))}
    </Sortable>
  );
}
```

### Kanban: SortableGroup

Each column is a Sortable with a `listId`; SortableGroup holds the order of every column. With a keyboard, ← → move a card to the next column. The column receiving a card has `data-over`. `onSortEnd` runs once on drop: the place to save.

Shared setup used by the example:

```tsx
const CARDS: Record<string, string> = {
  login: "Sign-in screen",
  orders: "Order list",
  payment: "Payment",
  docs: "Release notes",
  search: "Search",
};
const COLUMNS = [
  { id: "todo", title: "To do" },
  { id: "doing", title: "In progress" },
  { id: "done", title: "Done" },
];
```

```tsx
function Board() {
  const [board, setBoard] = useState<Record<string, string[]>>({
    todo: ["login", "orders", "search"],
    doing: ["payment"],
    done: ["docs"],
  });
  const [saved, setSaved] = useState("");
  return (
    <div className="w-full space-y-2">
      <div className="grid gap-3 sm:grid-cols-3">
        <SortableGroup
          value={board}
          onValueChange={setBoard}
          onSortEnd={({ item, to, canceled }) => {
            if (!canceled) setSaved(`Saved: ${CARDS[item]} in ${COLUMNS.find((c) => c.id === to.list)?.title}.`);
          }}
        >
          {COLUMNS.map((column) => (
            <div key={column.id} className="flex flex-col gap-2 rounded-large bg-background-2 p-2">
              <h3 className="px-1 text-body1 font-semibold">{column.title}</h3>
              <Sortable
                listId={column.id}
                role="list"
                aria-label={column.title}
                className="flex min-h-24 flex-1 flex-col gap-2 rounded-medium transition-colors data-over:bg-background-3"
              >
                {board[column.id].map((id) => (
                  <SortableItem
                    key={id}
                    value={id}
                    label={CARDS[id]}
                    role="listitem"
                    className="flex items-center gap-2 rounded-medium border border-stroke-2 bg-background-1 p-2 text-body1"
                  >
                    <SortableHandle />
                    {CARDS[id]}
                  </SortableItem>
                ))}
              </Sortable>
            </div>
          ))}
        </SortableGroup>
      </div>
      <p className="text-caption1 text-foreground-3">{saved}</p>
    </div>
  );
}
```

### Move up / down commands

Add commands in a menu for people who don't notice the handle. arrayMove returns a new array; useAnnounce reads the new position as dragging does.

```tsx
function Playlist() {
  const [songs, setSongs] = useState(["Cherry Blossom", "June Rain", "Night Sea", "Monsoon"]);
  const { announce } = useAnnounce();
  const move = (from: number, to: number) => {
    setSongs(arrayMove(songs, from, to));
    announce(`${songs[from]}: position ${to + 1} of ${songs.length}.`);
  };
  return (
    <Sortable asChild value={songs} onValueChange={setSongs}>
      <List aria-label="Playlist" className="w-full max-w-md">
        {songs.map((song, i) => (
          <SortableItem key={song} value={song} label={song} asChild>
            <ListItem
              media={<SortableHandle />}
              title={song}
              actions={
                <Menu>
                  <MenuTrigger asChild>
                    <Button appearance="subtle" icon={<MoreHorizontal20Regular />} aria-label={`Options for ${song}`} />
                  </MenuTrigger>
                  <MenuPopover align="end">
                    <MenuItem disabled={i === 0} onSelect={() => move(i, 0)}>
                      Move to top
                    </MenuItem>
                    <MenuItem disabled={i === 0} onSelect={() => move(i, i - 1)}>
                      Move up
                    </MenuItem>
                    <MenuItem disabled={i === songs.length - 1} onSelect={() => move(i, i + 1)}>
                      Move down
                    </MenuItem>
                  </MenuPopover>
                </Menu>
              }
            />
          </SortableItem>
        ))}
      </List>
    </Sortable>
  );
}
```

### The whole item as handle

A button already uses Space / Enter to open: `handle` lets the whole button be dragged (a click without dragging is still a click; on touch screens, hold briefly then drag), `shortcuts` moves it with Alt + arrow keys. The buttons wrap in narrow frames, hence orientation="grid".

```tsx
function PinnedApps() {
  const [apps, setApps] = useState(["Mail", "Calendar", "Files", "Notes"]);
  const [opened, setOpened] = useState("");
  return (
    <div className="space-y-2">
      <Sortable orientation="grid" value={apps} onValueChange={setApps} role="group" aria-label="Pinned apps" className="flex flex-wrap gap-2">
        {apps.map((app) => (
          <SortableItem key={app} value={app} asChild handle shortcuts>
            <Button onClick={() => setOpened(app)}>{app}</Button>
          </SortableItem>
        ))}
      </Sortable>
      <p className="text-caption1 text-foreground-3">{opened && `Opened ${opened}.`}</p>
    </div>
  );
}
```
