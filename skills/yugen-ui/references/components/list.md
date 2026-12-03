# List

List shows a vertical sequence of related items, keyboard navigable, with single or multiple selection.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/list

Each ListItem has media (Avatar / icon), a title, a description and an actions area. selectionMode turns on selection (multiselect shows a Checkbox); navigationMode="composite" lets → / ← move into and out of the buttons inside an item.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { List, ListItem } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { List, ListItem } from "@/components/ui";
```

## Do

- Give the List an aria-label, and each ListItem a stable value when selection is on.
- Use composite when items contain their own buttons or menus.
- Give each item one clear main action.

## Don't

- Don't nest a List in a ListItem. Use Tree for hierarchical data.
- Don't mark selected items with color alone; the checkbox / checkmark already covers this.
- Don't use List for data with several columns. Use Table.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selectionMode` | `"none" \| "single" \| "multiselect"` | `"none"` | Selection mode; multiselect shows a Checkbox. |
| `selectedItems / defaultSelectedItems` | `string[]` | — | Values of the selected items (controlled / uncontrolled). |
| `onSelectionChange` | `(selectedItems: string[]) => void` | — | Called when an item is selected or deselected. |
| `navigationMode` | `"items" \| "composite"` | `items when selection is on` | Arrow key navigation (roving tabindex). |
| `appearance` | `"default" \| "outline"` | `"default"` | outline: each item is a bordered card with rounded-xlarge corners. The old name variant is deprecated (removed in 1.0). |
| `ListItem.media / title / description / actions` | `ReactNode` | — | Content areas of the item. |
| `ListItem.onAction` | `(event) => void` | — | Main action on click / Enter. |
| `ListItem.value / disabled` | `string / boolean` | — | Identifier and disabled state. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### List

```tsx
function ListSelectionDemo() {
  const [selected, setSelected] = useState(["alex"]);
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <List selectionMode="multiselect" selectedItems={selected} onSelectionChange={setSelected} aria-label="Attendees">
        <ListItem value="alex" media={<Avatar name="Alex Chen" color="colorful" />} title="Alex Chen" description="Software engineer" />
        <ListItem value="maria" media={<Avatar name="Maria Garcia" color="colorful" />} title="Maria Garcia" description="Designer" />
        <ListItem value="sam" media={<Avatar name="Sam Lee" color="colorful" />} title="Sam Lee" description="Product manager" />
        <ListItem value="jordan" media={<Avatar name="Jordan Kim" color="colorful" />} title="Jordan Kim" description="QA engineer" />
      </List>
      <span className="text-caption1 text-foreground-3">{selected.length} selected · use ↑ ↓ and Space to select</span>
    </div>
  );
}
```

### Basic

A static List with an icon, title and description.

```tsx
<List aria-label="Recent files" className="w-full max-w-sm">
  <ListItem media={<Document20Regular />} title="Q3 report.docx" description="Edited 2 hours ago" />
  <ListItem media={<Image20Regular />} title="Cover image.png" description="Edited yesterday" />
  <ListItem media={<DocumentPdf20Regular />} title="Contract.pdf" description="Edited 3 days ago" />
</List>
```

### Single selection

selectionMode="single": the selected item gets a brand tint and a checkmark.

```tsx
<List selectionMode="single" defaultSelectedItems={["week"]} aria-label="Time range" className="w-full max-w-xs">
  <ListItem value="day" title="Today" />
  <ListItem value="week" title="Last 7 days" />
  <ListItem value="month" title="Last 30 days" />
</List>
```

### Outline & actions

appearance="outline" turns each item into a card; composite: → moves into the buttons, ← / Esc goes back to the item.

```tsx
<List navigationMode="composite" appearance="outline" aria-label="Inbox" className="w-full max-w-sm">
  <ListItem
    media={<Avatar name="Maria Garcia" color="colorful" />}
    title="Maria Garcia"
    description="Here's the new homepage design. Could you take a look?"
    actions={
      <>
        <Button appearance="subtle" size="small" icon={<Mail20Regular />} aria-label="Reply" />
        <Button appearance="subtle" size="small" icon={<Delete20Regular />} aria-label="Delete" />
      </>
    }
  />
  <ListItem
    media={<Avatar name="Sam Lee" color="colorful" />}
    title="Sam Lee"
    description="Sprint planning moved to Thursday at 10:00 AM."
    actions={
      <>
        <Button appearance="subtle" size="small" icon={<Mail20Regular />} aria-label="Reply" />
        <Button appearance="subtle" size="small" icon={<Delete20Regular />} aria-label="Delete" />
      </>
    }
  />
</List>
```
