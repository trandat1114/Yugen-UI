# VoiceWave

VoiceWave shows the audio level of a voice assistant or a call as vertical bars: flat while idle or muted, moving while listening or speaking.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/voicewave

VoiceWave never opens the microphone or creates an AudioContext: the app passes levels (an array of 0–1, re-renders when it changes) or source, a function called once per animation frame while listening or speaking. With source the bars are updated through their transform, with no re-render and no timer or listener per bar. The bar count is fixed, so the width doesn't change with the data. Without data each state has a static shape; with reduced motion the frame loop doesn't run. The whole wave is role="img" named after its state (messages.voiceWave), and the bars are hidden from screen readers.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { VoiceWave } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { VoiceWave } from "@/components/ui";
```

## Do

- Use source for a microphone stream, so nothing re-renders each frame.
- Show the state as text nearby (Listening, Microphone muted) when it is the main signal on the screen.
- Keep the bar count fixed within one interface.

## Don't

- Don't create an AudioContext or ask for the microphone only to draw the wave.
- Don't use the wave's color as the only sign of a microphone error.
- Don't put new levels into state every frame; use source.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state` | `"idle" \| "listening" \| "speaking" \| "muted" \| "error"` | `"idle"` | The state; sets the static shape, the color and the accessible name. |
| `levels` | `ArrayLike<number>` | — | Audio levels from 0 to 1, resampled to the bar count. |
| `source` | `() => ArrayLike<number> \| null` | — | Called every animation frame while listening or speaking; updates the bars without a re-render. |
| `bars` | `number` | `24` | Number of bars (3–64). |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Height of 20, 32 or 56 px. |
| `tone` | `"brand" \| "neutral"` | `"brand"` | Color while listening or speaking. |
| `align` | `"center" \| "bottom"` | `"center"` | Bars centered on the middle line, or growing from the bottom. |
| `label` | `string` | — | Accessible name; defaults to the state's name (messages.voiceWave). |
| `resampleLevels(levels, count)` | `number[]` | — | The resampling used inside, also exported. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### VoiceWave

```tsx
function useFakeLevels(running: boolean) {
  // Stands in for an AnalyserNode: smooth noise around a slow pulse.
  const levels = useRef(new Float32Array(32));
  const source = useCallback(() => {
    const t = performance.now() / 1000;
    const data = levels.current;
    for (let i = 0; i < data.length; i++) {
      const target = 0.35 + 0.3 * Math.sin(t * 3 + i * 0.5) * Math.sin(t * 1.3 + i * 0.17);
      data[i] += (Math.max(0, target + (Math.random() - 0.5) * 0.3) - data[i]) * 0.3;
    }
    return running ? data : null;
  }, [running]);
  return source;
}

function VoiceDemo() {
  const [state, setState] = useState<VoiceWaveState>("listening");
  const source = useFakeLevels(state === "listening" || state === "speaking");
  return (
    <div className="flex flex-col items-center gap-4">
      <VoiceWave state={state} source={source} bars={32} size="large" />
      <div className="flex flex-wrap justify-center gap-2">
        {(["idle", "listening", "speaking", "muted", "error"] as const).map((s) => (
          <Button key={s} size="small" appearance={s === state ? "primary" : "secondary"} onClick={() => setState(s)}>
            {s}
          </Button>
        ))}
      </div>
    </div>
  );
}
```

### Static levels

levels is resampled to the bar count; align="bottom" grows the bars from the bottom.

```tsx
<div className="flex items-center gap-6">
  <VoiceWave state="speaking" levels={[0.2, 0.5, 0.9, 0.6, 0.3, 0.7, 0.4, 0.8]} bars={16} />
  <VoiceWave state="speaking" levels={[0.2, 0.5, 0.9, 0.6, 0.3, 0.7, 0.4, 0.8]} bars={16} align="bottom" tone="neutral" />
</div>
```

### States and sizes

idle, muted and error lie flat; muted and error have their own color.

```tsx
<div className="flex flex-wrap items-center gap-6">
  <VoiceWave state="idle" size="small" />
  <VoiceWave state="listening" />
  <VoiceWave state="muted" />
  <VoiceWave state="error" size="large" />
</div>
```

### Web Audio

Read your AnalyserNode in source; the microphone permission and the AudioContext belong to the app.

```tsx
// Your app owns the microphone and the AnalyserNode; VoiceWave only reads numbers.
async function microphoneLevels(): Promise<VoiceWaveSource> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const context = new AudioContext();
  const analyser = context.createAnalyser();
  analyser.fftSize = 64;
  context.createMediaStreamSource(stream).connect(analyser);
  const bytes = new Uint8Array(analyser.frequencyBinCount);
  const levels = new Float32Array(bytes.length);
  return () => {
    analyser.getByteFrequencyData(bytes);
    for (let i = 0; i < bytes.length; i++) levels[i] = bytes[i] / 255;
    return levels;
  };
}

function VoiceInput() {
  const [source, setSource] = useState<VoiceWaveSource>();
  const start = async () => {
    const read = await microphoneLevels();
    setSource(() => read);
  };
  return (
    <div className="flex items-center gap-3">
      <Button onClick={start}>Use microphone</Button>
      <VoiceWave state={source ? "listening" : "idle"} source={source} />
    </div>
  );
}
```
