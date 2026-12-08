# AvatarGroup

AvatarGroup shows a group of people or entities as avatars laid side by side, stacked, or split inside a circle.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/avatargroup

Use it to show who takes part in a meeting, document or project. Past maxAvatars, the remaining members go into a “+N” button that opens a Popover with the full list.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { AvatarGroup, AvatarGroupItem } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { AvatarGroup, AvatarGroupItem } from "@/components/ui";
```

## Do

- Set an aria-label that describes the group (e.g. “Project members”).
- Use stack where space is tight and spread when each person needs to be clearly visible.
- Use the same size for every avatar in the group.

## Don't

- Don't show more than 5–6 avatars at once. Use maxAvatars.
- Don't use the pie layout for large groups: the circle only fits 2–3 avatars.
- Don't use AvatarGroup for a single person. Use Avatar or Persona.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `"spread" \| "stack" \| "pie"` | `"spread"` | How the avatars are arranged. |
| `size` | `20 \| 24 \| 32 \| 40 \| 48 \| 64 \| 96` | `32` | Size of every avatar in the group. |
| `maxAvatars` | `number` | `5` | Maximum number of slots (the overflow button included); doesn't apply to pie. |
| `overflowIndicator` | `"count" \| "icon"` | `"count"` | The overflow button shows “+N” or a “…” icon. |
| `overflowLabel` | `string` | — | Label read after the count on the button that opens the list ("+2 …"); with overflowIndicator="icon" it is the button's whole name. |
| `AvatarGroupItem.name / src / color` | `string / string / AvatarColor` | `color "colorful"` | Details of each member. |
| `AvatarGroupItem.image / renderImage / fallbackDelay / onLoadingStatusChange` | `Pick<AvatarProps, …>` | — | Image options, as on Avatar. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### AvatarGroup

```tsx
<AvatarGroup layout="stack" size={40} maxAvatars={4} aria-label="Project members">
  <AvatarGroupItem name="Alex Chen" />
  <AvatarGroupItem name="Maria Garcia" />
  <AvatarGroupItem name="Sam Lee" />
  <AvatarGroupItem name="Priya Patel" />
  <AvatarGroupItem name="Jordan Kim" />
  <AvatarGroupItem name="Taylor Nguyen" />
  <AvatarGroupItem name="Chris Novak" />
</AvatarGroup>
```

### Layout

spread (default); stack, with a ring that separates the overlapping avatars; pie, which splits 2–3 avatars inside one circle.

```tsx
const people = ["Alex Chen", "Maria Garcia", "Sam Lee", "Priya Patel", "Jordan Kim", "Taylor Nguyen", "Chris Novak", "Hana Sato"];

<div className="flex flex-col items-start gap-4">
  <AvatarGroup layout="spread" aria-label="Spread">
    {people.slice(0, 4).map((name) => <AvatarGroupItem key={name} name={name} />)}
  </AvatarGroup>
  <AvatarGroup layout="stack" aria-label="Stack">
    {people.slice(0, 4).map((name) => <AvatarGroupItem key={name} name={name} />)}
  </AvatarGroup>
  <AvatarGroup layout="pie" aria-label="Pie">
    {people.slice(0, 3).map((name) => <AvatarGroupItem key={name} name={name} />)}
  </AvatarGroup>
</div>
```

### Size

Same size scale as Avatar: 20, 24, 32 (default), 40, 48, 64, 96.

```tsx
<div className="flex flex-col items-start gap-3">
  <AvatarGroup layout="stack" size={24} aria-label="Size 24">
    {people.slice(0, 5).map((name) => <AvatarGroupItem key={name} name={name} />)}
  </AvatarGroup>
  <AvatarGroup layout="stack" size={32} aria-label="Size 32">
    {people.slice(0, 5).map((name) => <AvatarGroupItem key={name} name={name} />)}
  </AvatarGroup>
  <AvatarGroup layout="stack" size={48} aria-label="Size 48">
    {people.slice(0, 5).map((name) => <AvatarGroupItem key={name} name={name} />)}
  </AvatarGroup>
</div>
```

### Overflow & full list

maxAvatars limits the number of slots (the overflow button included). Click “+N” or “…” to see the list in a Popover.

```tsx
<div className="flex flex-col items-start gap-3">
  <AvatarGroup maxAvatars={3} aria-label="Design team">
    {people.map((name) => <AvatarGroupItem key={name} name={name} />)}
  </AvatarGroup>
  <AvatarGroup layout="stack" maxAvatars={3} overflowIndicator="icon" aria-label="Engineering team">
    {people.map((name) => <AvatarGroupItem key={name} name={name} />)}
  </AvatarGroup>
</div>
```

### Pie

The most compact option for tight spaces; the whole circle is a button that opens the member list.

```tsx
<AvatarGroup layout="pie" size={48} aria-label="Two members">
  {people.slice(0, 2).map((name) => <AvatarGroupItem key={name} name={name} />)}
</AvatarGroup>
<AvatarGroup layout="pie" size={64} aria-label="Five members">
  {people.slice(2, 7).map((name) => <AvatarGroupItem key={name} name={name} />)}
</AvatarGroup>
```
