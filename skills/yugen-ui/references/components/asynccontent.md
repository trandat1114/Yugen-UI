# AsyncContent & ErrorState

One place for every state of async data (idle, loading, loaded, empty, error), with skeletons that don't flicker and errors that always offer a way out.

- Category: Feedback
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/asynccontent

AsyncContent takes a status and renders exactly one state. Loading uses useSpinDelay: if the response arrives within 300ms, the previous state stays and no skeleton flashes. The error state defaults to ErrorState (role="alert") with a Retry button that switches to loading by itself; the empty state defaults to Empty. If the focused button gets replaced, focus stays inside the region instead of falling back to the top of the page.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { AsyncContent, ErrorState, type AsyncStatus } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { AsyncContent, ErrorState, type AsyncStatus } from "@/components/ui";
```

## Do

- Keep empty and error clearly apart. Empty is a valid result; an error needs a way out.
- An error says what happened and offers a retry right there.
- Pass a skeleton that matches the layout of the real content.

## Don't

- Don't leave a blank area on an error or when there is no data.
- Don't use technical messages (error codes, stack traces) as the title.
- Don't use role="alert" for first-load errors in many regions at once. They would all be announced in a burst.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `"idle" \| "loading" \| "success" \| "error" \| "empty"` | — | State to render. |
| `children` | `ReactNode \| () => ReactNode` | — | Content on success; the function form is only called on success. |
| `skeleton` | `ReactNode` | `SkeletonText, 3 lines` | Shown while loading (after delay). |
| `error` | `ReactNode \| ({ retry, retrying }) => ReactNode` | `ErrorState` | Replaces the error UI. |
| `empty / idle` | `ReactNode` | — | Empty UI (Empty by default) / not-yet-loaded UI (nothing by default). |
| `onRetry` | `() => void \| Promise` | — | Passed to the Retry button of the default ErrorState. |
| `delay / minDuration` | `number` | `300 / 500` | How long to wait before showing the loader, and the minimum time it stays once shown (ms). See useSpinDelay. |
| `loadingLabel` | `string` | `"Loading…"` | Text announced to screen readers when the skeleton appears. |
| `ErrorState.title / description / icon` | `ReactNode` | — | Error content; the default text is in Vietnamese. |
| `ErrorState.onRetry / retrying / retryLabel` | `() => void \| Promise · boolean · ReactNode` | — | Retry button; a Promise or retrying puts the button in its loading state. |
| `ErrorState.secondaryAction` | `ReactNode` | — | Secondary action (Report a problem, Go back…). |
| `ErrorState.variant / size` | `"default" \| "alert" · "small" \| "medium"` | `"default" · "medium"` | alert adds role="alert"; small is a compact single line. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### AsyncContent & ErrorState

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

type Member = { id: number; name: string; role: string };

const MEMBERS: Member[] = [
  { id: 1, name: "Alex Chen", role: "Designer" },
  { id: 2, name: "Maria Garcia", role: "Frontend engineer" },
  { id: 3, name: "Sam Lee", role: "Product manager" },
];

function AsyncContentDemo() {
  const [network, setNetwork] = useState<Network>("slow");
  const [empty, setEmpty] = useState(false);
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [members, setMembers] = useState<Member[]>([]);

  async function load() {
    setStatus("loading");
    try {
      const data = await fakeRequest(network, empty ? [] : MEMBERS);
      setMembers(data);
      setStatus(data.length ? "success" : "empty");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <NetworkToggle value={network} onChange={setNetwork} />
        <Switch label="Return empty" checked={empty} onCheckedChange={setEmpty} />
      </div>
      <Button appearance="primary" className="self-start" onClick={load}>
        Load members
      </Button>
      <AsyncContent
        status={status}
        onRetry={load}
        skeleton={<SkeletonList rows={3} />}
        idle={<p className="text-body1 text-foreground-3">Click “Load members” to start.</p>}
        className="min-h-48 rounded-xlarge border border-stroke-2 bg-background-1 p-4"
      >
        <ul className="flex flex-col gap-4">
          {members.map((member) => (
            <li key={member.id} className="flex items-center gap-3">
              <Avatar name={member.name} size={40} color="colorful" />
              <div className="flex flex-col">
                <span className="text-body1 font-semibold text-foreground-1">{member.name}</span>
                <span className="text-caption1 text-foreground-3">{member.role}</span>
              </div>
            </li>
          ))}
        </ul>
      </AsyncContent>
    </div>
  );
}
```

### ErrorState with retry

If onRetry returns a Promise, the Retry button shows a spinner until it settles; focus stays on the button.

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

function RetryDemo() {
  const [network, setNetwork] = useState<Network>("slow");

  return (
    <div className="flex w-full flex-col items-center gap-2">
      <NetworkToggle value={network} onChange={setNetwork} />
      <ErrorState
        icon={<CloudOff24Regular />}
        title="Connection lost"
        description="Couldn't load comments. Check your network and try again."
        onRetry={() =>
          fakeRequest(network, null).then(
            () => toast({ intent: "success", title: "Comments reloaded" }),
            () => toast({ intent: "error", title: "Still can't connect", timeout: -1 }),
          )
        }
        secondaryAction={<Button appearance="subtle">Report a problem</Button>}
      />
    </div>
  );
}
```

### Compact ErrorState

size="small" for cards, panels and list rows.

```tsx
<ErrorState
  size="small"
  title="Couldn't load the chart"
  description="This week's data isn't available yet."
  onRetry={() => undefined}
  className="w-full max-w-md rounded-xlarge border border-stroke-2 bg-background-1"
/>
```

### Custom empty state

Empty isn't an error: say why there is nothing here and suggest a next step.

```tsx
<AsyncContent
  status="empty"
  className="w-full max-w-sm"
  empty={
    <Empty variant="outline">
      <EmptyHeader>
        <EmptyMedia>
          <Search24Regular />
        </EmptyMedia>
        <EmptyTitle>No results</EmptyTitle>
        <EmptyDescription>Try a different keyword or remove some filters.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  }
/>
```
