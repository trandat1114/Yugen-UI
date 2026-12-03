# Drawer

Drawer is a surface that slides in from the edge of the screen, holding navigation, filters or secondary content.

- Category: Surfaces & overlays
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/drawer

There are two kinds: overlay drawers (modal, with a backdrop, built on Radix Dialog: Drawer + DrawerSurface, or OverlayDrawer) and InlineDrawer, which sits in the layout and pushes the content next to it. Positions are start / end / bottom; sizes are small 320, medium 592, large 940 or full. Inside, use DrawerHeader, DrawerHeaderTitle, DrawerBody (scrolls) and DrawerFooter.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  Drawer, DrawerTrigger, DrawerClose, DrawerSurface, OverlayDrawer, InlineDrawer,
  DrawerHeader, DrawerHeaderTitle, DrawerBody, DrawerFooter,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  Drawer, DrawerTrigger, DrawerClose, DrawerSurface, OverlayDrawer, InlineDrawer,
  DrawerHeader, DrawerHeaderTitle, DrawerBody, DrawerFooter,
} from "@/components/ui";
```

## Do

- Use an overlay drawer for temporary tasks (filters, record details) and an inline drawer for navigation or panels that should stay visible.
- Always include a title and a clear way to close the drawer (X button, Cancel, Esc).
- Pick a size that fits the content; use full only on small screens.

## Don't

- Don't open a drawer on top of another drawer.
- Don't use a drawer for short confirmations. Use Dialog.
- Don't put more than 2–3 actions in the footer.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `DrawerSurface / OverlayDrawer.position` | `"start" \| "end" \| "bottom"` | `"end"` | Edge the drawer slides in from. |
| `DrawerSurface / OverlayDrawer.size` | `"small" \| "medium" \| "large" \| "full"` | `"small"` | 320 / 592 / 940px / full screen (width, or height when bottom). |
| `DrawerSurface.modalType` | `"modal" \| "alert"` | `"modal"` | alert: doesn't close on a backdrop click or Esc. |
| `DrawerSurface.material` | `"glass" \| "glass-clear"` | — | Yugen Labs — a glass surface. |
| `OverlayDrawer.open / onOpenChange` | `boolean / (open) => void` | — | Controls the open state (the Drawer root accepts these props too). |
| `InlineDrawer.open / position / size` | `boolean / DrawerPosition / DrawerSize` | `false / "start" / "small"` | Drawer inside the layout; animates its width. |
| `InlineDrawer.separator` | `boolean` | `false` | stroke-2 divider between the drawer and the content. |
| `DrawerHeaderTitle.action` | `ReactNode` | — | Element to the right of the title (usually a close button). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Drawer

```tsx
function InlineDrawerDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex h-80 w-full max-w-2xl overflow-hidden rounded-xlarge border border-stroke-2 bg-background-2">
      <InlineDrawer open={open} separator>
        <DrawerHeader>
          <DrawerHeaderTitle>Navigation</DrawerHeaderTitle>
        </DrawerHeader>
        <DrawerBody>
          <nav className="flex flex-col gap-0.5">
            {["Home", "My files", "Shared", "Trash"].map((item) => (
              <a
                key={item}
                href="#/components/drawer"
                className="rounded-medium px-2 py-1.5 text-foreground-2 hover:bg-subtle-hover hover:text-foreground-1"
              >
                {item}
              </a>
            ))}
          </nav>
        </DrawerBody>
      </InlineDrawer>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-3 p-4">
        <Button icon={<Navigation20Regular />} onClick={() => setOpen((v) => !v)}>
          {open ? "Hide navigation" : "Show navigation"}
        </Button>
        <p className="text-body1 text-foreground-2">The main content resizes with the drawer; nothing covers it.</p>
      </div>
    </div>
  );
}
```

### Overlay drawer

Modal, with a backdrop; the primary button comes before Cancel in the footer.

```tsx
function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button icon={<Filter20Regular />}>Filters</Button>
      </DrawerTrigger>
      <DrawerSurface position="end" size="small">
        <DrawerHeader>
          <DrawerHeaderTitle
            action={
              <DrawerClose asChild>
                <Button appearance="subtle" icon={<Dismiss24Regular />} aria-label="Close" />
              </DrawerClose>
            }
          >
            Filters
          </DrawerHeaderTitle>
        </DrawerHeader>
        <DrawerBody>
          <div className="flex flex-col gap-3">
            <Checkbox label="Only my files" defaultChecked />
            <Checkbox label="Shared with me" />
            <Checkbox label="Starred" />
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button appearance="primary" onClick={() => setOpen(false)}>
            Apply
          </Button>
          <DrawerClose asChild>
            <Button>Cancel</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerSurface>
    </Drawer>
  );
}
```

### Position & size

OverlayDrawer combines Drawer + DrawerSurface; position start / end / bottom.

```tsx
function DrawerPositionDemo() {
  const [position, setPosition] = useState<DrawerPosition>("start");
  const [open, setOpen] = useState(false);
  const show = (next: DrawerPosition) => {
    setPosition(next);
    setOpen(true);
  };
  return (
    <>
      <Button onClick={() => show("start")}>start</Button>
      <Button onClick={() => show("end")}>end</Button>
      <Button onClick={() => show("bottom")}>bottom</Button>
      <OverlayDrawer open={open} onOpenChange={setOpen} position={position} size={position === "bottom" ? "small" : "medium"}>
        <DrawerHeader>
          <DrawerHeaderTitle
            action={
              <DrawerClose asChild>
                <Button appearance="subtle" icon={<Dismiss24Regular />} aria-label="Close" />
              </DrawerClose>
            }
          >
            Drawer “{position}”
          </DrawerHeaderTitle>
        </DrawerHeader>
        <DrawerBody>
          <p className="text-foreground-2">
            The drawer slides in from the {position} edge. Press Esc or click the backdrop to close.
          </p>
        </DrawerBody>
      </OverlayDrawer>
    </>
  );
}
```
