# Blur & Rotate

Blur goes from blurry to sharp and Rotate turns an element from -90° into place: two emphatic presence motions.

- Category: Motion
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/blurrotate

Same API as Fade (visible, appear, unmountOnExit, duration…). Blur uses the blur-md filter; Rotate uses the rotate property and turns the other way in RTL. Use them to swap an icon in place (play/pause) or to bring in an illustration once it has loaded.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Blur, Rotate } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Blur, Rotate } from "@/components/ui";
```

## Do

- Use them sparingly: one motion accent per view.
- Keep the duration at fast when swapping an icon inside a button.

## Don't

- Don't blur text people need to read right away.
- Don't rotate large elements or elements with a lot of text.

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
| `animateOpacity` | `boolean` | `true` | Fades as well (both Blur and Rotate). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Blur & Rotate

```tsx
function BlurRotateDemo() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="flex flex-col items-center gap-3">
      <Button onClick={() => setVisible((v) => !v)}>{visible ? "Hide" : "Show"}</Button>
      <div className="flex gap-4">
        <Blur visible={visible}>
          <div className="flex size-24 items-center justify-center rounded-xlarge bg-background-1 text-subtitle2 font-semibold shadow-8">
            Blur
          </div>
        </Blur>
        <Rotate visible={visible}>
          <div className="flex size-24 items-center justify-center rounded-xlarge bg-background-1 text-subtitle2 font-semibold shadow-8">
            Rotate
          </div>
        </Rotate>
      </div>
    </div>
  );
}
```

### Swapping icons with Rotate

Two Rotates stacked in one grid cell: the old icon rotates out while the new one rotates in.

```tsx
function RotateIconDemo() {
  const [playing, setPlaying] = useState(false);
  return (
    <Button
      appearance="primary"
      iconOnly
      aria-label={playing ? "Pause" : "Play"}
      onClick={() => setPlaying((p) => !p)}
      icon={
        <span className="grid *:col-start-1 *:row-start-1">
          <Rotate visible={!playing} duration="fast">
            <Play20Regular />
          </Rotate>
          <Rotate visible={playing} duration="fast">
            <Pause20Regular />
          </Rotate>
        </span>
      }
    />
  );
}
```

### Blur on appear

appear + duration="slow" so large text comes into focus gradually.

```tsx
function BlurAppearDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-center gap-3">
      <Button icon={<ArrowClockwise20Regular />} onClick={() => setRun((r) => r + 1)}>
        Replay
      </Button>
      <Blur key={run} visible appear duration="slow">
        <p className="max-w-xs text-center text-subtitle1 font-semibold">幽玄 — a deep, quiet beauty that is hard to put into words.</p>
      </Blur>
    </div>
  );
}
```
