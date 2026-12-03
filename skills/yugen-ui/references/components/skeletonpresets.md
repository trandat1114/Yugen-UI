# Skeleton presets

Ready-made skeletons for paragraphs, avatars, cards, lists and tables, with the size, radius and spacing of the real components.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/skeletonpresets

The presets are built on SkeletonItem and inherit animation (wave / pulse) and appearance (opaque / translucent). On its own, each preset is a Skeleton (role="progressbar", aria-busy); nested presets don't repeat the announcement for screen readers. Use them as the skeleton prop of AsyncContent.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { SkeletonText, SkeletonAvatar, SkeletonCard, SkeletonList, SkeletonTable } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { SkeletonText, SkeletonAvatar, SkeletonCard, SkeletonList, SkeletonTable } from "@/components/ui";
```

## Do

- Match the real layout: same number of columns, avatar size, line height and button position.
- Only sketch the parts that will definitely be there; keep the line count close to typical data.
- Use translucent on colored surfaces, and pulse when wave is distracting.

## Don't

- Don't draw skeletons for content that is already available (page title, static labels).
- Don't use skeletons for actions under 300ms. Leave that to AsyncContent / useSpinDelay.
- Don't put a Spinner in the middle of a skeleton.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `SkeletonText.lines / size` | `number · "small" \| "medium" \| "large"` | `3 · "medium"` | Number of lines (the last one at 60%) and line height. |
| `SkeletonAvatar.size / shape` | `SkeletonItemSize · "circular" \| "square"` | `32 · "circular"` | Side length (px) and shape. |
| `SkeletonCard.header / media / lines / actions` | `boolean · boolean · number · number` | `false · true · 2 · 2` | Parts of the card. |
| `SkeletonList.rows / avatarSize / avatarShape` | `number · SkeletonItemSize · "circular" \| "square"` | `3 · 40 · "circular"` | Number of rows and the avatar in each row. |
| `SkeletonTable.rows / columns / header` | `number · number · boolean` | `5 · 4 · true` | Table dimensions. |
| `animation / appearance` | `"wave" \| "pulse" · "opaque" \| "translucent"` | `"wave" · "opaque"` | Same as Skeleton; nested presets inherit from the outer preset. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Skeleton presets

```tsx
<SkeletonCard className="w-72" />
<SkeletonList rows={3} className="w-72" />
```

### SkeletonText

lines sets the number of lines, with a shorter last line; size small 12 · medium 16 · large 20px.

```tsx
<div className="flex w-64 flex-col gap-4">
  <SkeletonText lines={2} size="small" />
  <SkeletonText lines={3} />
  <SkeletonText lines={2} size="large" animation="pulse" />
</div>
```

### SkeletonAvatar

Use the same size as the Avatar it stands in for.

```tsx
<SkeletonAvatar size={24} />
<SkeletonAvatar />
<SkeletonAvatar size={48} />
<SkeletonAvatar size={48} shape="square" />
```

### SkeletonTable

rows × columns, with 44px rows like Table size medium.

```tsx
<SkeletonTable rows={4} columns={4} className="max-w-lg" />
```

### Skeleton that matches the real content

SkeletonCard with header + 2 lines + 2 buttons lines up exactly with the Card below, so nothing shifts when they swap.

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

function FidelityDemo() {
  const [network, setNetwork] = useState<Network>("slow");
  const [status, setStatus] = useState<AsyncStatus>("success");

  async function reload() {
    setStatus("loading");
    try {
      await fakeRequest(network, null);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="flex w-72 flex-col gap-3">
      <NetworkToggle value={network} onChange={setNetwork} />
      <Button icon={<ArrowClockwise20Regular />} className="self-start" onClick={reload}>
        Reload card
      </Button>
      <AsyncContent status={status} onRetry={reload} skeleton={<SkeletonCard header lines={2} actions={2} />}>
        <Card>
          <CardHeader image={<Avatar name="Hana Sato" />} header="Hana Sato" description="2 hours ago" />
          <div className="aspect-video rounded-medium bg-gradient-sakura" />
          <div className="flex flex-col gap-2">
            <p className="text-subtitle1 font-semibold text-foreground-1">Spring in Kyoto</p>
            <CardContent>The cherry trees along the Philosopher's Path are in full bloom. Go early in the morning.</CardContent>
          </div>
          <CardFooter>
            <Button appearance="primary">View</Button>
            <Button>Share</Button>
          </CardFooter>
        </Card>
      </AsyncContent>
    </div>
  );
}
```
