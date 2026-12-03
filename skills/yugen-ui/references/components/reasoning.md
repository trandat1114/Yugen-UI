# Reasoning

Reasoning tucks the model's thinking into a collapsible block: “Reasoning…” with a timer while it runs, “Reasoned for 12s” when done.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/reasoning

Built on Collapsible (aria-expanded; the height animation turns off with reduced motion). autoOpen opens the block when reasoning starts and collapses it when done, unless the user has toggled it. The time is measured in an effect (Date.now() is never read during render), so it is safe for SSR; you can also pass duration. String content is rendered with a small StreamingMarkdown and has aria-busy while running.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Reasoning } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Reasoning } from "@/components/ui";
```

## Do

- Place Reasoning right above the answer and collapse it once done.
- Show the reasoning time so people understand why they had to wait.
- Let people reopen it to check the reasoning.

## Don't

- Don't leave a long reasoning block open once the answer is there.
- Don't use Reasoning for tool-call steps. Use Trace.
- Don't read the reasoning content through a live region.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `streaming` | `boolean` | `false` | Reasoning in progress: changing label, timer, aria-busy. |
| `duration` | `number (ms)` | — | Duration; measured automatically when left out. |
| `open / defaultOpen / onOpenChange` | `boolean` | — | Controls the open state. |
| `autoOpen` | `boolean` | `true` | Opens when reasoning starts and collapses when it ends. |
| `label` | `ReactNode` | — | Replaces the default label. |
| `children` | `string \| ReactNode` | — | A string is rendered with StreamingMarkdown size small. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Reasoning

Shared setup used by the example:

```tsx
function useStreamedText(full: string, chunk = 6, every = 40) {
  const [length, setLength] = useState(0);
  const [run, setRun] = useState(0);

  useEffect(() => {
    setLength(0);
    const id = window.setInterval(() => {
      setLength((n) => {
        if (n >= full.length) {
          window.clearInterval(id);
          return n;
        }
        return Math.min(full.length, n + chunk);
      });
    }, every);
    return () => window.clearInterval(id);
  }, [full, chunk, every, run]);

  return { text: full.slice(0, length), streaming: length < full.length, replay: () => setRun((r) => r + 1) };
}
```

```tsx
const THOUGHT = [
  "The user asks about the **contrast** of Sakura on white.",
  "",
  "- Brand80 is `#C2347A` → compute its relative luminance.",
  "- Against white: about 5.16:1, above the WCAG AA minimum of 4.5:1.",
  "- Conclusion: fine for body text.",
].join("\n");

// useStreamedText: see the StreamingMarkdown example.
function ReasoningDemo() {
  const { text, streaming, replay } = useStreamedText(THOUGHT, 4, 50);

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <Reasoning streaming={streaming}>{text}</Reasoning>
      {!streaming && <StreamingMarkdown>{"Yes. Sakura reaches **5.16:1** on white, enough for body text (AA)."}</StreamingMarkdown>}
      <Button className="self-start" disabled={streaming} onClick={replay}>
        Ask again
      </Button>
    </div>
  );
}
```

### Finished, with duration

Collapsed by default; pass duration when the server has already measured it.

```tsx
<Reasoning duration={12400} className="w-full max-w-xl">
  {"Compared 3 ways to store tokens: CSS variables, JSON, TS. Picked **CSS variables** because switching themes needs no rebuild."}
</Reasoning>
```
