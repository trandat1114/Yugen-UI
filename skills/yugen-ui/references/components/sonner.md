# Sonner

Sonner stacks short notifications in a corner: the newest in front, older ones behind, fanning out on hover.

- Category: Feedback
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/sonner

Place `<Sonner />` once at the app root, then call `sonner("…")`, `sonner.success(…)` or `sonner.promise(…)` from anywhere. Calling again with the same `id` replaces the content in place. Hovering or focusing the region fans the stack out into a list and pauses the timers; swipe to dismiss; F8 moves focus to the region. Toast stays for a fixed list of notifications in the Fluent style.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Sonner, sonner } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Sonner, sonner } from "@/components/ui";
```

## Do

- Use it for short feedback after an action: saved, sent, deleted with Undo.
- Use sonner.promise for background work so people see the result without waiting.
- Set altText on the action when its label is not a string.

## Don't

- Don't put important information only in a notification. It disappears.
- Don't place a Toaster and a Sonner in the same corner of one app.
- Don't put a form or more than two buttons in one notification.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `position` | `"top-start" \| "top" \| "top-end" \| "bottom-start" \| "bottom" \| "bottom-end"` | `"bottom-end"` | Position of the region; start / end follow the reading direction. |
| `expand` | `boolean` | `false` | Always shown as a list. |
| `visibleToasts` | `number` | `3` | Number of notifications shown at once. |
| `richColors` | `boolean` | `false` | Background and border by type, like MessageBar. |
| `closeButton` | `boolean` | `false` | Close (X) button on every notification; each one can override it. |
| `duration` | `number` | `4000` | Default time before closing (ms). |
| `gap` | `number` | `12` | Space between notifications when expanded, and how much peeks out when stacked (px). |
| `sonnerId` | `string` | — | With several Sonners: only notifications sent with the same sonnerId show here. |
| `sonner(title, options?)` | `string` | — | Shows a notification and returns its id. Also .success, .info, .warning, .error, .loading. |
| `sonner.promise(promise, data)` | `string` | — | data: { loading, success, error } plus the other options; success / error take a value or a function. |
| `sonner.dismiss(id?)` | `void` | — | Dismisses one notification, or all of them without an id. |
| `SonnerOptions.description` | `ReactNode` | — | Line below the title. |
| `SonnerOptions.action` | `{ label; altText?; onClick? }` | — | Primary button; call event.preventDefault() in onClick to keep the notification open. |
| `SonnerOptions.cancel` | `{ label; altText?; onClick? }` | — | Secondary button that dismisses the notification. |
| `SonnerOptions.id` | `string` | — | Call again with the id of an open notification to replace its content in place. |
| `SonnerOptions.icon` | `ReactNode` | — | Replaces the type icon; null = no icon. |
| `SonnerOptions.duration` | `number` | — | Overrides the time before closing; Infinity = stays open. |
| `SonnerOptions.onDismiss` | `(id: string) => void` | — | Closed by the user (button, swipe, Esc) or by sonner.dismiss. |
| `SonnerOptions.onAutoClose` | `(id: string) => void` | — | The timer ran out. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Sonner

```tsx
function SonnerDemo() {
  return (
    <>
      <Sonner sonnerId="docs-sonner" />
      <Button
        appearance="primary"
        onClick={() =>
          sonner.success("Changes saved", {
            description: "“Q4 plan” was saved to the cloud.",
            action: { label: "Undo" },
            sonnerId: "docs-sonner",
          })
        }
      >
        Save document
      </Button>
    </>
  );
}
```

### Types

Default has no icon; success, info, warning and error use the MessageBar icons; loading never closes on its own.

```tsx
function SonnerTypesDemo() {
  const options = { sonnerId: "docs-sonner-types" };
  return (
    <>
      <Sonner sonnerId="docs-sonner-types" />
      <Button onClick={() => sonner("Moved 3 files to Projects", options)}>Default</Button>
      <Button onClick={() => sonner.success("Invitation sent", options)}>Success</Button>
      <Button onClick={() => sonner.info("An update is available", options)}>Info</Button>
      <Button onClick={() => sonner.warning("Storage is almost full", options)}>Warning</Button>
      <Button onClick={() => sonner.error("Couldn't upload the file", options)}>Error</Button>
      <Button onClick={() => sonner.loading("Syncing…", { ...options, duration: 3000 })}>Loading</Button>
    </>
  );
}
```

### Following a promise

sonner.promise shows loading, then turns into success or error in place. success / error accept a function to use the result.

```tsx
function wait(ms: number, fail = false) {
  return new Promise<number>((resolve, reject) => setTimeout(() => (fail ? reject(new Error("Connection lost")) : resolve(12)), ms));
}

function SonnerPromiseDemo() {
  const run = (fail: boolean) =>
    sonner.promise(wait(1500, fail), {
      loading: "Saving 12 items…",
      success: (count) => `Saved ${count} items`,
      error: (error) => `Couldn't save: ${(error as Error).message}`,
      sonnerId: "docs-sonner-promise",
    });
  return (
    <>
      <Sonner sonnerId="docs-sonner-promise" />
      <Button appearance="primary" onClick={() => run(false)}>
        Save
      </Button>
      <Button onClick={() => run(true)}>Save (fails)</Button>
    </>
  );
}
```

### Stack & expand

At most visibleToasts (3) are shown; older ones wait behind. expand keeps the stack open.

```tsx
function SonnerStackDemo() {
  const [expand, setExpand] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <>
      <Sonner sonnerId="docs-sonner-stack" expand={expand} />
      <Button
        onClick={() => {
          setCount(count + 1);
          sonner(`Notification ${count + 1}`, { description: "Hover over the stack to see them all.", sonnerId: "docs-sonner-stack" });
        }}
      >
        Add notification
      </Button>
      <Switch label="Always expanded" checked={expand} onCheckedChange={setExpand} />
    </>
  );
}
```

### Position, richColors & close button

richColors tints the background and border by type; closeButton adds an X; cancel is a secondary button that dismisses.

```tsx
const SONNER_POSITIONS: SonnerPosition[] = ["top-start", "top", "top-end", "bottom-start", "bottom", "bottom-end"];

function SonnerPositionDemo() {
  const [position, setPosition] = useState<SonnerPosition>("top-end");
  return (
    <>
      <Sonner sonnerId="docs-sonner-position" position={position} richColors closeButton />
      {SONNER_POSITIONS.map((p) => (
        <Button
          key={p}
          size="small"
          onClick={() => {
            setPosition(p);
            sonner.warning("Position: " + p, {
              description: "Swipe toward the edge to dismiss.",
              cancel: { label: "Dismiss" },
              sonnerId: "docs-sonner-position",
            });
          }}
        >
          {p}
        </Button>
      ))}
    </>
  );
}
```
