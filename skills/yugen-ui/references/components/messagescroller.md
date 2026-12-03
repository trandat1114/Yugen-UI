# MessageScroller

MessageScroller is a conversation scroll area that sticks to the bottom for new messages, shows “N new messages” while you read older ones, and keeps your place when history loads.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/messagescroller

Comes with MessageBubble (incoming / outgoing, avatar, time, delivery status, retry, reactions, automatic grouping of consecutive messages from the same sender, streamed content), MessageReaction, MessageDaySeparator and TypingIndicator. The End key jumps to the newest message. Incoming messages are announced through a polite live region; a streaming message is only announced once it is complete.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  MessageScroller, MessageBubble, MessageReaction, MessageDaySeparator, TypingIndicator, ChatComposer,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  MessageScroller, MessageBubble, MessageReaction, MessageDaySeparator, TypingIndicator, ChatComposer,
} from "@/components/ui";
```

## Do

- Give each item a stable key (the message id) so new and older messages are detected correctly.
- Always scroll to the bottom when people send a message themselves (the component does this for side="outgoing").
- Give a failed message a clear way to retry, right on that message.

## Don't

- Don't scroll down automatically while people are reading older messages. Let the new messages button do that.
- Don't put aria-live on the whole list while text streams. Screen readers would read every fragment.
- Don't render unsanitized HTML or Markdown in a bubble. MessageBubble shows plain text.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `MessageScroller.onLoadOlder` | `() => void \| Promise<void>` | — | Called when scrolling reaches the top; a Promise prevents repeated calls. |
| `MessageScroller.hasOlder / loadingOlder` | `boolean` | — | Whether older messages remain; shows a spinner at the top of the list. |
| `MessageScroller.label` | `string` | `"Conversation"` | Accessible name of the log region. |
| `MessageScroller.bottomThreshold` | `number` | `48` | Distance (px) from the bottom that still counts as being at the end. |
| `MessageScroller.announceIncoming` | `boolean` | `true` | Announces incoming messages through a polite live region. |
| `MessageBubble.side` | `"incoming" \| "outgoing"` | `"incoming"` | Someone else's message / your own. |
| `MessageBubble.author / avatar / avatarSrc` | `string / ReactNode / string` | — | Sender; the default avatar is an Avatar built from the name (incoming messages). |
| `MessageBubble.time / dateTime` | `string` | — | Displayed time and the ISO value for <time>. |
| `MessageBubble.status / onRetry / errorMessage` | `"sending" \| "sent" \| "delivered" \| "read" \| "error"` | — | Delivery status; error shows a Retry button. |
| `MessageBubble.groupPosition` | `"single" \| "first" \| "middle" \| "last"` | — | Overrides the position in the group (computed automatically by default). |
| `MessageBubble.reactions` | `ReactNode` | — | Reactions slot (MessageReaction). |
| `MessageBubble.streaming` | `boolean` | — | Streaming: blinking caret, aria-busy, not announced through the live region yet. |
| `MessageBubble.appearance` | `"bubble" \| "plain"` | `"bubble"` | plain: no background, full width, for long AI answers. |
| `MessageReaction` | `{ emoji, count?, selected?, label? }` | — | Reaction button (aria-pressed). |
| `TypingIndicator` | `{ author?, avatar?, label? }` | — | Three dots (static with reduced motion), role=status. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### MessageScroller

```tsx
interface ChatMessage {
  id: number;
  side: "incoming" | "outgoing";
  text: string;
  time: string;
  status?: MessageStatus;
  streaming?: boolean;
}

const BOT = "Sakura Bot";
const REPLY = "Yugen UI is built on design tokens, so switching between light and dark only takes a data-theme change. No component edits needed.";

function nowTime() {
  return new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

function MiniChatDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, side: "incoming", text: "Hi 👋 I'm Sakura Bot.", time: "9:00 AM" },
    { id: 2, side: "incoming", text: "Ask me anything about Yugen UI.", time: "9:00 AM" },
  ]);
  const [typing, setTyping] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  function reply() {
    const id = Date.now();
    const words = REPLY.split(" ");
    setTyping(true);
    later(() => {
      setTyping(false);
      setMessages((list) => [...list, { id, side: "incoming", text: "", time: nowTime(), streaming: true }]);
      words.forEach((_, i) =>
        later(() => {
          const text = words.slice(0, i + 1).join(" ");
          const streaming = i < words.length - 1;
          setMessages((list) => list.map((m) => (m.id === id ? { ...m, text, streaming } : m)));
        }, (i + 1) * 60),
      );
    }, 1200);
  }

  function send(text: string) {
    const id = Date.now();
    setMessages((list) => [...list, { id, side: "outgoing", text, time: nowTime(), status: "sending" }]);
    later(() => {
      setMessages((list) => list.map((m) => (m.id === id ? { ...m, status: "read" } : m)));
      reply();
    }, 500);
  }

  return (
    <div className="flex h-112 w-full max-w-md flex-col overflow-hidden rounded-xlarge border border-stroke-2 bg-background-2">
      <MessageScroller className="flex-1">
        <MessageDaySeparator>Today</MessageDaySeparator>
        {messages.map((m) => (
          <MessageBubble
            key={m.id}
            side={m.side}
            author={m.side === "incoming" ? BOT : "You"}
            time={m.time}
            status={m.status}
            streaming={m.streaming}
          >
            {m.text}
          </MessageBubble>
        ))}
        {typing && <TypingIndicator key="typing" author={BOT} />}
      </MessageScroller>
      <ChatComposer className="m-2" placeholder="Ask Sakura Bot…" onSend={send} />
    </div>
  );
}
```

### Delivery status & retry

sending → sent → delivered → read; error shows a message and a Retry button.

```tsx
function DeliveryDemo() {
  const [status, setStatus] = useState<MessageStatus>("error");

  function retry() {
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 800);
  }

  return (
    <MessageScroller className="h-80 w-full rounded-xlarge border border-stroke-2">
      <MessageBubble side="outgoing" author="You" time="10:01 AM" status="read">
        I've sent the design file.
      </MessageBubble>
      <MessageBubble side="outgoing" author="You" time="10:02 AM" status="delivered">
        Could you check the Sakura colors?
      </MessageBubble>
      <MessageBubble side="outgoing" author="You" time="10:02 AM" status="sent">
        I need it before 5 PM.
      </MessageBubble>
      <MessageBubble side="outgoing" author="You" time="10:03 AM" status={status} onRetry={retry}>
        Thanks!
      </MessageBubble>
    </MessageScroller>
  );
}
```

### Grouping & reactions

Consecutive messages from the same sender are grouped: only the first one shows the avatar, name and time.

```tsx
<MessageScroller className="h-80 w-full rounded-xlarge border border-stroke-2">
  <MessageDaySeparator>Monday, Oct 19</MessageDaySeparator>
  <MessageBubble author="Alex Chen" time="8:12 AM">The new build went to staging this morning.</MessageBubble>
  <MessageBubble author="Alex Chen" time="8:12 AM">Could everyone check the Trace part?</MessageBubble>
  <MessageBubble
    author="Alex Chen"
    time="8:13 AM"
    reactions={
      <>
        <MessageReaction emoji="👍" count={3} label="Like" selected />
        <MessageReaction emoji="🌸" count={1} label="Cherry blossom" />
      </>
    }
  >
    Message me if anything comes up.
  </MessageBubble>
  <MessageBubble side="outgoing" author="You" time="8:20 AM">
    Checked it, runs smoothly 🎉
  </MessageBubble>
</MessageScroller>
```

### Loading older messages

Scroll to the top to call onLoadOlder; the reading position stays put when older messages are inserted.

```tsx
function LoadOlderDemo() {
  const [ids, setIds] = useState(() => Array.from({ length: 12 }, (_, i) => 100 + i));
  const [loading, setLoading] = useState(false);

  function loadOlder() {
    setLoading(true);
    return new Promise<void>((resolve) => {
      window.setTimeout(() => {
        setIds((list) => [...Array.from({ length: 8 }, (_, i) => list[0] - 8 + i), ...list]);
        setLoading(false);
        resolve();
      }, 900);
    });
  }

  return (
    <MessageScroller
      className="h-80 w-full rounded-xlarge border border-stroke-2"
      onLoadOlder={loadOlder}
      loadingOlder={loading}
      hasOlder={ids[0] > 60}
    >
      {ids.map((n) => (
        <MessageBubble key={n} side={n % 3 === 0 ? "outgoing" : "incoming"} author={n % 3 === 0 ? "You" : "Maria"}>
          Message {n}
        </MessageBubble>
      ))}
    </MessageScroller>
  );
}
```

### New messages while reading older ones

Scroll up, then click “Get a new message”: the list doesn't jump, and a floating button counts the new messages.

```tsx
function NewMessagesDemo() {
  const [count, setCount] = useState(14);

  return (
    <div className="flex w-full flex-col gap-2">
      <MessageScroller className="h-72 rounded-xlarge border border-stroke-2">
        {Array.from({ length: count }, (_, i) => (
          <MessageBubble key={i} author={i % 2 === 0 ? "Sam" : "Priya"}>
            Update #{i + 1}
          </MessageBubble>
        ))}
      </MessageScroller>
      <Button className="self-start" onClick={() => setCount((c) => c + 1)}>
        Get a new message
      </Button>
    </div>
  );
}
```
