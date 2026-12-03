# PresenceBadge

PresenceBadge shows a person's availability: available, busy, away, offline…

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/presencebadge

Uses Fluent's presence icons (filled for available, away, busy and do-not-disturb; outlined for offline, blocked, out-of-office and with outOfOffice) in the status token colors. It has role="img" and a Vietnamese aria-label. Add `ring` when it sits on top of an Avatar, to separate it from the image.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { PresenceBadge } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { PresenceBadge } from "@/components/ui";
```

## Do

- Match the size to the Avatar (Avatar 32 → small, 48 → medium, 64+ → large).
- Turn on ring when it sits on top of an image or Avatar.
- Show the status as text as well in lists and user profiles.

## Don't

- Don't change the status colors to match the brand.
- Don't use PresenceBadge for system status (a server being online/offline). Use Badge or MessageBar.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `"available" \| "away" \| "busy" \| "do-not-disturb" \| "offline" \| "out-of-office" \| "blocked" \| "unknown"` | `"available"` | Presence status. |
| `outOfOffice` | `boolean` | `false` | Out of office: outlined icon, and “Out of office” is added to the label. |
| `size` | `"tiny" \| "extra-small" \| "small" \| "medium" \| "large" \| "extra-large"` | `"medium"` | 6 / 10 / 12 / 16 / 20 / 28px. |
| `ring` | `boolean` | `false` | ring-2 ring-background-1 border for use on an Avatar. |
| `label` | `string` | — | Overrides the aria-label (default: “Available”, “Busy”…). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### PresenceBadge

```tsx
<PresenceBadge size="large" status="available" />
<PresenceBadge size="large" status="away" />
<PresenceBadge size="large" status="busy" />
<PresenceBadge size="large" status="do-not-disturb" />
<PresenceBadge size="large" status="offline" />
<PresenceBadge size="large" status="out-of-office" />
```

### Status

Eight statuses. Show the status as text next to it when there is room (don't rely on color alone).

```tsx
<div className="grid grid-cols-2 gap-x-5 gap-y-2 text-body1">
  <span className="flex items-center gap-2"><PresenceBadge status="available" />Available</span>
  <span className="flex items-center gap-2"><PresenceBadge status="away" />Away</span>
  <span className="flex items-center gap-2"><PresenceBadge status="busy" />Busy</span>
  <span className="flex items-center gap-2"><PresenceBadge status="do-not-disturb" />Do not disturb</span>
  <span className="flex items-center gap-2"><PresenceBadge status="offline" />Offline</span>
  <span className="flex items-center gap-2"><PresenceBadge status="out-of-office" />Out of office</span>
  <span className="flex items-center gap-2"><PresenceBadge status="blocked" />Blocked</span>
  <span className="flex items-center gap-2"><PresenceBadge status="unknown" />Unknown</span>
</div>
```

### Out of office

outOfOffice switches to the outlined icon and keeps the status color (away/offline turn purple).

```tsx
<PresenceBadge size="large" outOfOffice status="available" />
<PresenceBadge size="large" outOfOffice status="away" />
<PresenceBadge size="large" outOfOffice status="busy" />
<PresenceBadge size="large" outOfOffice status="do-not-disturb" />
<PresenceBadge size="large" outOfOffice status="offline" />
```

### Size

tiny 6px · extra-small 10 · small 12 · medium 16 (default) · large 20 · extra-large 28.

```tsx
<PresenceBadge size="tiny" />
<PresenceBadge size="extra-small" />
<PresenceBadge size="small" />
<PresenceBadge size="medium" />
<PresenceBadge size="large" />
<PresenceBadge size="extra-large" />
```

### On an Avatar

ring adds a 2px border in the background color. Position it with logical properties (-inset-e-px) so it is also correct in RTL.

```tsx
<span className="relative inline-flex">
  <Avatar name="Alex Chen" size={48} color="colorful" />
  <PresenceBadge status="available" ring className="absolute -inset-e-px -bottom-px" />
</span>
<span className="relative inline-flex">
  <Avatar name="Maria Garcia" size={48} color="colorful" />
  <PresenceBadge status="busy" ring className="absolute -inset-e-px -bottom-px" />
</span>
<span className="relative inline-flex">
  <Avatar name="Sam Lee" size={48} color="colorful" />
  <PresenceBadge status="away" outOfOffice ring className="absolute -inset-e-px -bottom-px" />
</span>
```
