# Collapse

Collapse smoothly expands or collapses the height (or width) of a content region.

- Category: Motion
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/collapse

Uses the CSS grid-template-rows 0fr → 1fr technique, so there is no height to measure in JavaScript. Collapse renders its own wrapper, so children can be any content. Unlike Collapsible (Layout), Collapse is only the motion: it has no trigger or state of its own.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Collapse } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Collapse } from "@/components/ui";
```

## Do

- Set aria-expanded on the control button.
- Use it for secondary content: details, advanced filters, notes.

## Don't

- Don't put content people must read in a region that is collapsed by default.
- Don't nest several Collapses that run at the same time. The layout jumps.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visible` | `boolean` | — | true runs the enter motion; false runs the exit motion. |
| `appear` | `boolean` | `false` | Runs the enter motion on the first render (when visible = true). |
| `unmountOnExit` | `boolean` | `false` | Removes the element from the DOM once the exit finishes. When false, the element is hidden (visibility: hidden). |
| `duration` | `"faster" \| "fast" \| "normal" \| "gentle" \| "slow"` | `"normal"` | Enter duration, mapped to the --durationFaster … --durationSlow tokens; easing --curveDecelerateMid. |
| `exitDuration` | `"faster" \| "fast" \| "normal" \| "gentle" \| "slow"` | `= duration` | Exit duration; easing --curveAccelerateMid. |
| `onMotionFinish` | `(direction: "enter" \| "exit") => void` | — | Called when a motion phase ends. |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Collapses the height or the width. |
| `animateOpacity` | `boolean` | `true` | Fades as well. |
| `children` | `ReactNode` | — | Any content (Collapse adds the wrapper). |
| `className / …div props` | `HTMLAttributes<HTMLDivElement>` | — | Passed to the outer wrapper. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Collapse

```tsx
function CollapseDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex w-80 flex-col items-start gap-2">
      <Button aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? "Show less" : "Show details"}
      </Button>
      <Collapse visible={open}>
        <div className="rounded-medium bg-background-1 p-3 text-body1 text-foreground-2 shadow-4">
          Collapse animates grid-template-rows from 0fr to 1fr, so it never measures content height. Long text, images
          and lists all expand smoothly.
        </div>
      </Collapse>
    </div>
  );
}
```

### Horizontal

orientation="horizontal" collapses and expands the width, e.g. for a collapsible navigation panel.

```tsx
function CollapseHorizontalDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex h-40 items-start gap-2">
      <Button
        icon={<Navigation20Regular />}
        aria-label={open ? "Collapse navigation" : "Expand navigation"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      />
      <Collapse visible={open} orientation="horizontal" className="h-full">
        <nav className="flex h-full w-48 flex-col gap-1 rounded-medium bg-background-1 p-2 text-body1 shadow-4">
          <span className="px-2 py-1">Home</span>
          <span className="px-2 py-1">Docs</span>
          <span className="px-2 py-1">Settings</span>
        </nav>
      </Collapse>
    </div>
  );
}
```

### Duration & no opacity

Opens slowly (slow) and closes quickly (fast); animateOpacity={false} changes only the size.

```tsx
function CollapseSlowDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex w-80 flex-col items-start gap-2">
      <Button aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? "Show less" : "Show more"}
      </Button>
      <Collapse visible={open} animateOpacity={false} duration="slow" exitDuration="fast">
        <ul className="flex flex-col gap-1 rounded-medium bg-background-1 p-3 text-body1 shadow-4">
          <li>Open: slow (300ms), decelerate</li>
          <li>Close: fast (150ms), accelerate</li>
          <li>Opacity unchanged</li>
        </ul>
      </Collapse>
    </div>
  );
}
```
