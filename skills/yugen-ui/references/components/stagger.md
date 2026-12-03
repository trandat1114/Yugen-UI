# Stagger

Stagger reveals child elements one after another, separated by a short delay.

- Category: Motion
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/stagger

When visible turns on, Stagger sets visible on each child in turn; when it turns off, the children hide in reverse order. Fade/Scale/Slide/Blur/Rotate/Collapse children are controlled directly; other elements are wrapped in a Fade automatically. Stagger renders a fragment, so place it inside a layout element (flex, grid).

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Stagger } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Stagger } from "@/components/ui";
```

## Do

- Use it for short lists (≤ 10 items) to give rhythm when content appears.
- Keep itemDelay short (faster/fast).

## Don't

- Don't stagger long lists or data that updates constantly.
- Don't make people wait for the animation to finish before they can interact.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visible` | `boolean` | — | Shows or hides the whole group. |
| `itemDelay` | `"faster" \| "fast" \| "normal" \| "gentle" \| "slow"` | `"faster"` | Delay between two items (--duration* tokens). |
| `appear` | `boolean` | `false` | Runs the sequence on the first mount. |
| `unmountOnExit` | `boolean` | `false` | Passed to each child (unless the child sets its own). |
| `children` | `ReactNode` | — | Presence components or plain elements (wrapped in Fade). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Stagger

```tsx
const tasks = ["Design tokens", "Build components", "Write docs", "Test RTL", "Release"];

function StaggerDemo() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="flex w-64 flex-col gap-3">
      <Button onClick={() => setVisible((v) => !v)}>{visible ? "Hide list" : "Show list"}</Button>
      <div className="flex flex-col gap-1">
        <Stagger visible={visible}>
          {tasks.map((task) => (
            <div key={task} className="rounded-medium bg-background-1 px-3 py-2 text-body1 shadow-2">
              {task}
            </div>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
```

### With Slide

The children are presence components, so they keep their own motion; itemDelay="fast".

```tsx
function StaggerSlideDemo() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <Button onClick={() => setVisible((v) => !v)}>{visible ? "Hide" : "Show"}</Button>
      <div className="flex gap-2">
        <Stagger visible={visible} itemDelay="fast">
          {["桜", "幽", "玄", "和", "風"].map((ch) => (
            <Slide key={ch} visible from="bottom">
              <div className="flex size-12 items-center justify-center rounded-large bg-brand-background-2 text-title3 text-brand-foreground-2">
                {ch}
              </div>
            </Slide>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
```

### appear with Scale

A grid of tiles scales in one by one as soon as it mounts.

```tsx
function StaggerAppearDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-center gap-3">
      <Button icon={<ArrowClockwise20Regular />} onClick={() => setRun((r) => r + 1)}>
        Replay
      </Button>
      <div key={run} className="grid grid-cols-4 gap-2">
        <Stagger visible appear itemDelay="faster">
          {Array.from({ length: 8 }, (_, i) => (
            <Scale key={i} visible>
              <div className="size-12 rounded-medium bg-background-1 shadow-4" />
            </Scale>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
```
