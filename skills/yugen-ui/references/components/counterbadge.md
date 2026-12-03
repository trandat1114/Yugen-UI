# CounterBadge

CounterBadge shows a count (notifications, unread messages) or a dot signalling something new.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/counterbadge

Hidden when count = 0 (unless showZero); above overflowCount it shows "99+". In dot mode the dot is always shown. Screen readers don't read the visible number; they read a label such as “5 notifications” instead, which you can change with the label prop.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { CounterBadge } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { CounterBadge } from "@/components/ui";
```

## Do

- Use danger for things that need urgent attention and brand for ordinary counts.
- Set a suitable overflowCount so the badge doesn't grow too wide.
- Set label when the items counted aren't notifications, so screen readers say the right unit.

## Don't

- Don't use CounterBadge for text labels. Use Badge.
- Don't show 0 unless the zero itself means something.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number` | `0` | The count. |
| `overflowCount` | `number` | `99` | Above this value it shows "N+". |
| `showZero` | `boolean` | `false` | Still shown when count = 0. |
| `dot` | `boolean` | `false` | Shows only a dot (always visible). |
| `appearance` | `"filled" \| "ghost"` | `"filled"` | Solid background or text only. |
| `color` | `"brand" \| "danger" \| "important" \| "informative"` | `"brand"` | important = inverted background (foreground-1). |
| `shape` | `"circular" \| "rounded"` | `"circular"` | Shape. |
| `size` | `"small" \| "medium" \| "large" \| "extra-large"` | `"medium"` | Same as Badge. |
| `label` | `string` | — | Screen reader label; defaults to “{count} notifications”. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### CounterBadge

```tsx
<CounterBadge count={5} />
<CounterBadge count={120} color="danger" />
<CounterBadge count={0} showZero color="informative" />
<CounterBadge dot />
```

### Appearance & color

filled (default) / ghost × brand, danger, important, informative.

```tsx
<CounterBadge count={5} />
<CounterBadge count={5} color="danger" />
<CounterBadge count={5} color="important" />
<CounterBadge count={5} color="informative" />
<CounterBadge count={5} appearance="ghost" />
<CounterBadge count={5} appearance="ghost" color="danger" />
```

### Size & shape

small, medium, large, extra-large; shape circular (default) or rounded.

```tsx
<CounterBadge count={8} size="small" />
<CounterBadge count={8} size="medium" />
<CounterBadge count={8} size="large" />
<CounterBadge count={8} size="extra-large" />
<CounterBadge count={8} size="large" shape="rounded" />
```

### Overflow, zero & dot

overflowCount defaults to 99; showZero still shows 0; dot is only a dot.

```tsx
<CounterBadge count={100} />
<CounterBadge count={1000} overflowCount={999} />
<CounterBadge count={0} showZero color="informative" />
<CounterBadge dot color="danger" />
```

### On an icon button

Position the badge absolutely in the top-end corner (logical: -inset-e-1) so it flips in RTL.

```tsx
function NotificationBadgeDemo() {
  const [count, setCount] = useState(3);
  return (
    <div className="flex items-center gap-4">
      <span className="relative inline-flex">
        <Button appearance="subtle" icon={<Alert20Regular />} aria-label="Notifications" />
        <CounterBadge count={count} size="small" color="danger" className="absolute -inset-e-1 -top-1" />
      </span>
      <Button onClick={() => setCount((c) => c + 1)}>Add</Button>
      <Button appearance="subtle" onClick={() => setCount(0)}>Mark as read</Button>
    </div>
  );
}
```
