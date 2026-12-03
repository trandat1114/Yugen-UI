# Scale

Scale grows an element from 90% to full size while fading in, for small floating surfaces.

- Category: Motion
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/scale

Animates the scale transform and opacity; turn off the fade with animateOpacity={false}. Use appear to run the motion as soon as it mounts.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Scale } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Scale } from "@/components/ui";
```

## Do

- Use it for small surfaces that pop up: custom popovers, quick-view cards, illustrations.
- Pair it with an exitDuration shorter than duration.

## Don't

- Don't scale large surfaces (pages, drawers). Use Slide.
- Don't keep scaling body text to draw attention.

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
| `animateOpacity` | `boolean` | `true` | Fades as well. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Scale

```tsx
function ScaleDemo() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="flex flex-col items-center gap-3">
      <Button onClick={() => setVisible((v) => !v)}>{visible ? "Hide" : "Show"}</Button>
      <Scale visible={visible}>
        <div className="flex w-56 flex-col gap-1 rounded-xlarge bg-background-1 p-4 shadow-16">
          <span className="text-subtitle2 font-semibold">Small dialog</span>
          <span className="text-body1 text-foreground-2">Scale grows from 90% while fading in.</span>
        </div>
      </Scale>
    </div>
  );
}
```

### Enter/exit duration & animateOpacity

Enter slower than exit (gentle / fast), or scale only without changing opacity.

```tsx
function ScaleOptionsDemo() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="flex flex-col items-center gap-3">
      <Button onClick={() => setVisible((v) => !v)}>{visible ? "Hide" : "Show"}</Button>
      <div className="flex gap-3">
        <Scale visible={visible} duration="gentle" exitDuration="fast">
          <div className="flex size-24 items-center justify-center rounded-circular bg-brand-background-2 text-caption1 font-semibold text-brand-foreground-2">
            gentle / fast
          </div>
        </Scale>
        <Scale visible={visible} animateOpacity={false}>
          <div className="flex size-24 items-center justify-center rounded-circular bg-brand-background-2 text-caption1 font-semibold text-brand-foreground-2">
            no opacity
          </div>
        </Scale>
      </div>
    </div>
  );
}
```

### appear

Runs the enter motion on the first mount (change key to run it again).

```tsx
function ScaleAppearDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-center gap-3">
      <Button icon={<ArrowClockwise20Regular />} onClick={() => setRun((r) => r + 1)}>
        Replay
      </Button>
      <Scale key={run} visible appear duration="gentle">
        <div className="flex size-24 items-center justify-center rounded-xlarge bg-background-1 text-subtitle1 font-semibold shadow-8">
          桜
        </div>
      </Scale>
    </div>
  );
}
```
