# MessageBar

MessageBar communicates important information about the state of the whole page or a region.

- Category: Feedback
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/messagebar

MessageBar stays until people dismiss it or the situation is resolved, unlike a Toast, which disappears on its own.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { MessageBar } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { MessageBar } from "@/components/ui";
```

## Do

- Place the MessageBar at the top of the area it describes.
- State the cause and how to fix it.

## Don't

- Don't show more than 2–3 MessageBars at once.
- Don't use the error intent for neutral information.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `intent` | `"info" \| "success" \| "warning" \| "error"` | `"info"` | Severity. |
| `title` | `ReactNode` | — | Bold title. |
| `actions` | `ReactNode` | — | Action buttons (size small). |
| `onDismiss` | `() => void` | — | Shows a close button. |
| `layout` | `"singleline" \| "multiline"` | `"singleline"` | Layout. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### MessageBar

```tsx
<MessageBar intent="success" title="Saved">Your changes have been synced.</MessageBar>
```

### Intent

info, success, warning, error.

```tsx
<MessageBar intent="info" title="Tip">Press Ctrl+K to search.</MessageBar>
<MessageBar intent="success" title="Success">Invitation sent.</MessageBar>
<MessageBar intent="warning" title="Heads up">This version will soon reach end of support.</MessageBar>
<MessageBar intent="error" title="Error">Can't connect to the server.</MessageBar>
```

### Actions & dismiss

actions holds buttons that resolve the issue; onDismiss shows a close button.

```tsx
const [visible, setVisible] = useState(true);

<MessageBar
  intent="warning"
  title="Storage almost full"
  actions={<Button size="small">Upgrade</Button>}
  onDismiss={() => setVisible(false)}
>
  You've used 95% of your storage.
</MessageBar>
```

### Multiline

layout="multiline" for long content; actions move to a line below.

```tsx
<MessageBar
  intent="error"
  layout="multiline"
  title="Payment failed"
  actions={<><Button size="small" appearance="primary">Try again</Button><Button size="small">Change card</Button></>}
>
  Your bank declined the transaction. Check your balance or use a different payment method.
</MessageBar>
```
