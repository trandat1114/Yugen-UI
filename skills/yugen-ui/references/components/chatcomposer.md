# ChatComposer

ChatComposer is an auto-growing message box: Enter sends, Shift+Enter adds a new line, and Send is enabled only when there's content.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/chatcomposer

Includes an actions slot for attachments, emoji or a model picker, a character counter, a key hint, and a busy state with a Stop button for AI responses. Nothing is sent while a Vietnamese input method (Telex, VNI) or another IME is still composing. ref points to the textarea.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { ChatComposer } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { ChatComposer } from "@/components/ui";
```

## Do

- Return focus to the composer after sending (the component does this) so people can keep typing.
- Use busy + onStop while waiting for the AI so people can stop a long answer.

## Don't

- Don't require Ctrl+Enter to send in regular chat. People expect Enter.
- Don't drop a message that failed to send: ChatComposer clears after onSend, so keep the message in the list with an error status and a Retry button.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSend` | `(text: string) => void` | — | Receives the trimmed text; the composer clears itself. |
| `value / defaultValue / onValueChange` | `string` | — | Controlled or uncontrolled. |
| `placeholder / label` | `string` | `"Type a message…" / "Message"` | Placeholder and the textarea's accessible name. |
| `maxLength / showCount` | `number / boolean` | — | Character limit and counter (changes color near the limit). |
| `maxRows` | `number` | `6` | Maximum rows before scrolling. |
| `actions` | `ReactNode` | — | Buttons at the start of the toolbar. |
| `busy / onStop` | `boolean / () => void` | — | Blocks sending while waiting; Stop button. |
| `showHint / sendLabel / disabled` | `boolean / string / boolean` | `false / "Send" / false` | Key hint, Send button label, disabled. |
| `textareaProps` | `TextareaHTMLAttributes` | — | Extra attributes for the textarea. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### ChatComposer

```tsx
function ComposerDemo() {
  const [sent, setSent] = useState<string[]>([]);

  return (
    <div className="flex w-full max-w-lg flex-col gap-2">
      <ChatComposer
        maxLength={500}
        showCount
        onSend={(text) => setSent((list) => [text, ...list].slice(0, 3))}
        actions={
          <>
            <Button appearance="subtle" icon={<Attach20Regular />} aria-label="Attach file" />
            <Button appearance="subtle" icon={<Emoji20Regular />} aria-label="Insert emoji" />
          </>
        }
      />
      {sent.map((text, i) => (
        <p key={i} className="text-caption1 whitespace-pre-wrap text-foreground-3">
          Sent: {text}
        </p>
      ))}
    </div>
  );
}
```

### Responding & Stop button

busy blocks sending; with onStop, the Send button becomes a Stop button.

```tsx
function StopDemo() {
  const [busy, setBusy] = useState(false);

  return (
    <ChatComposer
      className="w-full"
      busy={busy}
      onStop={() => setBusy(false)}
      onSend={() => setBusy(true)}
      placeholder={busy ? "Answering…" : "Ask the assistant…"}
      actions={
        <Button size="small" appearance="subtle" icon={<Sparkle16Regular />}>
          Sakura-1
        </Button>
      }
    />
  );
}
```

### Key hint

showHint shows “Enter to send · Shift+Enter for a new line”, hidden on narrow screens.

```tsx
<ChatComposer className="w-full" showHint onSend={() => {}} />
```

### Disabled

Explain why in the placeholder or next to the composer.

```tsx
<ChatComposer className="w-full" disabled placeholder="You can only view this channel" onSend={() => {}} />
```
