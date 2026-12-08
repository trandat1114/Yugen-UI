# Transcript

Transcript shows the turns of a voice conversation: who spoke, when, and the reply that is still arriving.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/transcript

Each turn has an id, speaker, text, role (user / assistant), timestamp and status (complete, streaming, error). The current turn (by default the streaming one, or activeId) gets an accent border, a “Speaking” label and aria-current, not only a color. The list is not a live region: with announce, each turn is read once when it completes and the history is never read again. Turns are memoized, so when a token arrives only that turn re-renders (renderText is called for that turn only). Give it a height and overflow-y-auto for a scroll box: autoScroll keeps it at the end while the reader is at the end, and stops when they scroll up to read.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Transcript, type TranscriptTurn } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Transcript, type TranscriptTurn } from "@/components/ui";
```

## Do

- Turn on announce when people aren't looking at the screen (calls, voice assistants).
- Keep each turn's id stable and create a new object only for the turn that changed.
- Give the scroll box a fixed height so autoScroll works.

## Don't

- Don't wrap Transcript in an aria-live region: the whole history would be read again.
- Don't use color as the only sign of who is speaking.
- Don't recreate every turn on each token; the old turns would re-render.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `turns` | `TranscriptTurn[]` | — | The turns: id, speaker, text, role, timestamp / time, status, error, avatar. |
| `activeId` | `string \| null` | — | The current turn; defaults to the last streaming turn, null for none. |
| `autoScroll` | `boolean` | `true` | Keeps the view at the end as text arrives, while the reader is at the end. |
| `announce` | `boolean` | `false` | Reads each turn once when it completes (useAnnounce). |
| `loading` | `boolean` | `false` | Loading: aria-busy, and “Loading transcript…” while there are no turns. |
| `empty` | `ReactNode` | — | Content when there are no turns (defaults to messages.transcript.empty). |
| `renderText` | `(turn) => ReactNode` | — | Replaces how text is shown; called only for the turn that changed. |
| `locale` | `string` | — | Time format of timestamp; defaults to the YugenProvider locale. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Transcript

```tsx
const SCRIPT: TranscriptTurn[] = [
  { id: "1", speaker: "Maya", role: "user", text: "Can you move my 3 pm meeting to tomorrow?", timestamp: Date.UTC(2026, 10, 23, 2, 4) },
  { id: "2", speaker: "Assistant", role: "assistant", text: "Sure. Tomorrow at 3 pm is free for everyone. Should I send the update?", timestamp: Date.UTC(2026, 10, 23, 2, 4) },
  { id: "3", speaker: "Maya", role: "user", text: "Yes, and add a note that the agenda is the same.", timestamp: Date.UTC(2026, 10, 23, 2, 5) },
];
const REPLY = "Done. The meeting is now tomorrow at 3 pm, and the invite says the agenda is unchanged.";

function TranscriptDemo() {
  const [turns, setTurns] = useState<TranscriptTurn[]>(SCRIPT);
  const [run, setRun] = useState(0);
  useEffect(() => {
    let length = 0;
    setTurns(SCRIPT);
    const timer = setInterval(() => {
      length = Math.min(REPLY.length, length + 4);
      const done = length === REPLY.length;
      setTurns([
        ...SCRIPT,
        { id: "4", speaker: "Assistant", role: "assistant", text: REPLY.slice(0, length), status: done ? "complete" : "streaming", timestamp: Date.UTC(2026, 10, 23, 2, 5) },
      ]);
      if (done) clearInterval(timer);
    }, 60);
    return () => clearInterval(timer);
  }, [run]);
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <Transcript turns={turns} announce locale="en-US" className="max-h-72 overflow-y-auto rounded-large border border-stroke-2 p-2" />
      <Button size="small" className="self-start" onClick={() => setRun((r) => r + 1)}>
        Replay
      </Button>
    </div>
  );
}
```

### Recognition errors and the empty state

status="error" shows the reason as text with an icon; with no turns, empty is shown.

```tsx
<div className="flex w-full max-w-xl flex-col gap-4">
  <Transcript
    turns={[
      { id: "1", speaker: "Maya", role: "user", text: "Call the…", status: "error", error: "The microphone stopped. Try again." },
    ]}
  />
  <Transcript turns={[]} empty="Press the microphone and start talking." />
</div>
```
