# PromptInput

PromptInput is a complete prompt composer for AI assistants: auto-grows, attaches via button / drag and drop / pasted images, validates files inline, and Send turns into Stop while the model responds.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/promptinput

Files show as chips with a type icon (or a thumbnail for images, created with URL.createObjectURL and revoked on removal or unmount) and the file size. accept, maxFiles and maxSize are checked before a file is added, and errors show inline (role=alert). Enter sends, Shift+Enter adds a new line, and nothing is sent while an input method is still composing (Telex, IME). onSubmit receives { text, files }; return false to keep the content. For text-only chat, ChatComposer is the simpler choice.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { PromptInput, validateFiles, formatFileSize } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { PromptInput, validateFiles, formatFileSize } from "@/components/ui";
```

## Do

- Set accept / maxSize to the server's limits so errors show early.
- Put the model and tool pickers in toolbar, close to the Send button.
- Allow stopping (onStop) when answers are long.

## Don't

- Don't clear the content when sending fails. Return false from onSubmit.
- Don't send when Enter is only confirming text in an input method.
- Don't hide why a file was rejected.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSubmit` | `({ text, files }) => void \| boolean` | — | Sends; returning false keeps the content. |
| `value / defaultValue / onValueChange` | `string` | — | Text (controlled / uncontrolled). |
| `files / defaultFiles / onFilesChange` | `File[]` | — | Attached files. |
| `accept / maxFiles / maxSize` | `string / number / number (byte)` | — | File checks; onFilesRejected receives the reasons. |
| `streaming / onStop` | `boolean / () => void` | — | Blocks sending; Stop button. |
| `toolbar` | `ReactNode` | — | Slot after the attach button. |
| `allowAttachments` | `boolean` | `true` | Attach button, drag and drop, pasting files. |
| `maxRows / showHint / disabled` | `number / boolean / boolean` | `8 / false / false` | Maximum rows before scrolling, key hint, disabled. |
| `placeholder / label / sendLabel / stopLabel` | `string` | — | Visible text and accessible labels. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### PromptInput

```tsx
function PromptInputDemo() {
  const [model, setModel] = useState("sakura-1");
  const [streaming, setStreaming] = useState(false);
  const [sent, setSent] = useState<string[]>([]);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <PromptInput
        accept="image/*,.pdf,.txt,.md"
        maxFiles={4}
        maxSize={5 * 1024 * 1024}
        streaming={streaming}
        onStop={() => {
          window.clearTimeout(timer.current);
          setStreaming(false);
        }}
        onSubmit={({ text, files }) => {
          setSent((list) => [`${text || "(files only)"} · ${files.length} attached · ${model}`, ...list].slice(0, 3));
          setStreaming(true);
          timer.current = window.setTimeout(() => setStreaming(false), 2500);
        }}
        toolbar={
          <Dropdown size="small" appearance="filled-lighter" aria-label="Choose a model" value={model} onValueChange={setModel} className="min-w-32">
            <DropdownOption value="sakura-1">Sakura-1</DropdownOption>
            <DropdownOption value="sakura-1-mini">Sakura-1 mini</DropdownOption>
          </Dropdown>
        }
      />
      {sent.map((line, i) => (
        <p key={i} className="text-caption1 text-foreground-3">
          Sent: {line}
        </p>
      ))}
    </div>
  );
}
```

### Text only, with key hint

```tsx
<PromptInput className="w-full max-w-xl" allowAttachments={false} showHint onSubmit={() => {}} />
```

### Disabled

```tsx
<PromptInput className="w-full max-w-xl" disabled placeholder="You have used all of today's prompts" onSubmit={() => {}} />
```
