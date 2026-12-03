# HoverCard

HoverCard previews the content behind a link when people point at it.

- Category: Surfaces & overlays
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/hovercard

For mouse users who want a quick look at a profile, repository or document before opening it. The surface shares its classes with Popover (shadow-16, rounded-medium). Treat the content as supplementary, because keyboard and touch users may never see it.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { HoverCard, HoverCardTrigger, HoverCardContent } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui";
```

## Do

- Use it to preview what's behind a link (profile, document, repository).
- Keep the content short and easy to skim.

## Don't

- Don't put important actions only in a HoverCard. They are hard to reach by keyboard or touch.
- Don't use it in place of Tooltip (short labels) or Popover (interactive content opened on click).

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `HoverCard.openDelay / closeDelay` | `number` | `700 / 300` | Open / close delay (ms). |
| `HoverCard.open / onOpenChange` | `boolean / (open) => void` | — | Controls the open state. |
| `HoverCardContent.side / align` | `"top" \| "right" \| "bottom" \| "left" / "start" \| "center" \| "end"` | `"bottom" / "center"` | Position relative to the trigger. |
| `HoverCardContent.withArrow` | `boolean` | `false` | Shows the arrow. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### HoverCard

```tsx
<div className="text-body1 text-foreground-2">
  The design was approved by{" "}
  <HoverCard>
    <HoverCardTrigger asChild>
      <a href="#/components/hovercard" className="font-semibold text-link hover:text-link-hover hover:underline">
        @alex
      </a>
    </HoverCardTrigger>
    <HoverCardContent>
      <div className="flex gap-3">
        <Avatar name="Alex Chen" size={48} color="colorful" presence="available" />
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="text-subtitle2 font-semibold text-foreground-1">Alex Chen</span>
          <span className="text-caption1 text-foreground-3">Design lead · Yugen Studio</span>
          <p className="mt-1 text-body1 text-foreground-2">Owns the design system and component library for our web products.</p>
          <span className="mt-1 flex items-center gap-1 text-caption1 text-foreground-3">
            <Location16Regular /> Kyoto, Japan
          </span>
        </div>
      </div>
    </HoverCardContent>
  </HoverCard>
</div>
```

### Delay, position & arrow

openDelay / closeDelay (ms), side, withArrow.

```tsx
<HoverCard openDelay={200} closeDelay={100}>
  <HoverCardTrigger asChild>
    <a href="#/components/hovercard" className="inline-flex items-center gap-1 text-body1 text-link hover:text-link-hover hover:underline">
      <Link16Regular /> yugen-ui/components
    </a>
  </HoverCardTrigger>
  <HoverCardContent side="top" withArrow className="w-72">
    <div className="flex flex-col gap-1">
      <span className="text-body1 font-semibold">yugen-ui/components</span>
      <span className="text-caption1 text-foreground-3">React component library · updated 2 days ago.</span>
    </div>
  </HoverCardContent>
</HoverCard>
```
