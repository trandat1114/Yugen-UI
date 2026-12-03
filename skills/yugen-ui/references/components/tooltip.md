# Tooltip

Tooltip shows brief supplementary information when people hover or focus an element.

- Category: Surfaces & overlays
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/tooltip

Icon-only Buttons in particular need one. Wrap the app in <TooltipProvider> once, at the root.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { SimpleTooltip, Tooltip, TooltipTrigger, TooltipContent } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { SimpleTooltip, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui";
```

## Do

- Keep tooltip content short, one sentence at most.
- Always add a tooltip to icon-only Buttons.

## Don't

- Don't put links or buttons in a tooltip. Use Popover.
- Don't put important information only in a tooltip.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `ReactNode` | — | (SimpleTooltip) Content. |
| `appearance` | `"normal" \| "inverted"` | `"normal"` | Light background or inverted colors. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | Position relative to the trigger. |
| `withArrow` | `boolean` | `true` | Shows the arrow. |
| `material` | `"glass" \| "glass-clear"` | — | Yugen Labs — a glass tooltip. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Tooltip

```tsx
<SimpleTooltip content="Share with others">
  <Button appearance="subtle" icon={<Share20Regular />} aria-label="Share" />
</SimpleTooltip>
<SimpleTooltip content="Download as PDF" appearance="inverted">
  <Button appearance="subtle" icon={<ArrowDownload20Regular />} aria-label="Download" />
</SimpleTooltip>
```

### Placement

side: top (default), right, bottom, left.

```tsx
<SimpleTooltip content="Shown above" side="top"><Button>Top</Button></SimpleTooltip>
<SimpleTooltip content="Shown on the right" side="right"><Button>Right</Button></SimpleTooltip>
<SimpleTooltip content="Shown below" side="bottom"><Button>Bottom</Button></SimpleTooltip>
<SimpleTooltip content="Shown on the left" side="left"><Button>Left</Button></SimpleTooltip>
```

### No arrow

withArrow={false} when the tooltip sits right next to a small element.

```tsx
<SimpleTooltip content="Send message" withArrow={false}>
  <Button appearance="primary" icon={<Send20Regular className="rtl:-scale-x-100" />} aria-label="Send" />
</SimpleTooltip>
```
