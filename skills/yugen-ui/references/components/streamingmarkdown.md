# StreamingMarkdown

StreamingMarkdown renders an AI's Markdown answer as tokens arrive, without flashes of raw syntax, HTML injection or a full re-render on every word.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/streamingmarkdown

A built-in parser (parseMarkdown, also exported for testing) builds React elements directly: paragraphs, headings (shifted by headingOffset, never an h1), bold, italic, strikethrough and inline code, links (http, https and mailto only; http and https links open in a new tab with rel noreferrer noopener), nested lists and task lists, blockquotes, GFM tables with alignment, horizontal rules, and code blocks rendered with CodeBlock. While streaming, an unclosed fence shows as a code block in progress, and an unfinished **, link or [1] doesn't show raw syntax. A caret is shown (static with reduced motion) and aria-busy is set. Blocks that have settled keep the same object, so React.memo skips re-rendering them.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { StreamingMarkdown, parseMarkdown } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { StreamingMarkdown, parseMarkdown } from "@/components/ui";
```

## Do

- Pass the whole growing string and keep streaming on until the last token arrives. The component handles unfinished syntax.
- Set headingOffset to match the heading level of the surrounding page (default 2: # → h3).
- Inside a streaming MessageBubble, set caret={false} so there aren't two carets.

## Don't

- Don't build HTML strings yourself or use dangerouslySetInnerHTML for model answers.
- Don't turn on announceWhenDone inside a MessageScroller. The answer would be read twice.
- Don't expect full CommonMark: raw HTML, images, reference links and indented code aren't supported.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `string` | — | Markdown content. |
| `streaming` | `boolean` | `false` | Tolerates unfinished syntax, shows the caret, sets aria-busy. |
| `headingOffset` | `number` | `2` | Added to the heading level; never produces an h1. |
| `citations` | `CitationSource[]` | — | Sources for [1] / [^1], rendered as Citation chips. The chip's preview card loads on demand, right after the first chip appears. |
| `breaks` | `boolean` | `true` | Turns single line breaks into <br>. |
| `caret` | `boolean` | `true` | Caret while streaming. |
| `size` | `"small" \| "medium"` | `"medium"` | caption1 or body1. |
| `announceWhenDone` | `boolean` | `false` | Reads the plain text through a live region when the stream ends. |
| `parseMarkdown(text, { streaming })` | `MdRoot` | — | The parser on its own; sanitizeHref and markdownToPlainText are exported too. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### StreamingMarkdown

````tsx
const ANSWER = [
  "## Change the brand in Yugen UI",
  "",
  "Set **`data-brand`** on `<html>` or on *YugenProvider*:",
  "",
  "1. Pick a built-in brand: `sakura`, `web`, `teams`.",
  "2. Or create your own in **Theme Designer**:",
  "   - pick a primary color",
  "   - copy the CSS block into `tokens.css`",
  "",
  "```tsx",
  '<YugenProvider applyToDocument brand="web">',
  "  <App />",
  "</YugenProvider>",
  "```",
  "",
  "| Brand | Primary color | Contrast |",
  "| :-- | :-- | --: |",
  "| Sakura | #C2347A | 5.16:1 |",
  "| Web | #0F6CBD | 5.33:1 |",
  "",
  "> Tip: add `?brand=web` to a docs URL to share that exact look.",
].join("\n");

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

function StreamingAnswerDemo() {
  const { text, streaming, replay } = useStreamedText(ANSWER);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <StreamingMarkdown streaming={streaming}>{text}</StreamingMarkdown>
      <Button className="self-start" disabled={streaming} onClick={replay}>
        Replay
      </Button>
    </div>
  );
}
````

### Task list & unsafe links

A `- [x]` item gets an icon plus the hidden text “Done:”. A javascript: link is removed and only its label remains.

Shared setup used by the example:

```tsx
const TASKS_MD = "### To do\n\n- [x] Add color tokens\n- [x] Check contrast\n- [ ] Write the docs\n\n---\n\nUnsafe links like [click here](javascript:alert(1)) render as plain text.";
```

```tsx
<StreamingMarkdown className="w-full max-w-xl">{TASKS_MD}</StreamingMarkdown>
```

### Small size

size="small" uses caption1, for notes, reasoning blocks and cards in a panel.

```tsx
<StreamingMarkdown size="small" className="w-full max-w-md">
  {"**Note:** the `colorBrandBackground` token follows `data-brand`.\n\n- Light: Brand80\n- Dark: Brand70"}
</StreamingMarkdown>
```
