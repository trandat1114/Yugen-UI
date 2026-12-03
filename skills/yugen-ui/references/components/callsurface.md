# CallSurface

CallSurface, CallStatus and CallControls lay out a voice or video call: who is on the line, the state in words, and the controls.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/callsurface

The components only receive state and callbacks: the connection and the microphone and camera permissions belong to the app. CallStatus says the state in words inside role="status" (a change is read out); the duration sits outside it, so it isn't read every second, and the colored dot is only a secondary cue. CallControls is a toolbar: one Tab stop, arrow keys / Home / End between the buttons, disabled buttons skipped. CallControlButton has built-in mute, speaker, camera, hold (toggles with aria-pressed, a constant name and an icon that follows the state), add and end; confirm makes End need a second press within 4 seconds. layout="inline" puts everything on one row for a panel or a bottom bar.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { CallSurface, CallStatus, CallControls, CallControlButton } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { CallSurface, CallStatus, CallControls, CallControlButton } from "@/components/ui";
```

## Do

- Change state on real connection events (answered, on hold, network lost).
- Use confirm on End when ending by mistake loses something (a recording, a meeting room).
- Put Transcript or VoiceWave in children so everything sits in one named region.

## Don't

- Don't show the state with the dot's color only.
- Don't change a toggle's label with its state; aria-pressed already says it.
- Don't put the duration clock in a live region.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `CallSurface.name / avatar / description` | `string / ReactNode / ReactNode` | — | The other party; name also names the region (messages.call.surface). |
| `CallSurface.state / duration` | `CallState / number (giây)` | — | State and duration, shown with CallStatus. |
| `CallSurface.controls / children` | `ReactNode` | — | The control bar and the middle content. |
| `CallSurface.layout` | `"stacked" \| "inline"` | `"stacked"` | A call screen or one compact row. |
| `CallStatus.state` | `"connecting" \| "ringing" \| "connected" \| "muted" \| "on-hold" \| "ended" \| "failed"` | — | The state, read in words (messages.call.states). |
| `CallStatus.duration / label` | `number / ReactNode` | — | Duration (once connected) and replacement text. |
| `CallControlButton.kind` | `"mute" \| "speaker" \| "camera" \| "hold" \| "add" \| "end"` | — | Built-in button: icon and label (messages.call.controls). |
| `CallControlButton.pressed / onPressedChange` | `boolean` | — | State of a toggle (aria-pressed). |
| `CallControlButton.confirm` | `boolean` | `false` | kind="end": needs two presses within 4 seconds. |
| `CallControlButton.label / icon` | `ReactNode` | — | Replace the label and the icon (custom button). |
| `formatCallDuration(seconds)` | `string` | — | Seconds → m:ss or h:mm:ss. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### CallSurface

```tsx
function CallDemo() {
  const [state, setState] = useState<CallState>("connected");
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(true);
  const [held, setHeld] = useState(false);
  const live = state === "connected" || state === "muted" || state === "on-hold";
  return (
    <CallSurface
      name="Aiko Tanaka"
      description="Product design"
      avatar={<Avatar name="Aiko Tanaka" size={64} color="colorful" />}
      state={state}
      duration={live ? 151 : undefined}
      className="w-full max-w-sm"
      controls={
        state === "ended" ? (
          <Button onClick={() => setState("connected")}>Call again</Button>
        ) : (
          <CallControls>
            <CallControlButton
              kind="mute"
              pressed={muted}
              onPressedChange={(next) => {
                setMuted(next);
                setState(next ? "muted" : "connected");
              }}
            />
            <CallControlButton kind="speaker" pressed={speaker} onPressedChange={setSpeaker} />
            <CallControlButton
              kind="hold"
              pressed={held}
              onPressedChange={(next) => {
                setHeld(next);
                setState(next ? "on-hold" : muted ? "muted" : "connected");
              }}
            />
            <CallControlButton kind="end" confirm onClick={() => setState("ended")} />
          </CallControls>
        )
      }
    />
  );
}
```

### Connecting and failure

The state always has words; label replaces the default text when the reason matters.

```tsx
<div className="flex flex-col gap-3">
  <CallStatus state="connecting" />
  <CallStatus state="ringing" />
  <CallStatus state="failed" label="No answer" />
</div>
```

### One compact row

layout="inline" for a narrow panel; the middle content (Transcript, VoiceWave) moves to its own row.

```tsx
<CallSurface
  layout="inline"
  name="Aiko Tanaka"
  description="+1 415 555 0134"
  state="muted"
  duration={42}
  className="w-full max-w-lg"
  controls={
    <CallControls>
      <CallControlButton kind="mute" pressed />
      <CallControlButton kind="end" />
    </CallControls>
  }
/>
```
