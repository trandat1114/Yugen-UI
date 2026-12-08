# Tabs

TabList switches between sibling content panels without leaving the page.

- Category: Navigation
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/tabs

The selected tab has bold text and a 3px brand bar along the bottom. Hovering a tab shows a gray bar.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui";
```

## Do

- Keep tab labels short (1–2 words).
- Keep to about 6 tabs per row at most.

## Don't

- Don't use Tabs for sequential steps. Use a wizard or stepper.
- Don't nest Tabs inside Tabs.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Tabs.defaultValue / value` | `string` | — | Selected tab. |
| `Tabs.orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Orientation. |
| `TabsList.appearance` | `"transparent" \| "subtle"` | `"transparent"` | Background on hover. |
| `TabsList.size` | `"small" \| "medium" \| "large"` | `"medium"` | Tab size. |
| `TabsList.material` | `"glass" \| "glass-clear"` | — | Yugen Labs — a floating glass tab bar; the selected tab is a rounded fill. |
| `TabsList.minimized` | `boolean` | `false` | Tabs with an icon keep only the icon (the name is still read out, and shows again on focus). Use with useScrollMinimize({ target?, threshold?, topOffset? }). |
| `TabsTrigger.icon` | `ReactNode` | — | Icon before the label (brand-colored when active). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Tabs

```tsx
<Tabs defaultValue="mail">
  <TabsList>
    <TabsTrigger value="mail" icon={<Mail20Regular />}>Mail</TabsTrigger>
    <TabsTrigger value="calendar" icon={<Calendar20Regular />}>Calendar</TabsTrigger>
    <TabsTrigger value="people" icon={<People20Regular />}>People</TabsTrigger>
    <TabsTrigger value="settings" icon={<Settings20Regular />} disabled>Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="mail">You have 3 unread messages.</TabsContent>
  <TabsContent value="calendar">No events today.</TabsContent>
  <TabsContent value="people">128 contacts.</TabsContent>
</Tabs>
```

### Appearance subtle

Shows a background on hover. Use it on toolbars.

```tsx
<Tabs defaultValue="a">
  <TabsList appearance="subtle">
    <TabsTrigger value="a">Overview</TabsTrigger>
    <TabsTrigger value="b">Activity</TabsTrigger>
    <TabsTrigger value="c">Members</TabsTrigger>
  </TabsList>
</Tabs>
```

### Size

small, medium (default), large.

```tsx
<Tabs defaultValue="a">
  <TabsList size="small">
    <TabsTrigger value="a">Small</TabsTrigger>
    <TabsTrigger value="b">Tab</TabsTrigger>
  </TabsList>
</Tabs>
<Tabs defaultValue="a">
  <TabsList size="large">
    <TabsTrigger value="a">Large</TabsTrigger>
    <TabsTrigger value="b">Tab</TabsTrigger>
  </TabsList>
</Tabs>
```

### Vertical

orientation="vertical" for secondary navigation on settings pages.

```tsx
<Tabs defaultValue="a" orientation="vertical">
  <TabsList>
    <TabsTrigger value="a">Account</TabsTrigger>
    <TabsTrigger value="b">Security</TabsTrigger>
    <TabsTrigger value="c">Billing</TabsTrigger>
  </TabsList>
</Tabs>
```
