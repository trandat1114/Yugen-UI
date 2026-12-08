# NotificationCenter

NotificationCenter is a bell with an unread count. It opens a panel of notifications grouped by day: a Popover on desktop, a bottom sheet on mobile.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/notificationcenter

Each notification has an avatar or an intent icon, a title, body, relative time, an unread dot (with hidden text) and Mark as read / Dismiss actions. The panel has All / Unread filters, Mark all as read, and empty (Empty), loading (SkeletonList through useSpinDelay) and error (ErrorState with Retry) states. Times are computed after mount or from the now prop, so hydration doesn't mismatch. New notifications are announced politely through useAnnounce. useNotifications() is a small store for demos.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { NotificationCenter, useNotifications, type NotificationItem } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { NotificationCenter, useNotifications, type NotificationItem } from "@/components/ui";
```

## Do

- Write titles that say who did what; put the details in body.
- Make a notification clickable so it leads to the right place and marks itself as read.
- Use the warning / error intents only for things people need to act on.

## Don't

- Don't use NotificationCenter for immediate feedback on an action. Use Toast.
- Don't count read notifications on the bell.
- Don't compute the current time during server render. Pass now, or let the component read it after mount.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `NotificationItem[]` | — | { id, title, body?, time, read?, author?, icon?, intent?, href? }. |
| `onMarkRead / onMarkAllRead / onDismiss` | `(id) => void / () => void / (id) => void` | — | Actions (controlled). |
| `onItemClick` | `(item) => void` | — | Click on a notification; also calls onMarkRead if it is unread. |
| `loading / error / onRetry` | `boolean / ReactNode / () => void` | — | Loading and error states. |
| `now` | `Date \| number` | — | Fixed reference time (SSR, tests). |
| `open / defaultOpen / onOpenChange` | `boolean` | — | Panel open state. |
| `mode / breakpoint` | `"auto" \| "popover" \| "sheet" / "lg" \| "xl" \| "2xl" \| "3xl" \| "4xl" \| "5xl" \| number` | `"auto" / "3xl"` | Popover or bottom sheet; breakpoint takes the same tokens as Sheet (a px number is deprecated, removed in 1.0). |
| `title / footer / announce` | `string / ReactNode / boolean` | `"Notifications" / — / true` | Title, panel footer, announcing new notifications. |
| `useNotifications(initial)` | `{ items, unreadCount, add, markRead, markAllRead, dismiss, clear, bind }` | — | Small store for demos; spread bind into NotificationCenter. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### NotificationCenter

```tsx
function seedNotifications(now: number): NotificationItem[] {
  return [
    { id: "a", title: "Alex Chen mentioned you", body: "Could you check the Sakura colors in the new design?", author: "Alex Chen", time: now - 4 * 60_000 },
    { id: "b", title: "Build #212 succeeded", body: "Deployed to the preview environment.", intent: "success", time: now - 2 * 3_600_000 },
    { id: "c", title: "Storage almost full", body: "Your team has used 92% of its storage.", intent: "warning", time: now - 27 * 3_600_000, read: true },
    { id: "d", title: "Maria Garcia shared “Q4 plan”", author: "Maria Garcia", time: now - 3 * 86_400_000, read: true },
  ];
}

function NotificationDemo() {
  const store = useNotifications(() => seedNotifications(Date.now()));
  const count = useRef(0);

  function simulate() {
    count.current += 1;
    store.add({ title: `New comment #${count.current}`, body: "Sam: I agree with option 2.", author: "Sam Lee" });
  }

  return (
    <div className="flex items-center gap-3">
      <NotificationCenter {...store.bind} footer={<Button appearance="transparent">View all</Button>} />
      <Button onClick={simulate}>Simulate a notification</Button>
    </div>
  );
}
```

### Loading & error

The skeleton only shows when the wait is longer than 300ms; the error state has a Retry button when onRetry is passed.

```tsx
function LoadingNotificationsDemo() {
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex items-center gap-3">
      <NotificationCenter
        items={[]}
        loading={loading}
        error={failed ? "Lost connection to the server." : undefined}
        onRetry={() => setFailed(false)}
      />
      <Button onClick={() => setLoading((v) => !v)}>{loading ? "Finish loading" : "Reload"}</Button>
      <Button appearance="subtle" onClick={() => setFailed(true)}>
        Simulate an error
      </Button>
    </div>
  );
}
```
