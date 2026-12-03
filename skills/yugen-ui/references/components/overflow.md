# Overflow

Overflow moves items that don't fit the available width into a "…" menu button, in priority order.

- Category: Layout
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/overflow

Wrap the container (Toolbar, TabsList, Breadcrumb, TagGroup or a flex div) in `<Overflow>` and each item in `<OverflowItem id priority>`. Sizes are measured with ResizeObserver and cached. Hidden items stay mounted but get `hidden` + `data-overflowing`, so they can't receive focus. The menu button uses `useOverflowMenu()` (ref + number of hidden items) and `useOverflowItems()` (ids of the hidden items, in order) to render the matching MenuItems. The first render (and SSR) always shows every item. RTL works because only widths are measured, with no left/right assumptions.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Overflow, OverflowItem, OverflowDivider, useOverflowMenu, useOverflowItems } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Overflow, OverflowItem, OverflowDivider, useOverflowMenu, useOverflowItems } from "@/components/ui";
```

## Do

- Only render the menu button when `isOverflowing`, and attach the `ref` from `useOverflowMenu()` to its outermost element.
- Give important or selected items (active tab, current page) a high priority so they don't get hidden.
- Give the container a width that doesn't depend on its content (block, `w-full`, `flex-1`). Overflow adds `w-full min-w-0` itself.

## Don't

- Don't keep the menu button visible all the time. Overflow only reserves space for it when items are hidden.
- Don't use Overflow for readable paragraph content. Truncate or wrap the text instead.
- Don't put items with a flexible width (flex-1) inside: each item must have its natural size.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Overflow.children` | `ReactElement` | — | A single container that forwards its ref and accepts className. |
| `overflowAxis` | `"horizontal" \| "vertical"` | `"horizontal"` | Measured axis (vertical needs a container with a fixed height). |
| `overflowDirection` | `"end" \| "start"` | `"end"` | Among items with the same priority, hide from the end or from the start. |
| `minimumVisible` | `number` | `0` | Number of items that always stay visible. |
| `padding` | `number` | `0` | Extra space (px) reserved at the end; the menu button is already measured. |
| `onOverflowChange` | `({ hiddenIds, visibleIds }) => void` | — | Called when the set of hidden items changes. |
| `OverflowItem.id / priority / groupId` | `string / number / string` | `— / 0 / —` | Identifier, priority (higher stays longer), group. |
| `OverflowDivider.groupId` | `string` | — | The divider hides when every item in its group is hidden (no ref-forwarding child needed). |
| `useOverflowMenu<T>()` | `{ ref, overflowCount, isOverflowing }` | — | For the "…" menu button. |
| `useOverflowItems()` | `string[]` | — | Ids of the hidden items, in DOM order. |
| `useIsOverflowItemVisible(id) / useIsOverflowGroupVisible(groupId)` | `boolean / "visible" \| "overflow" \| "hidden"` | — | State of one item / one group. |
| `computeOverflow(input)` | `(input) => { visibleIds, hiddenIds }` | — | The pure algorithm (no DOM), for tests or custom layouts. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Overflow

```tsx
const ACTIONS = [
  { id: "new", label: "New", icon: <DocumentAdd20Regular /> },
  { id: "save", label: "Save", icon: <Save20Regular /> },
  { id: "cut", label: "Cut", icon: <Cut20Regular /> },
  { id: "copy", label: "Copy", icon: <Copy20Regular /> },
  { id: "paste", label: "Paste", icon: <ClipboardPaste20Regular /> },
  { id: "share", label: "Share", icon: <Share20Regular /> },
  { id: "print", label: "Print", icon: <Print20Regular /> },
  { id: "delete", label: "Delete", icon: <Delete20Regular /> },
];

function ToolbarOverflowMenu({ actions }: { actions: typeof ACTIONS }) {
  const { ref, overflowCount, isOverflowing } = useOverflowMenu<HTMLButtonElement>();
  const hiddenIds = useOverflowItems();
  if (!isOverflowing) return null;
  return (
    <Menu>
      <MenuTrigger asChild>
        <ToolbarButton ref={ref} icon={<MoreHorizontal20Regular />} aria-label={`${overflowCount} more items`} />
      </MenuTrigger>
      <MenuPopover align="end">
        {actions
          .filter((a) => hiddenIds.includes(a.id))
          .map((a) => (
            <MenuItem key={a.id} icon={a.icon}>
              {a.label}
            </MenuItem>
          ))}
      </MenuPopover>
    </Menu>
  );
}

function OverflowToolbarDemo() {
  const [width, setWidth] = useState([100]);
  return (
    <div className="flex w-full flex-col gap-3">
      <Slider label="Container width (%)" showValue value={width} onValueChange={setWidth} min={25} max={100} />
      <div style={{ inlineSize: `${width[0]}%` }} className="rounded-xlarge border border-stroke-2">
        <Overflow>
          <Toolbar aria-label="Document">
            {ACTIONS.map((a) => (
              <OverflowItem key={a.id} id={a.id}>
                <ToolbarButton icon={a.icon}>{a.label}</ToolbarButton>
              </OverflowItem>
            ))}
            <ToolbarOverflowMenu actions={ACTIONS} />
          </Toolbar>
        </Overflow>
      </div>
    </div>
  );
}
```

### Priority & minimumVisible

Higher priority stays visible longer: edit (3) → share (2) → delete (1) → the rest. minimumVisible={1} keeps at least one button even in a very narrow container.

Shared setup used by the example:

```tsx
const ACTIONS = [
  { id: "new", label: "New", icon: <DocumentAdd20Regular /> },
  { id: "save", label: "Save", icon: <Save20Regular /> },
  { id: "cut", label: "Cut", icon: <Cut20Regular /> },
  { id: "copy", label: "Copy", icon: <Copy20Regular /> },
  { id: "paste", label: "Paste", icon: <ClipboardPaste20Regular /> },
  { id: "share", label: "Share", icon: <Share20Regular /> },
  { id: "print", label: "Print", icon: <Print20Regular /> },
  { id: "delete", label: "Delete", icon: <Delete20Regular /> },
];

function ToolbarOverflowMenu({ actions }: { actions: typeof ACTIONS }) {
  const { ref, overflowCount, isOverflowing } = useOverflowMenu<HTMLButtonElement>();
  const hiddenIds = useOverflowItems();
  if (!isOverflowing) return null;
  return (
    <Menu>
      <MenuTrigger asChild>
        <ToolbarButton ref={ref} icon={<MoreHorizontal20Regular />} aria-label={`${overflowCount} more items`} />
      </MenuTrigger>
      <MenuPopover align="end">
        {actions
          .filter((a) => hiddenIds.includes(a.id))
          .map((a) => (
            <MenuItem key={a.id} icon={a.icon}>
              {a.label}
            </MenuItem>
          ))}
      </MenuPopover>
    </Menu>
  );
}
```

```tsx
const DOC_ACTIONS = [
  { id: "edit", label: "Edit", icon: <Edit20Regular />, priority: 3 },
  { id: "share", label: "Share", icon: <Share20Regular />, priority: 2 },
  { id: "link", label: "Copy link", icon: <Link20Regular />, priority: 0 },
  { id: "print", label: "Print", icon: <Print20Regular />, priority: 0 },
  { id: "delete", label: "Delete", icon: <Delete20Regular />, priority: 1 },
];

function OverflowPriorityDemo() {
  return (
    <div className="w-full max-w-80 rounded-xlarge border border-stroke-2">
      <Overflow minimumVisible={1}>
        <Toolbar aria-label="Document actions">
          {DOC_ACTIONS.map((a) => (
            <OverflowItem key={a.id} id={a.id} priority={a.priority}>
              <ToolbarButton icon={a.icon}>{a.label}</ToolbarButton>
            </OverflowItem>
          ))}
          <ToolbarOverflowMenu actions={DOC_ACTIONS} />
        </Toolbar>
      </Overflow>
    </div>
  );
}
```

### Tabs

The selected tab has priority 1, so it is always visible; picking a tab from the menu brings it back out. The menu button sits outside TabsList (a tablist should only contain tabs).

```tsx
const TABS = ["Overview", "Activity", "Members", "Files", "Calendar", "Reports", "Integrations", "Settings"];

function TabsOverflowMenu({ value, onSelect }: { value: string; onSelect: (tab: string) => void }) {
  const { ref, overflowCount, isOverflowing } = useOverflowMenu<HTMLButtonElement>();
  const hiddenIds = useOverflowItems();
  if (!isOverflowing) return null;
  return (
    <Menu>
      <MenuTrigger asChild>
        <ToolbarButton ref={ref} icon={<MoreHorizontal20Regular />} aria-label={`${overflowCount} more tabs`} />
      </MenuTrigger>
      <MenuPopover align="end">
        <MenuRadioGroup value={value} onValueChange={onSelect}>
          {hiddenIds.map((id) => (
            <MenuItemRadio key={id} value={id}>
              {id}
            </MenuItemRadio>
          ))}
        </MenuRadioGroup>
      </MenuPopover>
    </Menu>
  );
}

function OverflowTabsDemo() {
  const [tab, setTab] = useState("Overview");
  return (
    <Tabs value={tab} onValueChange={setTab} className="w-full max-w-120">
      <Overflow>
        <div className="flex items-center">
          <TabsList aria-label="Project">
            {TABS.map((t) => (
              <OverflowItem key={t} id={t} priority={t === tab ? 1 : 0}>
                <TabsTrigger value={t}>{t}</TabsTrigger>
              </OverflowItem>
            ))}
          </TabsList>
          <TabsOverflowMenu value={tab} onSelect={setTab} />
        </div>
      </Overflow>
    </Tabs>
  );
}
```

### Breadcrumb & OverflowDivider

Each item has its own groupId, and OverflowDivider hides with its group. The first item and the current page have priority 1; the middle items collapse into "…". Drag the corner of the frame to change its width.

```tsx
const PATH = [
  { id: "home", label: "Home" },
  { id: "docs", label: "Docs" },
  { id: "components", label: "Components" },
  { id: "inputs", label: "Inputs" },
  { id: "pickers", label: "Pickers" },
  { id: "timepicker", label: "TimePicker" },
];

function BreadcrumbOverflowMenu() {
  const { ref, overflowCount, isOverflowing } = useOverflowMenu<HTMLLIElement>();
  const hiddenIds = useOverflowItems();
  if (!isOverflowing) return null;
  return (
    <>
      <BreadcrumbItem ref={ref}>
        <BreadcrumbOverflow
          label={`${overflowCount} more items`}
          items={PATH.filter((p) => hiddenIds.includes(p.id)).map((p) => ({ key: p.id, label: p.label }))}
        />
      </BreadcrumbItem>
      <BreadcrumbDivider />
    </>
  );
}

function OverflowBreadcrumbDemo() {
  return (
    <div className="w-full max-w-100 resize-x overflow-hidden rounded-xlarge border border-stroke-2 p-1">
      <Overflow>
        <Breadcrumb>
          {PATH.map((p, i) => {
            const last = i === PATH.length - 1;
            return (
              <Fragment key={p.id}>
                <OverflowItem id={p.id} groupId={p.id} priority={i === 0 || last ? 1 : 0}>
                  <BreadcrumbItem>
                    <BreadcrumbButton current={last}>{p.label}</BreadcrumbButton>
                  </BreadcrumbItem>
                </OverflowItem>
                {!last && (
                  <OverflowDivider groupId={p.id}>
                    <BreadcrumbDivider />
                  </OverflowDivider>
                )}
                {i === 0 && <BreadcrumbOverflowMenu />}
              </Fragment>
            );
          })}
        </Breadcrumb>
      </Overflow>
    </div>
  );
}
```

### TagGroup "+N"

Tags that don't fit on one line collapse into a "+N" InteractionTag that opens a menu.

```tsx
const SKILLS = ["React", "TypeScript", "Tailwind CSS", "Radix UI", "Fluent 2", "Vite", "Vitest", "Playwright", "Node.js"];

function TagOverflowMenu() {
  const { ref, overflowCount, isOverflowing } = useOverflowMenu<HTMLButtonElement>();
  const hiddenIds = useOverflowItems();
  if (!isOverflowing) return null;
  return (
    <Menu>
      <MenuTrigger asChild>
        <InteractionTag ref={ref} appearance="brand" aria-label={`${overflowCount} more skills`}>
          <span dir="ltr">+{overflowCount}</span>
        </InteractionTag>
      </MenuTrigger>
      <MenuPopover>
        {hiddenIds.map((id) => (
          <MenuItem key={id}>{id}</MenuItem>
        ))}
      </MenuPopover>
    </Menu>
  );
}

function OverflowTagGroupDemo() {
  return (
    <div className="w-full max-w-90">
      <Overflow>
        <TagGroup size="small" aria-label="Skills">
          {SKILLS.map((s) => (
            <OverflowItem key={s} id={s}>
              <Tag>{s}</Tag>
            </OverflowItem>
          ))}
          <TagOverflowMenu />
        </TagGroup>
      </Overflow>
    </div>
  );
}
```
