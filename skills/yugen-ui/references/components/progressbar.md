# ProgressBar

ProgressBar shows the progress of a running task, with a known percentage or as indeterminate.

- Category: Feedback
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/progressbar

Use it for tasks that take longer than a few seconds, such as uploading files, installing or syncing. When the total amount of work is known, pass `value` (0 → max); otherwise leave `value` out and the bar keeps moving. Use the semantic colors (success/warning/error) only to report the result, and always add text that describes it.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { ProgressBar } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { ProgressBar } from "@/components/ui";
```

## Do

- Add a label that describes the task and, where possible, the time or amount left.
- Switch to the determinate form as soon as the total amount of work is known.
- Switch to success / error when the task ends, with text that explains the result.

## Don't

- Don't use it for tasks under 1–2 seconds. Use Spinner or show nothing.
- Don't let the bar move backward or sit at 99% for a long time.
- Don't use color as the only signal for an error.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Value from 0 to max. Leave it out for an indeterminate bar. |
| `max` | `number` | `1` | Maximum value. |
| `thickness` | `"medium" \| "large"` | `"medium"` | Thickness 2px / 4px. |
| `shape` | `"rounded" \| "square"` | `"rounded"` | Rounded or square ends. |
| `color` | `"brand" \| "success" \| "warning" \| "error"` | `"brand"` | Bar color. |
| `label / description` | `ReactNode` | — | Label above and description below (aria attributes are set automatically). |
| `rootClassName` | `string` | — | Class for the outer wrapper when there is a label / description. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### ProgressBar

```tsx
<ProgressBar value={0.6} label="Uploading files" description="6 of 10 files · about 1 minute left" rootClassName="w-72" />
```

### Indeterminate

Leave out `value` when the total time is unknown.

```tsx
<ProgressBar label="Syncing folder…" rootClassName="w-72" />
```

### Color, thickness & shape

thickness medium (2px) / large (4px); shape rounded / square. Without a label, set aria-label.

```tsx
<div className="flex w-72 flex-col gap-4">
  <ProgressBar value={0.4} aria-label="Default" />
  <ProgressBar value={0.4} thickness="large" aria-label="Thick" />
  <ProgressBar value={1} color="success" thickness="large" aria-label="Complete" />
  <ProgressBar value={0.85} color="warning" thickness="large" aria-label="Storage almost full" />
  <ProgressBar value={0.3} color="error" thickness="large" shape="square" aria-label="Upload failed" />
</div>
```

### Updating over time

Switch to success when the task finishes and update the description to match.

```tsx
function UploadDemo() {
  const [value, setValue] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setValue((v) => Math.min(v + 0.1, 1)), 400);
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (value >= 1) setRunning(false);
  }, [value]);

  const done = value >= 1;

  return (
    <div className="flex w-72 flex-col gap-3">
      <ProgressBar
        value={value}
        color={done ? "success" : "brand"}
        label="Q3 report.pdf"
        description={done ? "Done" : Math.round(value * 100) + "%"}
      />
      <Button
        size="small"
        className="self-start"
        disabled={running}
        onClick={() => {
          setValue(0);
          setRunning(true);
        }}
      >
        {done ? "Upload again" : "Start upload"}
      </Button>
    </div>
  );
}
```
