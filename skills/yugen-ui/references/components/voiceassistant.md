# VoiceAssistant

VoiceAssistant puts a voice conversation on one screen: who is talking, what the assistant is doing, the wave, the transcript and the controls.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/voiceassistant

Built from CallSurface, CallStatus, CallControls, VoiceWave and Transcript, so only those parts load. Everything is controlled from outside: state (idle, connecting, listening, thinking, speaking, ended, error), turns, levels or source for the wave, muted, and the onStart, onEnd, onRetry and onMutedChange callbacks. The component never opens the microphone or calls Web Speech, Web Audio or any service: your app wires its voice provider into these props. The state is always said in words in a status region (Listening, Thinking…, Speaking), so nobody has to read a color or the wave. The transcript reads each turn once when it completes (announce), never the history again. idle and ended show a Start talking button; error shows the reason and a Try again button.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { VoiceAssistant, type VoiceAssistantState, type TranscriptTurn } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { VoiceAssistant, type VoiceAssistantState, type TranscriptTurn } from "@/components/ui";
```

## Do

- Update state from your voice provider's real events (speech started, processing, playing).
- Pass source so the wave follows the microphone or the assistant's voice without a re-render per frame.
- Say why in error (microphone blocked, network lost) so people know how to fix it.

## Don't

- Don't rely on the wave alone to show whether the assistant is listening or speaking.
- Don't start listening before people press Start talking.
- Don't read the whole transcript again after each sentence; announce already reads each turn when it completes.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name / avatar / description` | `string / ReactNode / ReactNode` | — | The assistant's identity; name also names the region. |
| `state` | `"idle" \| "connecting" \| "listening" \| "thinking" \| "speaking" \| "ended" \| "error"` | — | The state, read in words (messages.voiceAssistant). |
| `turns` | `TranscriptTurn[]` | — | The turns; empty hides the transcript. |
| `levels / source` | `ArrayLike<number> / () => ArrayLike<number> \| null` | — | Data for VoiceWave. |
| `duration` | `number (giây)` | — | Session length while talking. |
| `muted / onMutedChange` | `boolean` | — | The mute button. |
| `onStart / onEnd / onRetry` | `() => void` | — | Start, end, retry. |
| `error` | `ReactNode` | — | Reason for the error (state="error"). |
| `announce` | `boolean` | `true` | Reads each turn once when it completes. |
| `layout / transcriptClassName / actions` | `"stacked" \| "inline" / string / ReactNode` | `"stacked"` | Layout, class of the transcript box, extra buttons in the control bar. |
| `CallSurface.statusLabel` | `ReactNode` | — | New: replaces CallSurface's state text (VoiceAssistant uses it for Thinking…, Speaking). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### VoiceAssistant

```tsx
const QUESTION = "Do I have anything after lunch tomorrow?";
const ANSWER = "Yes, a design review at 2 pm and a call with Aiko at 4.";

// A scripted session: no microphone, no network. Your app would set these from its voice provider.
function useMockSession() {
  const [state, setState] = useState<VoiceAssistantState>("idle");
  const [turns, setTurns] = useState<TranscriptTurn[]>([]);
  const [muted, setMuted] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (run === 0) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, step: () => void) => timers.push(setTimeout(step, ms));
    const typed = (id: string, speaker: string, role: "user" | "assistant", text: string, from: number) => {
      const words = text.split(" ");
      words.forEach((_, i) =>
        at(from + i * 120, () =>
          setTurns((list) => [
            ...list.filter((t) => t.id !== id),
            { id, speaker, role, text: words.slice(0, i + 1).join(" "), status: i === words.length - 1 ? "complete" : "streaming" },
          ]),
        ),
      );
      return from + words.length * 120;
    };
    setTurns([]);
    setState("connecting");
    at(600, () => setState("listening"));
    const asked = typed("q", "You", "user", QUESTION, 900);
    at(asked + 200, () => setState("thinking"));
    at(asked + 1200, () => setState("speaking"));
    const answered = typed("a", "Assistant", "assistant", ANSWER, asked + 1300);
    at(answered + 300, () => setState("listening"));
    return () => timers.forEach(clearTimeout);
  }, [run]);

  return {
    state,
    turns,
    muted,
    onMutedChange: setMuted,
    onStart: () => setRun((r) => r + 1),
    onRetry: () => setRun((r) => r + 1),
    onEnd: () => setState("ended"),
  };
}

function VoiceAssistantDemo() {
  const session = useMockSession();
  return <VoiceAssistant name="Assistant" description="Calendar and email" className="max-w-md" {...session} />;
}
```

### Compact panel

layout="inline" for a panel beside the content; the transcript scrolls in a shorter box.

```tsx
<VoiceAssistant
  layout="inline"
  name="Assistant"
  state="speaking"
  duration={42}
  levels={[0.3, 0.6, 0.9, 0.7, 0.4, 0.8, 0.5]}
  turns={[
    { id: "1", speaker: "You", role: "user", text: "Read my last email." },
    { id: "2", speaker: "Assistant", role: "assistant", text: "From Aiko: the review moved to Friday", status: "streaming" },
  ]}
  className="max-w-lg"
/>
```

### Bottom sheet on phones

Put VoiceAssistant in a Sheet with mode="bottom": people drag it up to read the transcript.

```tsx
<Sheet mode="bottom" snapPoints={[0.6, 0.95]}>
  <SheetTrigger asChild>
    <Button appearance="primary">Talk to the assistant</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Voice assistant</SheetTitle>
    </SheetHeader>
    <SheetBody>
      <VoiceAssistant name="Assistant" state="listening" className="border-0 p-0" />
    </SheetBody>
  </SheetContent>
</Sheet>
```

### Error and retry

error says why; Try again calls onRetry.

```tsx
<VoiceAssistant name="Assistant" state="error" error="The microphone is blocked. Allow it in the browser settings, then try again." className="max-w-md" />
```
