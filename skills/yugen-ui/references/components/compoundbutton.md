# CompoundButton

CompoundButton is a large button with an icon and two lines of text: the main label and a description of the action.

- Category: Actions
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/compoundbutton

Shares appearance/size/shape with Button, but its height follows the content and the icon is 32px (small) or 40px (medium, large). The second line is one step smaller than the label (caption2 / caption1 / body1 by size), in foreground-2 (foreground-on-brand on primary and danger). Supports asChild, iconPosition and icon-only.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { CompoundButton } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { CompoundButton } from "@/components/ui";
```

## Do

- Use it when the description helps people understand the consequence of the action.
- Keep the second line short: one line, no final period.
- Use 24/28 icons (scaled up to 32/40) so they balance the button height.

## Don't

- Don't use it in toolbars or dense rows of buttons. Use Button.
- Don't place several primary CompoundButtons side by side.
- Don't put long paragraphs in secondaryContent.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `secondaryContent` | `ReactNode` | — | Second line of description (one step smaller than the label, foreground-2). |
| `icon` | `ReactNode` | — | Large icon: 32px (small) / 40px (medium, large). |
| `iconPosition` | `"before" \| "after"` | `"before"` | Icon position. |
| `appearance` | `"secondary" \| "primary" \| "outline" \| "subtle" \| "transparent" \| "danger"` | `"secondary"` | Same as Button. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Padding, font size and icon size. |
| `shape` | `"rounded" \| "circular" \| "square"` | `"rounded"` | Corner rounding. |
| `iconOnly` | `boolean` | — | Turns on when there is an icon and no children / secondaryContent. |
| `asChild` | `boolean` | `false` | Renders into the child element (e.g. <a>). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### CompoundButton

```tsx
<CompoundButton appearance="primary" icon={<CalendarMonth28Regular />} secondaryContent="Send invites to the whole team">
  New meeting
</CompoundButton>
```

### Appearance

secondary (default), primary, outline, subtle, transparent.

```tsx
<CompoundButton icon={<Video24Regular />} secondaryContent="Default">Secondary</CompoundButton>
<CompoundButton appearance="primary" icon={<Video24Regular />} secondaryContent="Main action">Primary</CompoundButton>
<CompoundButton appearance="outline" icon={<Video24Regular />} secondaryContent="Border, no fill">Outline</CompoundButton>
<CompoundButton appearance="subtle" icon={<Video24Regular />} secondaryContent="Fill on hover">Subtle</CompoundButton>
<CompoundButton appearance="transparent" icon={<Video24Regular />} secondaryContent="Text color only">Transparent</CompoundButton>
```

### Size

small (32px icon), medium and large (40px icon).

```tsx
<CompoundButton size="small" icon={<Mic24Regular />} secondaryContent="Icon 32px">Small</CompoundButton>
<CompoundButton size="medium" icon={<Mic24Regular />} secondaryContent="Icon 40px">Medium</CompoundButton>
<CompoundButton size="large" icon={<Mic24Regular />} secondaryContent="Icon 40px, larger text">Large</CompoundButton>
```

### Icon position, icon-only & disabled

iconPosition="after"; leave out children for an icon-only button (aria-label required).

```tsx
<CompoundButton icon={<ArrowDownload24Regular />} iconPosition="after" secondaryContent="PDF · 2.4 MB">
  Download report
</CompoundButton>
<CompoundButton icon={<DocumentAdd24Regular />} aria-label="New document" />
<CompoundButton disabled icon={<People24Regular />} secondaryContent="Requires admin access">
  Invite members
</CompoundButton>
```

### Link (asChild)

Keeps the CompoundButton look but renders an <a> element.

```tsx
<CompoundButton asChild appearance="outline" icon={<Rocket24Regular />} secondaryContent="Open the Button docs">
  <a href="#/components/button">View Button</a>
</CompoundButton>
```
