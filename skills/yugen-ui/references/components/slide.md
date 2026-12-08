# Slide

Slide moves an element in from the start, end, top or bottom edge.

- Category: Motion
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/slide

start/end are logical directions: in RTL, start is the right edge (flipped through the rtl: variant). It moves 20px (spacingXL) while fading. Use it for notices, action bars and content that changes between steps.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Slide } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Slide } from "@/components/ui";
```

## Do

- Slide in from the side the element is anchored to (notices from the bottom, panels from the edge).
- Use start/end instead of left/right so RTL works.

## Don't

- Don't slide several elements in different directions at the same time.
- Don't use Slide for tooltips or menus. They have their own animation.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visible` | `boolean` | — | true runs the enter motion; false runs the exit motion. |
| `appear` | `boolean` | `false` | Runs the enter motion on the first render (when visible = true). |
| `unmountOnExit` | `boolean` | `false` | Removes the element from the DOM once the exit finishes. When false, the element is hidden (visibility: hidden). |
| `duration` | `"faster" \| "fast" \| "normal" \| "gentle" \| "slow"` | `"normal"` | Enter duration, mapped to the --durationFaster … --durationSlow tokens; easing --curveDecelerateMid. |
| `exitDuration` | `"faster" \| "fast" \| "normal" \| "gentle" \| "slow"` | `= duration` | Exit duration; easing --curveAccelerateMid. |
| `onMotionFinish` | `(direction: "enter" \| "exit") => void` | — | Called when a motion phase ends. |
| `children` | `ReactElement` | — | A single element. It receives the motion classes through Slot. |
| `from` | `"start" \| "end" \| "top" \| "bottom"` | `"bottom"` | Edge it slides in from (start/end follow the text direction). |
| `animateOpacity` | `boolean` | `true` | Fades as well. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Slide

```tsx
function SlideDemo() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="flex flex-col items-center gap-3">
      <Button onClick={() => setVisible((v) => !v)}>{visible ? "Hide" : "Show"}</Button>
      <div className="grid grid-cols-4 gap-3">
        {(["start", "end", "top", "bottom"] as const).map((from) => (
          <Slide key={from} visible={visible} from={from}>
            <div className="flex size-20 items-center justify-center rounded-xlarge bg-background-1 text-body1 font-semibold shadow-8">
              {from}
            </div>
          </Slide>
        ))}
      </div>
    </div>
  );
}
```

### Logical direction in RTL

The same from="start", but inside a dir="rtl" region the element slides in from the right.

```tsx
function SlideRtlDemo() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="flex flex-col items-center gap-3">
      <Button onClick={() => setVisible((v) => !v)}>{visible ? "Hide" : "Show"}</Button>
      <div dir="rtl" className="flex gap-3">
        <Slide visible={visible} from="start">
          <div className="flex h-16 w-32 items-center justify-center rounded-xlarge bg-background-1 text-caption1 shadow-8">
            start → from the right
          </div>
        </Slide>
        <Slide visible={visible} from="end">
          <div className="flex h-16 w-32 items-center justify-center rounded-xlarge bg-background-1 text-caption1 shadow-8">
            end → from the left
          </div>
        </Slide>
      </div>
    </div>
  );
}
```

### Sliding notice

from="bottom" + unmountOnExit for a temporary notice.

```tsx
function SlideNoticeDemo() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="flex h-40 w-80 flex-col items-center justify-between">
      <Button appearance="primary" onClick={() => setVisible(true)}>
        Save changes
      </Button>
      <Slide visible={visible} from="bottom" unmountOnExit>
        <div className="flex w-full items-center gap-2 rounded-medium bg-background-1 p-3 text-body1 shadow-16">
          <CheckmarkCircle20Regular className="shrink-0 text-success-foreground-1" />
          <span className="flex-1">Changes saved.</span>
          <Button
            appearance="transparent"
            size="small"
            icon={<Dismiss16Regular />}
            aria-label="Close"
            onClick={() => setVisible(false)}
          />
        </div>
      </Slide>
    </div>
  );
}
```
