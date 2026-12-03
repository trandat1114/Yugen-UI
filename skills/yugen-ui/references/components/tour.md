# Tour

Tour walks people through the key parts of a product step by step: dims the rest, spotlights the right element and explains it with a TeachingPopover.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/tour

Each step takes a target (a CSS selector or a ref; without one, the popover sits in the middle of the screen), title, content, placement (top / bottom / start / end, flipped in RTL) and media. The popover is modal: focus moves inside and Tab can't leave it, Esc closes it, and focus returns to where it was when the tour ends. The target is scrolled into view and tracked every frame (scrolling, resizing). The spotlight has an outline, so it stays visible in high contrast mode. useTour() controls start / stop / next / back / goTo.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Tour, useTour, type TourStep } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Tour, useTour, type TourStep } from "@/components/ui";
```

## Do

- Keep the tour short (3–5 steps), one idea per step.
- Always offer Skip, and let people reopen the tour from the Help menu.
- Target stable elements (id, data attribute) rather than class names that change easily.

## Don't

- Don't open the tour on every visit. Only the first time, or when people ask for it.
- Don't put required actions inside the tour.
- Don't use a tour to make up for a confusing interface.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `{ target?, title, content, placement?, media? }[]` | — | Steps; target is a selector or a ref. |
| `open / defaultOpen / onOpenChange` | `boolean` | — | Open state. |
| `step / defaultStep / onStepChange` | `number` | — | Current step (from 0). |
| `onFinish` | `() => void` | — | Called when Finish is clicked on the last step. |
| `appearance` | `"normal" \| "brand"` | `"normal"` | Surface, as in TeachingPopover. |
| `spotlightPadding / closeOnOverlayClick` | `number / boolean` | `8 / false` | Gap around the spotlight; close by clicking the overlay. |
| `nextLabel / backLabel / skipLabel / finishLabel` | `string` | — | Button labels. |
| `useTour()` | `{ open, step, total, start, stop, next, back, goTo }` | — | Controls the tour from anywhere inside Tour. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Tour

```tsx
const TOUR_STEPS: TourStep[] = [
  { target: "#tour-search", title: "Search everything", content: "Type a document, person or command. Results show up as you type." },
  { target: "#tour-board", title: "Task board", content: "Drag cards between columns to update progress.", placement: "bottom" },
  { target: "#tour-settings", title: "Settings", content: "Change the theme, brand and text direction for the whole team.", placement: "start" },
  { title: "You're all set", content: "You can restart this tour anytime from the Help menu." },
];

function StartTourButton() {
  const tour = useTour();
  return (
    <Button appearance="primary" icon={<Sparkle16Regular />} onClick={() => tour.start()}>
      Start tour
    </Button>
  );
}

function TourDemo() {
  return (
    <Tour steps={TOUR_STEPS}>
      <div className="flex w-full max-w-xl flex-col gap-4">
        <div className="flex items-center gap-2 rounded-xlarge border border-stroke-2 bg-background-2 p-2">
          <Button id="tour-search" appearance="subtle" icon={<Search20Regular />}>
            Search
          </Button>
          <Button id="tour-board" appearance="subtle" icon={<Board20Regular />}>
            Board
          </Button>
          <Button id="tour-settings" appearance="subtle" icon={<Settings20Regular />} aria-label="Settings" className="ms-auto" />
        </div>
        <StartTourButton />
      </div>
    </Tour>
  );
}
```

### One step, controlled, brand

target is a ref; open / onOpenChange control the tour from outside.

```tsx
function BrandTourDemo() {
  const anchor = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-3">
      <div ref={anchor} className="w-full rounded-xlarge border border-stroke-2 bg-background-2 p-4 text-body1">
        Your dashboard
      </div>
      <Button onClick={() => setOpen(true)}>See what's new</Button>
      <Tour
        open={open}
        onOpenChange={setOpen}
        appearance="brand"
        steps={[{ target: anchor, title: "New dashboard", content: "Metrics now update in real time.", placement: "top" }]}
      />
    </div>
  );
}
```
