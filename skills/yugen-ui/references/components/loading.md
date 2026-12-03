# LoadingOverlay & useSpinDelay

Show loaders at the right moment and only over the region that is loading: no flash for fast responses, no flicker for slow ones.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/loading

useSpinDelay(loading, { delay, minDuration }) only turns the loader on when the wait lasts longer than delay (300ms by default), and once it is shown keeps it for at least minDuration (500ms). LoadingOverlay is built on this hook: it covers a region with a dimmed surface, a Spinner and a label while the old content keeps its place underneath. The region gets aria-busy and the label is announced through a live region.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { LoadingOverlay, useSpinDelay } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { LoadingOverlay, useSpinDelay } from "@/components/ui";
```

## Do

- Wrap every loader (spinner, overlay, “Saving…”) in useSpinDelay so responses under 300ms don't cause a flash.
- Cover only the region that is loading, and keep the old content when refreshing data that is already shown.
- Set aria-busy on the loading region and say in words what is happening (“Refreshing…”).

## Don't

- Don't cover the whole page for a local action.
- Don't hide a loader a few dozen milliseconds after it appears. Keep minDuration.
- Don't move focus into the overlay. Focus stays where people are working.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `useSpinDelay(loading, options)` | `(boolean, SpinDelayOptions) => boolean` | — | Returns true when the loader should be shown. |
| `options.delay` | `number` | `300` | Wait (ms) before showing; if the work finishes sooner, nothing is shown. |
| `options.minDuration` | `number` | `500` | Minimum time (ms) the loader stays once shown. |
| `LoadingOverlay.loading` | `boolean` | — | The region is loading; aria-busy updates right away, the overlay follows delay. |
| `label` | `ReactNode` | `"Loading…"` | Label under the Spinner; a string label is announced through a live region when the overlay appears. |
| `delay / minDuration` | `number` | `0 / 500 when delay is set` | Passed to useSpinDelay. |
| `spinnerSize` | `SpinnerSize` | `"medium"` | Spinner size. |
| `overlayClassName` | `string` | — | Class for the overlay (opacity, padding…). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### LoadingOverlay & useSpinDelay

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

const ORDERS = [
  { id: "ORD-1024", customer: "Alex Chen", total: "$1,250.00" },
  { id: "ORD-1025", customer: "Maria Garcia", total: "$860.00" },
  { id: "ORD-1026", customer: "Sam Lee", total: "$2,040.00" },
];

function OverlayDemo() {
  const [network, setNetwork] = useState<Network>("slow");
  const [loading, setLoading] = useState(false);
  const [updatedAt, setUpdatedAt] = useState(() => new Date().toLocaleTimeString("en-US"));

  async function refresh() {
    if (loading) return;
    setLoading(true);
    try {
      await fakeRequest(network, null);
      setUpdatedAt(new Date().toLocaleTimeString("en-US"));
    } catch {
      toast({ intent: "error", title: "Couldn't refresh", body: "Showing the last loaded data.", timeout: -1 });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <NetworkToggle value={network} onChange={setNetwork} />
        <Button icon={<ArrowClockwise20Regular />} onClick={refresh}>
          Refresh
        </Button>
      </div>
      <LoadingOverlay
        loading={loading}
        delay={300}
        label="Refreshing…"
        className="rounded-xlarge border border-stroke-2 bg-background-1"
      >
        <ul className="flex flex-col">
          {ORDERS.map((order) => (
            <li key={order.id} className="flex items-center justify-between gap-3 border-b border-stroke-2 px-4 py-3">
              <span className="text-body1 text-foreground-1">
                {order.id} · {order.customer}
              </span>
              <span className="text-body1 font-semibold text-foreground-1">{order.total}</span>
            </li>
          ))}
        </ul>
        <p className="px-4 py-2 text-caption1 text-foreground-3">Updated at {updatedAt}</p>
      </LoadingOverlay>
    </div>
  );
}
```

### With and without useSpinDelay

Choose “Fast” and click “Load” a few times: the left panel flashes a spinner for 150ms, the right one doesn't change. Choose “Slow”: the right panel waits 300ms, then stays steady.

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

function SpinDelayDemo() {
  const [network, setNetwork] = useState<Network>("fast");
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);
  const delayed = useSpinDelay(loading, { delay: 300, minDuration: 500 });

  async function load() {
    if (loading) return;
    setLoading(true);
    await fakeRequest(network, null).catch(() => null);
    setLoading(false);
    setCount((n) => n + 1);
  }

  const panels = [
    { title: "No delay", busy: loading },
    { title: "useSpinDelay", busy: delayed },
  ];

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <NetworkToggle value={network} onChange={setNetwork} />
        <Button appearance="primary" onClick={load}>
          Load
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {panels.map((panel) => (
          <div
            key={panel.title}
            className="flex h-28 flex-col items-center justify-center gap-2 rounded-xlarge border border-stroke-2 bg-background-1 p-3"
          >
            <span className="text-caption1 font-semibold text-foreground-3">{panel.title}</span>
            {panel.busy ? <Spinner size="small" /> : <span className="text-body1 text-foreground-1">Loads: {count}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Keep old content under the overlay

When refreshing data that is already on screen, dim it with an overlay instead of replacing it with a skeleton, so people can still read the old numbers.

```tsx
<LoadingOverlay loading label="Updating…" className="w-72 rounded-xlarge border border-stroke-2 bg-background-1 p-4">
  <p className="text-caption1 text-foreground-3">October revenue</p>
  <p className="text-title2 font-semibold text-foreground-1">$128,400</p>
  <p className="text-caption1 text-foreground-3">Up 12% from last month</p>
</LoadingOverlay>
```

### Small indicators need a delay too

The “Saving…” line of an autosave uses the same useSpinDelay; a fast save only ever shows “Saved”.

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

function AutosaveDemo() {
  const [network, setNetwork] = useState<Network>("fast");
  const [enabled, setEnabled] = useState(true);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const showSaving = useSpinDelay(saving);

  async function change(next: boolean) {
    setEnabled(next);
    setSaving(true);
    try {
      await fakeRequest(network, next);
      setFailed(false);
    } catch {
      setEnabled(!next);
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <NetworkToggle value={network} onChange={setNetwork} />
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xlarge border border-stroke-2 bg-background-1 px-4 py-2">
        <Switch label="Email notifications" checked={enabled} onCheckedChange={change} />
        <span role="status" className="flex items-center gap-1 text-caption1 text-foreground-3">
          {showSaving ? (
            <>
              <Spinner size="extra-tiny" aria-hidden />
              Saving…
            </>
          ) : failed ? (
            <span className="text-danger-foreground-1">Couldn't save, change undone</span>
          ) : (
            "Saved"
          )}
        </span>
      </div>
    </div>
  );
}
```
