# Fade

Fade fades an element in and out. It is the gentlest presence motion.

- Category: Motion
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/fade

All presence components (Fade, Scale, Slide, Collapse, Blur, Rotate) share the usePresence state machine (exited → entering → entered → exiting) and use CSS transitions. Durations come from the --duration* tokens; entering uses --curveDecelerateMid and exiting uses --curveAccelerateMid. Motion is skipped when people turn on prefers-reduced-motion. The child receives its classes through Slot, so it must be a single element.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Fade } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Fade } from "@/components/ui";
```

## Do

- Use Fade for content that appears in place (small notices, placeholders, images that finish loading).
- Keep durations short (faster–normal) for small elements.

## Don't

- Don't wrap several direct children. Fade takes exactly one element.
- Don't use Fade to signal an important state without text or an icon.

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
| `usePresence(visible, durationMs, options)` | `hook` | — | The shared state machine. Returns { status, mounted, active } so you can build your own motion. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Fade

```tsx
function FadeDemo() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="flex flex-col items-center gap-3">
      <Button onClick={() => setVisible((v) => !v)}>{visible ? "Hide" : "Show"}</Button>
      <Fade visible={visible}>
        <div className="size-24 rounded-xlarge bg-brand-background shadow-8" />
      </Fade>
    </div>
  );
}
```

### Duration

duration: faster (100ms), fast, normal (default, 200ms), gentle, slow (300ms).

```tsx
function FadeDurationDemo() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="flex flex-col items-center gap-3">
      <Button onClick={() => setVisible((v) => !v)}>{visible ? "Hide" : "Show"}</Button>
      <div className="flex gap-3">
        <Fade visible={visible} duration="faster">
          <div className="flex size-20 items-center justify-center rounded-xlarge bg-background-1 text-caption1 shadow-8">faster</div>
        </Fade>
        <Fade visible={visible} duration="normal">
          <div className="flex size-20 items-center justify-center rounded-xlarge bg-background-1 text-caption1 shadow-8">normal</div>
        </Fade>
        <Fade visible={visible} duration="slow">
          <div className="flex size-20 items-center justify-center rounded-xlarge bg-background-1 text-caption1 shadow-8">slow</div>
        </Fade>
      </div>
    </div>
  );
}
```

### unmountOnExit & onMotionFinish

Removes the element from the DOM after the exit finishes; the callback reports which phase just ended.

```tsx
function FadeUnmountDemo() {
  const [visible, setVisible] = useState(false);
  const [log, setLog] = useState("Not run yet");
  return (
    <div className="flex flex-col items-center gap-3">
      <Button onClick={() => setVisible((v) => !v)}>{visible ? "Hide" : "Show"}</Button>
      <Fade
        visible={visible}
        unmountOnExit
        onMotionFinish={(direction) => setLog(direction === "enter" ? "Enter finished" : "Exit finished, element removed from the DOM")}
      >
        <div className="rounded-medium bg-background-1 px-4 py-3 text-body1 shadow-16">Draft saved</div>
      </Fade>
      <span className="text-caption1 text-foreground-3">{log}</span>
    </div>
  );
}
```
