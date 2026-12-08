# PageProgress

A thin brand-colored progress bar along the top edge: signals that the app is working during route changes or background loads without covering what you're reading.

- Category: Feedback
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/pageprogress

Two modes: determinate (value 0–1) when the real progress is known, and trickle (active), which creeps toward ~94%, then runs to 100% and fades out when done. The imperative controller pageProgress.start() / .done() / .set(n) can be called from anywhere (a router, a fetch wrapper) without context. start/done calls are counted, so overlapping tasks still finish at the right moment. With prefers-reduced-motion, the width doesn't animate and the bar doesn't fade.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { PageProgress, PageProgressFallback, pageProgress, usePageProgress } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { PageProgress, PageProgressFallback, pageProgress, usePageProgress } from "@/components/ui";
```

## Do

- Mount one PageProgress at the app root and drive it with pageProgress or PageProgressFallback.
- Use value when there is real progress; use trickle when all you know is that work is running.
- Keep the old page content visible while the new page loads.

## Don't

- Don't use PageProgress for a local action inside one region. Use LoadingOverlay or Button loading.
- Don't forget to call done() in finally, or the bar stays at ~94% forever.
- Don't make the bar thick or give it a status color. It is a background signal, not a notification.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | 0–1, determinate mode; ≥ 1 → completes, then fades out. |
| `active` | `boolean` | — | true → shows the bar (trickle if there is no value); false → runs to 100%, then fades out. |
| `controller` | `PageProgressController` | `pageProgress` | Controller used when value / active aren't passed. |
| `position` | `"fixed" \| "absolute"` | `"fixed"` | fixed: top edge of the viewport (portal, z-50) · absolute: top edge of the relative parent. |
| `thickness` | `"medium" \| "large"` | `"medium"` | 2px / 4px. |
| `label` | `string` | `"Loading page"` | aria-label of the progressbar. |
| `pageProgress.start() / .done() / .set(n) / .reset()` | `PageProgressController` | — | Imperative control; start/done calls are counted. createPageProgress() creates a separate controller. |
| `PageProgressFallback / usePageProgress(active?)` | `component / hook` | — | Runs the bar while mounted (as a Suspense fallback) or while active. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### PageProgress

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

const PAGES = ["Overview", "Orders", "Reports"];

function RouteDemo() {
  const [network, setNetwork] = useState<Network>("slow");
  const [page, setPage] = useState(PAGES[0]);
  const [navigating, setNavigating] = useState(false);
  const [failed, setFailed] = useState(false);

  async function go(next: string) {
    setNavigating(true);
    setFailed(false);
    try {
      await fakeRequest(network, null);
      setPage(next);
    } catch {
      setFailed(true);
    } finally {
      setNavigating(false);
    }
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <NetworkToggle value={network} onChange={setNetwork} />
      <div className="relative overflow-hidden rounded-xlarge border border-stroke-2 bg-background-1">
        <PageProgress position="absolute" active={navigating} label="Opening page" />
        <nav aria-label="Sample pages" className="flex gap-1 border-b border-stroke-2 p-2">
          {PAGES.map((name) => (
            <Button
              key={name}
              size="small"
              appearance={name === page ? "secondary" : "subtle"}
              aria-current={name === page ? "page" : undefined}
              onClick={() => go(name)}
            >
              {name}
            </Button>
          ))}
        </nav>
        <div className="flex flex-col gap-1 p-4">
          <h3 className="text-subtitle2 font-semibold text-foreground-1">{page}</h3>
          <p className="text-body1 text-foreground-3">
            {failed
              ? "Couldn't open the page. You're still on the old one; click again to retry."
              : "The old page stays in place while the new one loads."}
          </p>
        </div>
      </div>
    </div>
  );
}
```

### Determinate (value)

When the real progress is known (a file upload), pass value; add active so the bar only shows during the upload.

```tsx
function UploadDemo() {
  const [uploading, setUploading] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!uploading) return;
    const timer = window.setInterval(() => setValue((v) => Math.min(1, v + 0.08 + Math.random() * 0.12)), 300);
    return () => window.clearInterval(timer);
  }, [uploading]);

  useEffect(() => {
    if (value >= 1) setUploading(false);
  }, [value]);

  function start() {
    setValue(0);
    setUploading(true);
  }

  return (
    <div className="relative flex w-full max-w-sm flex-col items-center gap-2 overflow-hidden rounded-xlarge border border-stroke-2 bg-background-1 p-5">
      <PageProgress position="absolute" thickness="large" active={uploading} value={value} label="Uploading file" />
      <Button appearance="primary" loading={uploading} loadingText="Uploading…" onClick={start}>
        Upload file
      </Button>
      <span className="text-caption1 text-foreground-3 tabular-nums">
        {uploading ? `${Math.round(value * 100)}%` : value >= 1 ? "Upload complete" : "No file yet"}
      </span>
    </div>
  );
}
```

### Imperative controller

In an app, mount one <PageProgress /> at the root and call pageProgress.start() / .done(). The example uses its own createPageProgress() so it doesn't touch the docs site's bar.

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

const syncProgress = createPageProgress();

function StoreDemo() {
  const [network, setNetwork] = useState<Network>("slow");

  async function sync() {
    syncProgress.start();
    try {
      await fakeRequest(network, null);
      toast({ intent: "success", title: "Synced" });
    } catch {
      toast({ intent: "error", title: "Sync failed", body: "Check your connection and try again.", timeout: -1 });
    } finally {
      syncProgress.done();
    }
  }

  return (
    <div className="flex max-w-sm flex-col items-center gap-3 text-center">
      <PageProgress controller={syncProgress} />
      <NetworkToggle value={network} onChange={setNetwork} />
      <Button appearance="primary" icon={<ArrowSync20Regular />} onClick={sync}>
        Sync
      </Button>
      <p className="text-caption1 text-foreground-3">
        The bar runs along the top edge of the window. Click several times: it only finishes once every sync is done.
      </p>
    </div>
  );
}
```

### Suspense & lazy routes

PageProgressFallback as the Suspense fallback: the bar runs while the chunk loads, with no spinner in the middle of the page.

```tsx
const routeProgress = createPageProgress();

function Article() {
  return (
    <p className="max-w-xs text-center text-body1 text-foreground-2">
      The article has loaded. While you waited, the bar at the top ran instead of a spinner in the middle of the page.
    </p>
  );
}

function SuspenseDemo() {
  const [Page, setPage] = useState<LazyExoticComponent<ComponentType> | null>(null);

  function open() {
    setPage(() =>
      lazy(
        () =>
          new Promise<{ default: ComponentType }>((resolve) =>
            window.setTimeout(() => resolve({ default: Article }), 1500),
          ),
      ),
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <PageProgress controller={routeProgress} />
      <Button onClick={open}>Open article</Button>
      <Suspense fallback={<PageProgressFallback controller={routeProgress} />}>{Page && <Page />}</Suspense>
    </div>
  );
}
```
