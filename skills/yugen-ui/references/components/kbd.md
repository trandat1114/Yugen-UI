# Kbd

Kbd displays a key or keyboard shortcut to guide people through keyboard interactions.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/kbd

A key chip in a monospace font on background-3, with a stroke-1 border and a thicker bottom edge like a real key. KbdGroup joins several keys into a combination (Ctrl + K) using nested <kbd> elements, as HTML intends.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Kbd, KbdGroup } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Kbd, KbdGroup } from "@/components/ui";
```

## Do

- Write key names as printed on the keyboard (Ctrl, Shift, Enter).
- Show the shortcut next to its command (menu, tooltip, button).

## Don't

- Don't use Kbd as decoration or as a Badge.
- Don't list combinations of more than 3 keys in one line of text.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"small" \| "medium"` | `"medium"` | Height 16 / 20px. |
| `children` | `ReactNode` | — | Key name or icon (with sr-only text, since <kbd> doesn't take aria-label). |
| `KbdGroup` | `HTMLAttributes` | — | Wraps the Kbd elements and the “+” signs of a key combination. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Kbd

```tsx
<KbdGroup>
  <Kbd>Ctrl</Kbd>+<Kbd>K</Kbd>
</KbdGroup>
```

### In instructions

```tsx
<p className="text-body1 text-foreground-2">
  Press <Kbd>/</Kbd> to search or{" "}
  <KbdGroup>
    <Kbd>Ctrl</Kbd>+<Kbd>K</Kbd>
  </KbdGroup>{" "}
  to open the command palette.
</p>
```

### Size & icon

size small / medium; arrow keys use an icon plus visually hidden (sr-only) text for screen readers.

```tsx
<Kbd size="small">Esc</Kbd>
<Kbd>Esc</Kbd>
<KbdGroup>
  <Kbd><ArrowUp16Regular /><span className="sr-only">Up arrow</span></Kbd>
  <Kbd><ArrowDown16Regular /><span className="sr-only">Down arrow</span></Kbd>
</KbdGroup>
```
