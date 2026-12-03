# Button

Button triggers a single action or event.

- Category: Actions
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/button

Use Button for important actions such as sending feedback, confirming a change or moving to the next step. To go to another page, use a link.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Button } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Button } from "@/components/ui";
```

## Do

- Use at most one primary Button per area or screen.
- Labels are short verbs that describe the result: “Save”, “Send invite”.
- Place the primary action on the left (or on the right in a Dialog, following reading order).

## Don't

- Don't use Button for navigation. Use a link.
- Don't change a Button's background color with className; use appearance.
- Don't leave an icon-only Button without an aria-label or Tooltip.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `appearance` | `"secondary" \| "primary" \| "outline" \| "subtle" \| "transparent" \| "danger" \| "glass" \| "glass-prominent"` | `"secondary"` | How much emphasis the action gets. glass / glass-prominent (Yugen Labs): a button over content, see Foundations › Glass. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Height 24 / 32 / 40px. |
| `shape` | `"rounded" \| "circular" \| "square"` | `"rounded"` | Corner rounding. |
| `icon` | `ReactNode` | — | Fluent icon (@fluentui/react-icons, size 20). |
| `iconPosition` | `"before" \| "after"` | `"before"` | Icon position relative to the label. |
| `iconOnly` | `boolean` | `auto` | Turns on when there is an icon and no children. |
| `asChild` | `boolean` | `false` | Renders into the child element (e.g. <a>) instead of a <button>. |
| `loading` | `boolean` | `false` | Busy state: a Spinner replaces the icon (or sits in the middle of the button), the width is kept, aria-busy and aria-disabled are set, and clicks are ignored while the button stays focusable. Inside Form or HookForm, a type="submit" Button is loading while the form submits. |
| `loadingText` | `ReactNode` | — | Label while loading (e.g. “Saving…”). The button is always as wide as the longer label, so nothing shifts. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Button

```tsx
<Button appearance="primary">Save changes</Button>
<Button>Cancel</Button>
```

### Appearance

primary for the main action, secondary (default), then outline, subtle and transparent for decreasing emphasis.

```tsx
<Button appearance="primary">Primary</Button>
<Button>Secondary</Button>
<Button appearance="outline">Outline</Button>
<Button appearance="subtle">Subtle</Button>
<Button appearance="transparent">Transparent</Button>
```

### Size

small (24px), medium (32px, default), large (40px).

```tsx
<Button size="small">Small</Button>
<Button size="medium">Medium</Button>
<Button size="large">Large</Button>
```

### With icon

The icon sits before the label to support it. Icon-only buttons need an aria-label.

```tsx
<Button appearance="primary" icon={<Send20Regular className="rtl:-scale-x-100" />}>Send</Button>
<Button icon={<ArrowDownload20Regular />}>Download</Button>
<Button appearance="subtle" icon={<Edit20Regular />} aria-label="Edit" />
<Button appearance="subtle" icon={<MoreHorizontal20Regular />} aria-label="More" />
```

### Shape

rounded (default), circular for FABs and floating toolbars, square for edge-to-edge toolbars.

```tsx
<Button shape="rounded">Rounded</Button>
<Button shape="circular">Circular</Button>
<Button shape="square">Square</Button>
<Button appearance="primary" shape="circular" icon={<Add20Regular />} aria-label="Create" />
```

### Disabled

Disable a button only when people can tell why. Otherwise leave it enabled and report the problem on click.

```tsx
<Button appearance="primary" disabled>Primary</Button>
<Button disabled>Secondary</Button>
<Button appearance="subtle" disabled>Subtle</Button>
```

### Danger

An addition in this library (not in Fluent) for destructive actions that can't be undone.

```tsx
<Button appearance="danger" icon={<Delete20Regular />}>Delete permanently</Button>
```

### Loading

Click a button: a Spinner replaces the icon (centered on buttons without one), the width stays the same, and the button stays focusable but ignores clicks. loadingText changes the label without shifting the layout.

```tsx
function ButtonLoadingDemo() {
  const [saving, setSaving] = useState(false);

  function save() {
    setSaving(true);
    window.setTimeout(() => setSaving(false), 2000);
  }

  return (
    <>
      <Button appearance="primary" loading={saving} onClick={save}>
        Save changes
      </Button>
      <Button icon={<ArrowDownload20Regular />} loading={saving} onClick={save}>
        Download
      </Button>
      <Button appearance="outline" loading={saving} loadingText="Sending…" onClick={save}>
        Send
      </Button>
    </>
  );
}
```
