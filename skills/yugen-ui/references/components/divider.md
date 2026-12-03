# Divider

Divider is a thin line separating groups of content, optionally with text or an icon at the start, center or end.

- Category: Layout
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/divider

Horizontal by default, drawn in stroke-2. Set vertical to separate items on the same row. appearance subtle / brand / strong changes the weight of the line.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Divider } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Divider } from "@/components/ui";
```

## Do

- Use it to separate different groups of content on the same surface.
- Keep text on a Divider short (“Or”, a group name).

## Don't

- Don't add a Divider where white space already separates the groups.
- Don't use the brand appearance everywhere. Keep it for an important boundary.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Direction of the line. The old boolean vertical is deprecated (removed in 1.0). |
| `alignContent` | `"start" \| "center" \| "end"` | `"center"` | Position of the text / icon on the line. |
| `appearance` | `"default" \| "subtle" \| "brand" \| "strong"` | `"default"` | Color of the line and the text. |
| `inset` | `boolean` | `false` | Indents both ends by 12px. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Divider

```tsx
<div className="flex w-full max-w-md flex-col gap-4">
  <Divider />
  <Divider>Or</Divider>
  <Divider alignContent="start">Start</Divider>
  <Divider alignContent="end">End</Divider>
</div>
```

### Appearance

default (stroke-2), subtle (stroke-3), brand, strong (stroke-1).

```tsx
<div className="flex w-full flex-col gap-4">
  <Divider>default</Divider>
  <Divider appearance="subtle">subtle</Divider>
  <Divider appearance="brand">brand</Divider>
  <Divider appearance="strong">strong</Divider>
</div>
```

### Vertical

orientation="vertical" separates items on the same row and takes the height of the row.

```tsx
<div className="flex h-20 items-center gap-3 text-body1">
  <span>Mail</span>
  <Divider orientation="vertical" />
  <span>Calendar</span>
  <Divider orientation="vertical">or</Divider>
  <span>People</span>
</div>
```

### Icon & inset

The content can be an icon; inset indents both ends by 12px.

```tsx
<div className="flex w-full flex-col gap-4">
  <Divider>
    <Star20Regular />
  </Divider>
  <Divider inset>Inset</Divider>
</div>
```
