# useOptimisticList

Optimistic list updates: the UI changes the moment you click and syncs with the server in the background; on failure, exactly that change is rolled back and a toast explains why.

- Category: Utilities
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/optimistic

mutate(update, commit, options) applies update to the list right away and waits for commit(). On success the change is merged into the base data. On failure only that change is removed (other pending changes stay), and an error toast that doesn't close on its own offers a Retry button. update must be a pure function based on ids, because it is reapplied to the latest data. mutate returns true / false so you can follow up (e.g. put the text back in the input).

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { useOptimisticList } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { useOptimisticList } from "@/components/ui";
```

## Do

- Use it for actions that almost always succeed and are easy to undo: liking, checking off tasks, reordering, renaming.
- Write update by id, not by position.
- Report the error clearly when rolling back, and offer a retry.

## Don't

- Don't use it for payments, permanent deletion or other actions that can't be undone. Wait for the server.
- Don't roll back silently.
- Don't lock the whole list while waiting. That is the pessimistic approach.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `useOptimisticList(initial)` | `T[] \| () => T[]` | — | Initial (confirmed) data. |
| `items` | `T[]` | — | Base data plus every pending change. |
| `mutate(update, commit, options?)` | `(T[] => T[], () => Promise, OptimisticOptions) => Promise<boolean>` | — | Applies update at once and waits for commit; true on success. |
| `options.errorTitle / errorBody` | `ReactNode` | `"Couldn't save changes"` | Toast content on failure. |
| `options.toast / onError` | `boolean · (error) => void` | `true` | Turns off the default toast / handles the error yourself. |
| `setItems` | `Dispatch<SetStateAction<T[]>>` | — | Replaces the base data (e.g. after reloading from the server). |
| `pending` | `boolean` | — | There are pending changes; combine it with useSpinDelay for a “Saving…” line. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### useOptimisticList

```tsx
type Network = "fast" | "slow" | "error";

/** Simulated request: fast 150ms · slow 2s · fails after 1.2s. */
function fakeRequest<T>(network: Network, value: T): Promise<T> {
  const ms = network === "fast" ? 150 : network === "slow" ? 2000 : 1200;
  return new Promise((resolve, reject) =>
    window.setTimeout(() => (network === "error" ? reject(new Error("Connection lost")) : resolve(value)), ms),
  );
}

function NetworkToggle({ value, onChange }: { value: Network; onChange: (value: Network) => void }) {
  return (
    <ToggleGroup
      type="single"
      size="small"
      aria-label="Simulated network speed"
      value={value}
      onValueChange={(next) => next && onChange(next as Network)}
    >
      <ToggleGroupItem value="fast">Fast · 150ms</ToggleGroupItem>
      <ToggleGroupItem value="slow">Slow · 2s</ToggleGroupItem>
      <ToggleGroupItem value="error">Error</ToggleGroupItem>
    </ToggleGroup>
  );
}

type Todo = { id: string; title: string; done: boolean };

function TodoDemo() {
  const [network, setNetwork] = useState<Network>("slow");
  const { items, mutate, pending } = useOptimisticList<Todo>([
    { id: "1", title: "Review the home page design", done: true },
    { id: "2", title: "Write the Wait UX docs", done: false },
    { id: "3", title: "Prepare Friday's demo", done: false },
  ]);
  const saving = useSpinDelay(pending);

  const toggle = (id: string) =>
    mutate(
      (list) => list.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)),
      () => fakeRequest(network, null),
      { errorTitle: "Couldn't update the task" },
    );

  const remove = (id: string) =>
    mutate(
      (list) => list.filter((todo) => todo.id !== id),
      () => fakeRequest(network, null),
      { errorTitle: "Couldn't delete the task" },
    );

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <NetworkToggle value={network} onChange={setNetwork} />
        <span role="status" className="text-caption1 text-foreground-3">
          {saving ? "Saving…" : "All changes saved"}
        </span>
      </div>
      <ul className="flex flex-col rounded-xlarge border border-stroke-2 bg-background-1">
        {items.map((todo) => (
          <li key={todo.id} className="flex items-center justify-between gap-2 border-b border-stroke-2 px-3 py-1 last:border-b-0">
            <Checkbox label={todo.title} checked={todo.done} onCheckedChange={() => toggle(todo.id)} />
            <Button
              appearance="subtle"
              size="small"
              icon={<Delete20Regular />}
              aria-label={`Delete “${todo.title}”`}
              onClick={() => remove(todo.id)}
            />
          </li>
        ))}
        {items.length === 0 && <li className="px-3 py-4 text-center text-body1 text-foreground-3">Nothing left to do.</li>}
      </ul>
    </div>
  );
}
```

### Waiting for the server vs. optimistic

On a slow network the left button spins for 2 seconds; the right one changes at once and only reverts on an error.

```tsx
type Network = "fast" | "slow" | "error";

/** Simulated request: fast 150ms · slow 2s · fails after 1.2s. */
function fakeRequest<T>(network: Network, value: T): Promise<T> {
  const ms = network === "fast" ? 150 : network === "slow" ? 2000 : 1200;
  return new Promise((resolve, reject) =>
    window.setTimeout(() => (network === "error" ? reject(new Error("Connection lost")) : resolve(value)), ms),
  );
}

function NetworkToggle({ value, onChange }: { value: Network; onChange: (value: Network) => void }) {
  return (
    <ToggleGroup
      type="single"
      size="small"
      aria-label="Simulated network speed"
      value={value}
      onValueChange={(next) => next && onChange(next as Network)}
    >
      <ToggleGroupItem value="fast">Fast · 150ms</ToggleGroupItem>
      <ToggleGroupItem value="slow">Slow · 2s</ToggleGroupItem>
      <ToggleGroupItem value="error">Error</ToggleGroupItem>
    </ToggleGroup>
  );
}

function CompareDemo() {
  const [network, setNetwork] = useState<Network>("slow");
  const [liked, setLiked] = useState(false);
  const [saving, setSaving] = useState(false);
  const { items, mutate } = useOptimisticList<string>([]);
  const optimisticLiked = items.includes("post-1");

  async function likeAndWait() {
    setSaving(true);
    try {
      await fakeRequest(network, null);
      setLiked((v) => !v);
    } catch {
      toast({ intent: "error", title: "Couldn't like the post", timeout: -1 });
    } finally {
      setSaving(false);
    }
  }

  const likeOptimistic = () =>
    mutate(
      (ids) => (ids.includes("post-1") ? ids.filter((id) => id !== "post-1") : [...ids, "post-1"]),
      () => fakeRequest(network, null),
      { errorTitle: "Couldn't like the post" },
    );

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <NetworkToggle value={network} onChange={setNetwork} />
      <div className="grid w-full max-w-sm grid-cols-2 gap-3">
        <div className="flex flex-col items-center gap-2 rounded-xlarge border border-stroke-2 bg-background-1 p-4">
          <span className="text-caption1 font-semibold text-foreground-3">Wait for server</span>
          <Button
            aria-pressed={liked}
            icon={liked ? <Heart20Filled className="text-brand-foreground-1" /> : <Heart20Regular />}
            loading={saving}
            onClick={likeAndWait}
          >
            Like
          </Button>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-xlarge border border-stroke-2 bg-background-1 p-4">
          <span className="text-caption1 font-semibold text-foreground-3">Optimistic</span>
          <Button
            aria-pressed={optimisticLiked}
            icon={optimisticLiked ? <Heart20Filled className="text-brand-foreground-1" /> : <Heart20Regular />}
            onClick={likeOptimistic}
          >
            Like
          </Button>
        </div>
      </div>
    </div>
  );
}
```

### Add an item and restore the input on error

mutate returns false on failure; put the comment back in the input so people don't lose their text.

```tsx
type Network = "fast" | "slow" | "error";

/** Simulated request: fast 150ms · slow 2s · fails after 1.2s. */
function fakeRequest<T>(network: Network, value: T): Promise<T> {
  const ms = network === "fast" ? 150 : network === "slow" ? 2000 : 1200;
  return new Promise((resolve, reject) =>
    window.setTimeout(() => (network === "error" ? reject(new Error("Connection lost")) : resolve(value)), ms),
  );
}

function NetworkToggle({ value, onChange }: { value: Network; onChange: (value: Network) => void }) {
  return (
    <ToggleGroup
      type="single"
      size="small"
      aria-label="Simulated network speed"
      value={value}
      onValueChange={(next) => next && onChange(next as Network)}
    >
      <ToggleGroupItem value="fast">Fast · 150ms</ToggleGroupItem>
      <ToggleGroupItem value="slow">Slow · 2s</ToggleGroupItem>
      <ToggleGroupItem value="error">Error</ToggleGroupItem>
    </ToggleGroup>
  );
}

type Comment = { id: string; text: string };

function CommentDemo() {
  const [network, setNetwork] = useState<Network>("fast");
  const [draft, setDraft] = useState("");
  const { items, mutate } = useOptimisticList<Comment>([
    { id: "c1", text: "Love this shade of pink!" },
    { id: "c2", text: "The blossoms came out earlier than usual this year." },
  ]);

  async function send(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    const comment = { id: String(Date.now()), text };
    const ok = await mutate((list) => [...list, comment], () => fakeRequest(network, null), {
      errorTitle: "Couldn't post the comment",
      errorBody: "Your text is back in the input.",
    });
    if (!ok) setDraft((current) => current || text);
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <NetworkToggle value={network} onChange={setNetwork} />
      <ul className="flex flex-col gap-2">
        {items.map((comment) => (
          <li key={comment.id} className="rounded-xlarge bg-background-1 px-3 py-2 text-body1 text-foreground-1 shadow-2">
            {comment.text}
          </li>
        ))}
      </ul>
      <form onSubmit={send} className="flex items-center gap-2">
        <Input
          aria-label="Comment"
          placeholder="Write a comment…"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          rootClassName="flex-1"
        />
        <Button type="submit" appearance="primary" icon={<Send20Regular className="rtl:-scale-x-100" />} aria-label="Send" />
      </form>
    </div>
  );
}
```
