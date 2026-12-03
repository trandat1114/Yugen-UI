# Tag

Tag represents an attribute, filter or selected object; it can be dismissible or interactive.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/tag

A static Tag only displays content. A dismissible Tag is a button: click it or press Delete or Backspace to remove it. InteractionTag splits the main action from a separate X button. TagGroup lays out tags, supports arrow-key navigation and moves focus to the neighboring tag when one is removed.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Tag, InteractionTag, TagGroup } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Tag, InteractionTag, TagGroup } from "@/components/ui";
```

## Do

- Keep tag labels short (1–3 words); long labels are truncated with …
- Use TagGroup so tags wrap neatly and get keyboard navigation.
- Use the brand appearance sparingly, only for tags that need emphasis.

## Don't

- Don't use Tag instead of Button for the main action on a page.
- Don't use Tag to report status (success, error). Use Badge.
- Don't mix appearances in one group without a reason.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `appearance` | `"filled" \| "outline" \| "brand"` | `"filled"` | Tag style. |
| `size` | `"extra-small" \| "small" \| "medium"` | `"medium"` | Height 20 / 24 / 32px. |
| `shape` | `"rounded" \| "circular"` | `"rounded"` | Corner rounding. |
| `icon / media` | `ReactNode` | — | Icon or Avatar before the label. |
| `secondaryText` | `ReactNode` | — | Second line below the label. |
| `dismissible / onDismiss` | `boolean / (event, value) => void` | — | Turns the tag into a remove button. |
| `value` | `string` | — | Identifier; TagGroup.onDismiss receives this value. |
| `TagGroup.onDismiss` | `(value: string) => void` | — | Removes a tag from the group and manages focus. |
| `TagGroup.size / appearance / disabled` | `—` | — | Defaults for every tag in the group. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Tag

```tsx
<TagGroup aria-label="Topics">
  <Tag>Design</Tag>
  <Tag icon={<Calendar20Regular />}>Events</Tag>
  <Tag media={<Avatar name="Alex Chen" size={24} color="colorful" />}>Alex Chen</Tag>
  <Tag appearance="brand">New</Tag>
</TagGroup>
```

### Appearance

filled (default), outline, brand.

```tsx
<Tag>Filled</Tag>
<Tag appearance="outline">Outline</Tag>
<Tag appearance="brand">Brand</Tag>
```

### Size & shape

medium (32px), small (24px), extra-small (20px); rounded or circular.

```tsx
<Tag icon={<Globe20Regular />}>Medium</Tag>
<Tag size="small" icon={<Globe20Regular />}>Small</Tag>
<Tag size="extra-small" icon={<Globe20Regular />}>Extra small</Tag>
<Tag shape="circular" appearance="outline">Circular</Tag>
```

### Avatar & secondaryText

media places an Avatar flush with the edge; secondaryText adds a second line (size medium).

```tsx
<Tag shape="circular" media={<Avatar name="Maria Garcia" size={24} color="colorful" />}>Maria Garcia</Tag>
<Tag media={<Avatar name="Sam Lee" size={24} />} secondaryText="Software engineer">Sam Lee</Tag>
```

### Dismissible in a TagGroup

Click a tag or press Delete/Backspace to remove it; focus moves to the next tag.

```tsx
const [tags, setTags] = useState(["React", "TypeScript", "Tailwind CSS", "Radix UI"]);

<div className="flex flex-col items-center gap-3">
  <TagGroup aria-label="Filters" onDismiss={(value) => setTags((t) => t.filter((x) => x !== value))}>
    {tags.map((tag) => (
      <Tag key={tag} value={tag} dismissible>
        {tag}
      </Tag>
    ))}
  </TagGroup>
  {tags.length === 0 && (
    <Button size="small" onClick={() => setTags(["React", "TypeScript", "Tailwind CSS", "Radix UI"])}>
      Restore
    </Button>
  )}
</div>
```

### InteractionTag

The main action and the X button are separate focus stops.

```tsx
<TagGroup aria-label="Attendees">
  <InteractionTag media={<Avatar name="Priya Patel" size={24} color="colorful" />} dismissible>
    Priya Patel
  </InteractionTag>
  <InteractionTag appearance="outline" icon={<Location20Regular />} dismissible>
    Meeting room A
  </InteractionTag>
  <InteractionTag appearance="brand">Click only</InteractionTag>
</TagGroup>
```
