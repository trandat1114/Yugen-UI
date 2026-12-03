# Dialog

Dialog is a modal window that asks people to confirm or provide information before continuing.

- Category: Surfaces & overlays
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/dialog

modalType="modal" closes with Esc or a click on the backdrop. modalType="alert" makes people choose one of the actions.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  Dialog, DialogTrigger, DialogSurface, DialogTitle,
  DialogDescription, DialogContent, DialogActions, DialogClose,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  Dialog, DialogTrigger, DialogSurface, DialogTitle,
  DialogDescription, DialogContent, DialogActions, DialogClose,
} from "@/components/ui";
```

## Do

- The title states the question or action clearly.
- The primary button uses a specific verb (“Delete”, not “OK”).
- Place the primary button to the right of Cancel.

## Don't

- Don't open a Dialog on top of another Dialog.
- Don't use Dialog for messages that need no response. Use MessageBar or Toast.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Dialog.open / onOpenChange` | `boolean / (open) => void` | — | Controls the open state. |
| `DialogSurface.modalType` | `"modal" \| "alert"` | `"modal"` | How the dialog can be closed. |
| `DialogSurface.material` | `"glass" \| "glass-clear"` | — | Yugen Labs — a glass surface. |
| `DialogTitle.action` | `ReactNode \| null` | `close button (X)` | Pass null to hide the close button. |
| `DialogActions` | `—` | — | Right-aligned row of buttons at the bottom. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Dialog

```tsx
const [open, setOpen] = useState(false);

<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger asChild>
    <Button icon={<Delete20Regular />}>Delete file</Button>
  </DialogTrigger>
  <DialogSurface>
    <DialogTitle>Delete "Q3 report.docx"?</DialogTitle>
    <DialogDescription>
      The file moves to the Recycle Bin and is permanently deleted after 30 days.
    </DialogDescription>
    <DialogActions>
      <DialogClose asChild>
        <Button>Cancel</Button>
      </DialogClose>
      <Button appearance="primary" onClick={() => setOpen(false)}>Delete</Button>
    </DialogActions>
  </DialogSurface>
</Dialog>
```

### Alert dialog

No X button, and Esc or a backdrop click doesn't close it.

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button appearance="outline">Session expiring</Button>
  </DialogTrigger>
  <DialogSurface modalType="alert">
    <DialogTitle action={null}>Your session is about to expire</DialogTitle>
    <DialogDescription>You'll be signed out in 60 seconds. Keep working?</DialogDescription>
    <DialogActions>
      <DialogClose asChild>
        <Button appearance="primary">Continue</Button>
      </DialogClose>
    </DialogActions>
  </DialogSurface>
</Dialog>
```
