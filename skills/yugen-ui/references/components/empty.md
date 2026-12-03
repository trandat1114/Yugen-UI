# Empty

Empty shows a blank state when there's no data yet, with an explanation and a next step.

- Category: Feedback
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/empty

Compose it from EmptyHeader, EmptyMedia (an icon in a 48px tile, or an Avatar), EmptyTitle, EmptyDescription and EmptyContent for the actions. The outline variant has a dashed border, which suits empty content areas in a page or a file drop zone.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent,
} from "@/components/ui";
```

## Do

- Explain why it's empty and what people should do next.
- Offer at most 1 primary action and 1 secondary action.
- Use an icon that fits the context (folder, search, inbox…).

## Don't

- Don't just write “No data” without any guidance.
- Don't use the brand color or a large gradient for the icon tile.
- Don't use Empty for loading errors. Use MessageBar with intent error.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Empty.variant` | `"default" \| "outline"` | `"default"` | outline: dashed stroke-1 border, 12px radius. |
| `EmptyMedia.variant` | `"icon" \| "default"` | `"icon"` | icon: 48px tile on background-4; default: rendered as is (Avatar, image). |
| `EmptyTitle` | `ReactNode` | — | Title in subtitle1 semibold. |
| `EmptyDescription` | `ReactNode` | — | Description in body1 foreground-3; links inside get the link color automatically. |
| `EmptyContent` | `ReactNode` | — | Action area (Button, Link). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Empty

```tsx
<Empty variant="outline" className="max-w-md">
  <EmptyHeader>
    <EmptyMedia>
      <FolderOpen24Regular />
    </EmptyMedia>
    <EmptyTitle>No projects yet</EmptyTitle>
    <EmptyDescription>You haven't created any projects. Start your first one or import one from a file.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button appearance="primary" icon={<Add20Regular />}>Create project</Button>
    <Button>Import project</Button>
  </EmptyContent>
</Empty>
```

### No results

The default variant (no border) on a search page.

```tsx
<Empty>
  <EmptyHeader>
    <EmptyMedia>
      <SearchInfo24Regular />
    </EmptyMedia>
    <EmptyTitle>No results found</EmptyTitle>
    <EmptyDescription>Try a different keyword or remove some filters.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button appearance="subtle">Clear filters</Button>
  </EmptyContent>
</Empty>
```

### With Avatar

EmptyMedia variant="default" to hold an Avatar or an illustration.

```tsx
<Empty>
  <EmptyHeader>
    <EmptyMedia variant="default">
      <Avatar name="Alex Chen" size={64} color="colorful" />
    </EmptyMedia>
    <EmptyTitle>Alex is offline</EmptyTitle>
    <EmptyDescription>Leave a message and they'll see it when they're back.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button icon={<Mail20Regular />}>Leave a message</Button>
  </EmptyContent>
</Empty>
```
