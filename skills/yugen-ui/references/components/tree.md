# Tree

Tree shows hierarchical data as expandable / collapsible branches, like a folder tree or a navigation catalog.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/tree

A TreeItem is a branch or a leaf; put a Tree inside a branch to add a child level, indented automatically through --tree-level. Keyboard: ↑ ↓ move, → opens / moves into the children, ← closes / goes back to the parent, Enter selects.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Tree, TreeItem, TreeItemLayout } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Tree, TreeItem, TreeItemLayout } from "@/components/ui";
```

## Do

- Give the Tree an aria-label, and a stable value to each TreeItem you need to control.
- Use a leading icon (Folder / Document) to tell item types apart.
- Keep the depth to 3–4 levels at most so the tree is easy to scan.

## Don't

- Don't use Tree for a flat list. Use List.
- Don't put important actions only in the hidden actions area; provide another way to reach them.
- Don't give folder icons the brand color.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Tree.size` | `"small" \| "medium"` | `"medium"` | Row height 24 / 32px. |
| `Tree.appearance` | `"subtle" \| "transparent"` | `"subtle"` | Background on hover. |
| `Tree.openItems / defaultOpenItems / onOpenChange` | `string[] / (openItems, { value, open }) => void` | — | Open branches. |
| `Tree.selectionMode / selectedValue / onSelectionChange` | `"none" \| "single" / string / (value) => void` | `"none"` | Single selection (aria-selected). |
| `TreeItem.itemType` | `"branch" \| "leaf"` | — | A branch with a subtree, or a leaf item. |
| `TreeItem.value` | `string` | — | Identifier used by openItems / selectedValue. |
| `TreeItemLayout.iconBefore / iconAfter / aside / actions / expandIcon` | `ReactNode` | — | Areas of the row; actions appear only on hover / focus. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Tree

```tsx
<Tree aria-label="Project files" defaultOpenItems={["src", "components"]} className="w-72">
  <TreeItem itemType="branch" value="src">
    <TreeItemLayout iconBefore={<Folder20Regular />}>src</TreeItemLayout>
    <Tree>
      <TreeItem itemType="branch" value="components">
        <TreeItemLayout
          iconBefore={<Folder20Regular />}
          aside={
            <Badge appearance="tint" color="informative" size="small">
              3
            </Badge>
          }
        >
          components
        </TreeItemLayout>
        <Tree>
          <TreeItem itemType="leaf" value="button">
            <TreeItemLayout iconBefore={<DocumentText20Regular />}>Button.tsx</TreeItemLayout>
          </TreeItem>
          <TreeItem itemType="leaf" value="card">
            <TreeItemLayout iconBefore={<DocumentText20Regular />}>Card.tsx</TreeItemLayout>
          </TreeItem>
          <TreeItem itemType="leaf" value="tree">
            <TreeItemLayout iconBefore={<DocumentText20Regular />}>Tree.tsx</TreeItemLayout>
          </TreeItem>
        </Tree>
      </TreeItem>
      <TreeItem itemType="leaf" value="main">
        <TreeItemLayout iconBefore={<DocumentText20Regular />}>main.tsx</TreeItemLayout>
      </TreeItem>
    </Tree>
  </TreeItem>
  <TreeItem itemType="branch" value="public">
    <TreeItemLayout iconBefore={<Folder20Regular />}>public</TreeItemLayout>
    <Tree>
      <TreeItem itemType="leaf" value="favicon">
        <TreeItemLayout iconBefore={<Image20Regular />}>favicon.svg</TreeItemLayout>
      </TreeItem>
    </Tree>
  </TreeItem>
  <TreeItem itemType="leaf" value="package">
    <TreeItemLayout iconBefore={<Document20Regular />}>package.json</TreeItemLayout>
  </TreeItem>
</Tree>
```

### Small size

24px rows, caption1 text, 16px icons.

```tsx
<Tree size="small" aria-label="Documents" defaultOpenItems={["docs"]} className="w-60">
  <TreeItem itemType="branch" value="docs">
    <TreeItemLayout iconBefore={<Folder20Regular />}>Documents</TreeItemLayout>
    <Tree>
      <TreeItem itemType="leaf">
        <TreeItemLayout iconBefore={<Document20Regular />}>Plan.docx</TreeItemLayout>
      </TreeItem>
      <TreeItem itemType="leaf">
        <TreeItemLayout iconBefore={<DocumentPdf20Regular />}>Contract.pdf</TreeItemLayout>
      </TreeItem>
    </Tree>
  </TreeItem>
  <TreeItem itemType="leaf">
    <TreeItemLayout iconBefore={<Image20Regular />}>Cover image.png</TreeItemLayout>
  </TreeItem>
</Tree>
```

### Transparent & actions

appearance="transparent" removes the hover background; actions appear only on hover or focus.

```tsx
<Tree appearance="transparent" aria-label="Channels" defaultOpenItems={["design"]} className="w-64">
  <TreeItem itemType="branch" value="design">
    <TreeItemLayout
      iconBefore={<People20Regular />}
      actions={<Button appearance="subtle" size="small" icon={<MoreHorizontal20Regular />} aria-label="Team options" />}
    >
      Design team
    </TreeItemLayout>
    <Tree>
      <TreeItem itemType="leaf">
        <TreeItemLayout actions={<Button appearance="subtle" size="small" icon={<MoreHorizontal20Regular />} aria-label="Channel options" />}>
          General
        </TreeItemLayout>
      </TreeItem>
      <TreeItem itemType="leaf">
        <TreeItemLayout iconAfter={<Star20Regular />}>Announcements</TreeItemLayout>
      </TreeItem>
    </Tree>
  </TreeItem>
</Tree>
```

### Selection

selectionMode="single": click or press Enter to select; the selected item gets a brand tint and an indicator bar.

```tsx
function TreeSelectionDemo() {
  const [selected, setSelected] = useState("work");
  return (
    <div className="flex w-64 flex-col gap-2">
      <Tree aria-label="Mail folders" selectionMode="single" selectedValue={selected} onSelectionChange={setSelected} defaultOpenItems={["inbox"]}>
        <TreeItem itemType="branch" value="inbox">
          <TreeItemLayout iconBefore={<Mail20Regular />}>Inbox</TreeItemLayout>
          <Tree>
            <TreeItem itemType="leaf" value="work">
              <TreeItemLayout>Work</TreeItemLayout>
            </TreeItem>
            <TreeItem itemType="leaf" value="family">
              <TreeItemLayout>Family</TreeItemLayout>
            </TreeItem>
          </Tree>
        </TreeItem>
        <TreeItem itemType="leaf" value="sent">
          <TreeItemLayout iconBefore={<Send20Regular className="rtl:-scale-x-100" />}>Sent</TreeItemLayout>
        </TreeItem>
        <TreeItem itemType="leaf" value="archive">
          <TreeItemLayout iconBefore={<Archive20Regular />}>Archive</TreeItemLayout>
        </TreeItem>
      </Tree>
      <span className="text-caption1 text-foreground-3">Selected: {selected}</span>
    </div>
  );
}
```
