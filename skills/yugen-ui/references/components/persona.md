# Persona

Persona pairs an Avatar (or just a presence dot) with a name and up to three lines of details about a person.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/persona

Use it in people lists, profile cards and search results. The Avatar size and font size follow size; textPosition and textAlignment adjust the layout.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Persona } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Persona } from "@/components/ui";
```

## Do

- Keep secondary lines short: job title, status, local time.
- Pick size by density: small/medium for lists, huge for profile pages.
- When presence matters, always show it as text too.

## Don't

- Don't use more than four lines of text.
- Don't use presenceOnly when people need the photo to recognize someone.
- Don't give names the brand color.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Name: the default primaryText and the Avatar's name. |
| `primaryText / secondaryText / tertiaryText / quaternaryText` | `ReactNode` | — | Four lines of text; the first is semibold, the others are caption in foreground-2. |
| `size` | `"extra-small" \| "small" \| "medium" \| "large" \| "extra-large" \| "huge"` | `"medium"` | Avatar 20 / 24 / 32 / 40 / 48 / 64px. |
| `presence` | `"available" \| "busy" \| "away" \| "offline"` | — | Presence shown on the Avatar. |
| `presenceOnly` | `boolean` | `false` | Shows only the presence dot. |
| `avatar` | `{ src, image, renderImage, color, shape… }` | — | Options passed to the Avatar. |
| `avatars` | `{ name, src?, color?, image?, renderImage? }[]` | — | Several people, shown as an AvatarGroup at the Persona's size. Not combined with avatar, presence or presenceOnly. |
| `avatarLayout` | `"stack" \| "pie"` | `"stack"` | AvatarGroup layout for avatars. |
| `maxAvatars` | `number` | `3` | Most cells for avatars, the “+N” button included; not used by pie. |
| `textPosition` | `"after" \| "before" \| "below"` | `"after"` | Position of the text block relative to the Avatar. |
| `textAlignment` | `"start" \| "center"` | `"start"` | Alignment of the text block. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Persona

```tsx
<Persona
  size="huge"
  name="Alex Chen"
  secondaryText="Design lead"
  tertiaryText="Kyoto · 9:30 AM"
  presence="available"
  avatar={{ color: "colorful" }}
/>
```

### Size

extra-small → huge; Avatar 20 → 64px.

```tsx
<div className="flex flex-col items-start gap-3">
  <Persona size="extra-small" name="Maria Garcia" secondaryText="extra-small" presence="available" />
  <Persona size="small" name="Maria Garcia" secondaryText="small" presence="busy" />
  <Persona size="medium" name="Maria Garcia" secondaryText="medium" presence="away" />
  <Persona size="large" name="Maria Garcia" secondaryText="large" presence="offline" />
  <Persona size="extra-large" name="Maria Garcia" secondaryText="extra-large" presence="available" />
  <Persona size="huge" name="Maria Garcia" secondaryText="huge" presence="available" />
</div>
```

### Text position

after (default), before, below.

```tsx
<div className="flex flex-wrap items-start justify-center gap-5">
  <Persona size="large" name="Sam Lee" secondaryText="after" presence="available" avatar={{ color: "colorful" }} />
  <Persona size="large" textPosition="before" name="Sam Lee" secondaryText="before" presence="available" avatar={{ color: "colorful" }} />
  <Persona size="large" textPosition="below" textAlignment="center" name="Sam Lee" secondaryText="below" presence="available" avatar={{ color: "colorful" }} />
</div>
```

### Text alignment & four lines

textAlignment start (default) aligns the text with the top edge of the Avatar; center centers it vertically.

```tsx
<div className="flex flex-col items-start gap-4">
  <Persona
    size="extra-large"
    name="Priya Patel"
    secondaryText="Product manager"
    tertiaryText="In a meeting"
    quaternaryText="Free at 3:00 PM"
    presence="busy"
  />
  <Persona size="extra-large" textAlignment="center" name="Priya Patel" secondaryText="Product manager" presence="busy" />
</div>
```

### Presence only

presenceOnly replaces the Avatar with a presence dot, which suits dense lists.

```tsx
<div className="flex flex-col items-start gap-3">
  <Persona presenceOnly presence="available" name="Jordan Kim" secondaryText="Available" />
  <Persona presenceOnly presence="away" name="Taylor Nguyen" secondaryText="Away" />
  <Persona presenceOnly presence="offline" name="Chris Novak" secondaryText="Offline" />
</div>
```

### Image

avatar.src for a photo; an image that fails to load falls back to the initials; shape square for apps and bots.

```tsx
<div className="flex flex-col items-start gap-3">
  <Persona size="extra-large" name="Alex Chen" secondaryText="Design lead" presence="available" avatar={{ src: portraits[0] }} />
  <Persona size="extra-large" name="Maria Garcia" secondaryText="Photo failed to load" avatar={{ src: brokenPhoto, color: "colorful" }} />
  <Persona size="extra-large" name="Release bot" secondaryText="Runs every night" avatar={{ src: logo, shape: "square" }} />
</div>
```

### Several people

avatars shows an AvatarGroup at the Persona's size: stack (default) or pie. Past maxAvatars (default 3) the rest go into a “+N” button; primaryText names the group.

```tsx
<div className="flex flex-wrap items-start gap-6">
  <Persona
    size="large"
    avatars={[
      { name: "Alex Chen", src: portraits[0] },
      { name: "Maria Garcia", src: portraits[1] },
      { name: "Sam Lee", src: portraits[2] },
      { name: "Priya Patel", src: portraits[3] },
      { name: "Jordan Kim", src: portraits[4] },
    ]}
    primaryText="Alex Chen, Maria Garcia and 3 others"
    secondaryText="Design review · 4 files"
  />
  <Persona
    size="large"
    avatarLayout="pie"
    avatars={[{ name: "Sam Lee" }, { name: "Priya Patel" }, { name: "Jordan Kim" }]}
    primaryText="Release crew"
    secondaryText="3 members"
  />
  <Persona
    size="large"
    textPosition="below"
    textAlignment="center"
    avatars={[{ name: "Taylor Nguyen" }, { name: "Chris Novak" }, { name: "Hana Sato" }, { name: "Alex Chen" }]}
    primaryText="Platform team"
    secondaryText="4 members"
  />
</div>
```
