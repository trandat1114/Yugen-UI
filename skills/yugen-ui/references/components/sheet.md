# Sheet

Sheet is an adaptive overlay with one API and one content: a side panel on wide screens, a draggable bottom sheet on phones.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/sheet

Built on Radix Dialog, so focus trapping, Esc, scroll locking and the dialog role come built in. Below the breakpoint (768px by default) Sheet becomes a bottom sheet with 16px rounded top corners: drag it by the handle or the header, and it stops at the snapPoints (fractions of the screen height). Flick to jump between snap points, swipe down to close. Content only scrolls at the highest snap point; the footer stays at the bottom of the screen and leaves room for the safe area. On wide screens it is a start / end panel (flipped in RTL) with the same three widths as Drawer. With reduced motion, every slide and bounce becomes instant.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription,
  SheetBody, SheetFooter, SheetClose,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription,
  SheetBody, SheetFooter, SheetClose,
} from "@/components/ui";
```

## Do

- Always include a SheetTitle; add a SheetDescription when the title doesn't give enough context.
- Put the primary action in SheetFooter. On phones it stays within thumb reach, even at a low snap point.
- Make the lowest snap point just big enough for the common task (a quick look) and use a higher one for details; 2–3 snap points at most.

## Don't

- Don't use Sheet for short confirmations or destructive actions. Use Dialog modalType="alert".
- Don't put horizontal drag areas (sliders, maps) in the header. The header and the handle drag the sheet.
- Don't open a Sheet on top of a Sheet. Use dismissible={false} only when a choice is truly required.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open) => void` | — | Open state (controlled or uncontrolled). |
| `mode` | `"auto" \| "side" \| "bottom"` | `"auto"` | auto: panel when the viewport is ≥ breakpoint, bottom sheet when it is narrower. |
| `breakpoint` | `"lg" \| "xl" \| "2xl" \| "3xl" \| "4xl" \| "5xl" \| number` | `"3xl"` | Minimum viewport width for the panel form, with the same tokens as AppShell: lg 32rem · xl 36rem · 2xl 42rem · 3xl 48rem · 4xl 56rem · 5xl 64rem. A px number is deprecated (removed in 1.0). |
| `side` | `"start" \| "end"` | `"end"` | Edge the panel slides in from; flipped in RTL. |
| `size` | `"small" \| "medium" \| "large"` | `"small"` | Panel width: 320 / 592 / 940px. |
| `snapPoints` | `number[]` | `[0.5, 0.9]` | Bottom sheet heights (fractions of the viewport height, 0–1). |
| `snapPoint / defaultSnapPoint / onSnapPointChange` | `number / number / (snap) => void` | — | Current snap point; defaults to the lowest. When uncontrolled, it starts again from defaultSnapPoint each time the sheet opens. |
| `modal` | `boolean` | `true` | false: no backdrop, no focus trap or scroll lock, and no closing on an outside click. |
| `dismissible` | `boolean` | `true` | false: blocks closing with Esc, a backdrop click or swiping down. |
| `SheetContent.handle / handleLabel` | `boolean / string` | `true / "Change height"` | Bottom sheet handle; it is a button (Enter, ↑ / ↓) when there are 2 or more snap points. |
| `SheetContent.material` | `"glass" \| "glass-clear"` | — | Yugen Labs — a glass surface. A glass bottom sheet is inset from the screen edges, rounded on all four corners, and turns opaque at the highest snap point. |
| `SheetHeader.action` | `ReactNode` | — | Element at the end of the header row, usually a close button. |
| `data-sheet-no-drag` | `attribute` | — | Add it to a child element so touches on it don't drag the sheet. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Sheet

```tsx
function FilterSheetDemo() {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen} snapPoints={[0.6, 0.92]}>
      <SheetTrigger asChild>
        <Button icon={<Filter20Regular />}>Filters</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader
          action={
            <SheetClose asChild>
              <Button appearance="subtle" icon={<Dismiss24Regular />} aria-label="Close" />
            </SheetClose>
          }
        >
          <SheetTitle>Filters</SheetTitle>
          <SheetDescription>A side panel on wide screens, a draggable bottom sheet on phones.</SheetDescription>
        </SheetHeader>
        <SheetBody>
          <div className="flex flex-col gap-3">
            <Checkbox label="In stock" defaultChecked />
            <Checkbox label="Delivery within 2 hours" />
            <Checkbox label="Free shipping" defaultChecked />
            <Checkbox label="Rated 4 stars and up" />
          </div>
        </SheetBody>
        <SheetFooter>
          <Button appearance="primary" onClick={() => setOpen(false)}>
            Apply
          </Button>
          <SheetClose asChild>
            <Button>Cancel</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
```

### Bottom sheet & snap point

mode="bottom" forces the bottom sheet (you can try it with a mouse on desktop). snapPoints [0.45, 0.9]; content only scrolls at the 90% snap point.

```tsx
const amenities = ["Open 5:00 – 23:00, free entry", "About 800 Somei Yoshino cherry trees" /* … */];

function PlaceSheetDemo() {
  const [snap, setSnap] = useState(0.45);
  return (
    <Sheet mode="bottom" snapPoints={[0.45, 0.9]} snapPoint={snap} onSnapPointChange={setSnap}>
      <SheetTrigger asChild>
        <Button icon={<Location20Regular />}>View place</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Ueno Park</SheetTitle>
          <SheetDescription>
            Snap point: {Math.round(snap * 100)}%. Drag or flick the handle, or press it, to switch.
          </SheetDescription>
        </SheetHeader>
        <SheetBody>
          <ul className="flex flex-col gap-2">
            {amenities.map((item) => (
              <li key={item} className="rounded-medium bg-background-2 px-3 py-2 text-foreground-2">
                {item}
              </li>
            ))}
          </ul>
        </SheetBody>
        <SheetFooter>
          <Button appearance="primary" icon={<Location20Regular />}>
            Directions
          </Button>
          <Button icon={<Share20Regular />}>Share</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
```

### Non-modal

modal={false}: no backdrop and no focus trap, so the page behind stays usable. One snap point at 30%; swipe down to close.

```tsx
<Sheet mode="bottom" modal={false} snapPoints={[0.3]}>
  <SheetTrigger asChild>
    <Button icon={<MusicNote220Regular />}>Open player</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader
      action={
        <SheetClose asChild>
          <Button appearance="subtle" icon={<Dismiss24Regular />} aria-label="Close" />
        </SheetClose>
      }
    >
      <SheetTitle>Now playing</SheetTitle>
      <SheetDescription>Sakura Sakura — Japanese folk song</SheetDescription>
    </SheetHeader>
    <SheetBody>
      <div className="flex items-center justify-center gap-2">
        <Button appearance="subtle" shape="circular" icon={<Previous20Regular />} aria-label="Previous track" />
        <Button appearance="primary" shape="circular" size="large" icon={<Pause20Regular />} aria-label="Pause" />
        <Button appearance="subtle" shape="circular" icon={<Next20Regular />} aria-label="Next track" />
      </div>
    </SheetBody>
  </SheetContent>
</Sheet>
```

### Start panel, choice required

side="start" size="medium" on desktop; dismissible={false} blocks Esc, backdrop clicks and swiping down, so people have to pick an action.

```tsx
<Sheet side="start" size="medium" dismissible={false}>
  <SheetTrigger asChild>
    <Button>New terms</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Updated terms of use</SheetTitle>
      <SheetDescription>In effect from Nov 1. Please review and accept.</SheetDescription>
    </SheetHeader>
    <SheetBody>
      <p className="text-foreground-2">
        We've clarified how backups are stored and added a way to export all of your personal data.
      </p>
    </SheetBody>
    <SheetFooter>
      <SheetClose asChild>
        <Button appearance="primary">Accept</Button>
      </SheetClose>
      <SheetClose asChild>
        <Button>Later</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>
```
