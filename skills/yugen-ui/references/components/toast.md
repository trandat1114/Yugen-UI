# Toast

Toast is a short, non-blocking notification that appears in a corner of the screen and dismisses itself.

- Category: Feedback
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/toast

Place `<Toaster />` once at the app root, then call `dispatchToast` from `useToast()` (or the `toast()` helper). Each toast has an intent (info / success / warning / error) with the same icons as MessageBar, a title, a body, one action and a close button. Swipe to dismiss it; hovering pauses the timer; F8 moves focus to the notification region.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Toaster, useToast, toast } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Toaster, useToast, toast } from "@/components/ui";
```

## Do

- Use it for short feedback after an action: saved, sent, deleted (with Undo).
- Keep the title short and the body to 1–2 lines.
- For errors that need attention right away, set timeout to -1 or use MessageBar / Dialog.

## Don't

- Don't put important information only in a toast. It disappears.
- Don't fire a burst of toasts for the same event.
- Don't put a form or several actions in a toast.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Toaster.position` | `"top-start" \| "top" \| "top-end" \| "bottom-start" \| "bottom" \| "bottom-end"` | `"bottom-end"` | Position of the notification region. |
| `Toaster.toasterId` | `string` | — | Identifier when there are several Toasters; use it with useToast(toasterId). |
| `Toaster.limit` | `number` | `5` | Number of toasts shown at once. |
| `useToast(toasterId?)` | `{ dispatchToast, dismissToast, dismissAllToasts }` | — | Imperative API; dispatchToast returns the id. The dispatchToast function imported straight from the package is deprecated (removed in 1.0): use toast() or useToast().dispatchToast. |
| `intent` | `"info" \| "success" \| "warning" \| "error"` | `"info"` | Icon and icon color. |
| `title / body` | `ReactNode` | — | Title (body1 semibold) and body. |
| `action` | `{ label: string; altText?: string; onClick?: () => void }` | — | Link-style action to the right of the title. |
| `timeout` | `number` | `3000` | Time before the toast closes on its own (ms); -1 = never. |
| `toastId / onDismiss / dismissible` | `string / () => void / boolean` | `— / — / true` | Fixed id, callback on dismiss, shows the X button. The old name hideDismiss is deprecated (removed in 1.0). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Toast

```tsx
function ToastDemo() {
  const { dispatchToast } = useToast("docs-toast");
  return (
    <>
      <Toaster toasterId="docs-toast" />
      <Button
        appearance="primary"
        onClick={() =>
          dispatchToast({
            intent: "success",
            title: "Changes saved",
            body: "“Q4 plan” was saved to the cloud.",
            action: { label: "Undo" },
          })
        }
      >
        Save document
      </Button>
    </>
  );
}
```

### Intent

info, success, warning, error, with the same icons and colors as MessageBar.

```tsx
function ToastIntentDemo() {
  const { dispatchToast } = useToast("docs-toast-intent");
  return (
    <>
      <Toaster toasterId="docs-toast-intent" />
      <Button onClick={() => dispatchToast({ intent: "info", title: "Update available", body: "Reload the page to get the latest version." })}>
        Info
      </Button>
      <Button onClick={() => dispatchToast({ intent: "success", title: "Invites sent", body: "3 members will get an email in a few minutes." })}>
        Success
      </Button>
      <Button onClick={() => dispatchToast({ intent: "warning", title: "Storage almost full", body: "You've used 92% of your storage." })}>
        Warning
      </Button>
      <Button onClick={() => dispatchToast({ intent: "error", title: "Couldn't upload the file", body: "The file is over the 25 MB limit." })}>
        Error
      </Button>
    </>
  );
}
```

### Position

Toaster position: top-start, top, top-end, bottom-start, bottom, bottom-end (default).

```tsx
const TOAST_POSITIONS: ToastPosition[] = ["top-start", "top", "top-end", "bottom-start", "bottom", "bottom-end"];

function ToastPositionDemo() {
  const [position, setPosition] = useState<ToastPosition>("top-end");
  const { dispatchToast } = useToast("docs-toast-position");
  return (
    <>
      <Toaster toasterId="docs-toast-position" position={position} />
      {TOAST_POSITIONS.map((p) => (
        <Button
          key={p}
          size="small"
          onClick={() => {
            setPosition(p);
            dispatchToast({ title: "Position " + p, body: "Swipe sideways (or up and down) to dismiss." });
          }}
        >
          {p}
        </Button>
      ))}
    </>
  );
}
```

### No auto-dismiss & dismiss from code

timeout: -1 keeps the toast open until people or your code dismiss it.

```tsx
function PersistentToastDemo() {
  const { dispatchToast, dismissToast } = useToast("docs-toast-persistent");
  const [id, setId] = useState<string | null>(null);
  return (
    <>
      <Toaster toasterId="docs-toast-persistent" />
      <Button
        onClick={() =>
          setId(
            dispatchToast({
              intent: "warning",
              title: "Connection lost",
              body: "Trying to reconnect…",
              timeout: -1,
              onDismiss: () => setId(null),
            }),
          )
        }
      >
        Show toast
      </Button>
      <Button appearance="outline" disabled={!id} onClick={() => id && dismissToast(id)}>
        Dismiss from code
      </Button>
    </>
  );
}
```
