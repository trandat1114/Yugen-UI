# useMediaQuery

useMediaQuery tracks a CSS media query (breakpoint, dark mode, reduced motion, pointer type) and re-renders when it changes.

- Category: Utilities
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/usemediaquery

Built on useSyncExternalStore and matchMedia, so it doesn't flicker between two values and unsubscribes on unmount. Without window it returns defaultValue. Sheet uses this hook to choose between the panel and the bottom sheet. Use it only when the behavior or the component changes; for pure layout changes, Tailwind's responsive variants (md:…) are still the better fit. It is one of the shared hooks; the others are on the Hooks page.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { useMediaQuery } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { useMediaQuery } from "@/components/ui";
```

## Do

- Use it for differences in behavior or component (Sheet panel ↔ bottom sheet, a collapsed menu).
- Write the query in valid CSS syntax, parentheses included: "(min-width: 768px)".
- Set defaultValue to match the server-rendered layout to reduce flicker on hydration.

## Don't

- Don't use it to switch pure layout classes. Tailwind's md: / lg: variants are cheaper and need no JS.
- Don't create a new query on every render (a string built from state that keeps changing).
- Don't rely on (pointer: coarse) to detect a "phone": tablets have keyboards and laptops have touch screens.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `query` | `string` | — | CSS media query, e.g. "(min-width: 768px)", "(prefers-reduced-motion: reduce)". |
| `options.defaultValue` | `boolean` | `false` | Value when there is no window / matchMedia (SSR, tests). |
| `(returns)` | `boolean` | — | true while the query matches; updates when that changes. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### useMediaQuery

```tsx
function MediaQueryDemo() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const coarsePointer = useMediaQuery("(pointer: coarse)");
  const rows = [
    { query: "(min-width: 768px)", matches: isDesktop },
    { query: "(prefers-color-scheme: dark)", matches: prefersDark },
    { query: "(prefers-reduced-motion: reduce)", matches: reduceMotion },
    { query: "(pointer: coarse)", matches: coarsePointer },
  ];
  return (
    <ul className="flex w-full max-w-md flex-col gap-2">
      {rows.map((row) => (
        <li
          key={row.query}
          className="flex items-center justify-between gap-3 rounded-medium border border-stroke-2 bg-background-1 px-3 py-2"
        >
          <code dir="ltr" className="font-mono text-caption1 text-foreground-2">
            {row.query}
          </code>
          <span className={row.matches ? "text-caption1 font-semibold text-success-foreground-1" : "text-caption1 text-foreground-3"}>
            {row.matches ? "Matches" : "No match"}
          </span>
        </li>
      ))}
    </ul>
  );
}
```

### Switch components at a breakpoint

Wide screens show the full labeled buttons; narrow screens fold them into one icon button. Resize the window to see the change.

```tsx
function ResponsiveActionsDemo() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  return isDesktop ? (
    <div className="flex gap-2">
      <Button icon={<Share20Regular />}>Share</Button>
      <Button icon={<ArrowDownload20Regular />}>Download</Button>
    </div>
  ) : (
    <Button icon={<MoreHorizontal20Regular />} aria-label="More actions" />
  );
}
```

### Respect reduced motion

Behavior written in JS (scrolling, timers) has no motion-reduce: variant, so read the preference with the hook.

```tsx
function ScrollTopDemo() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  return (
    <Button
      icon={<ArrowUp20Regular />}
      onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
    >
      {reduceMotion ? "Back to top (instant)" : "Back to top (smooth)"}
    </Button>
  );
}
```

### Default value during SSR

There is no matchMedia on the server: the hook returns defaultValue, then updates right after hydration.

```tsx
function WideLayoutText() {
  const isWide = useMediaQuery("(min-width: 1024px)", { defaultValue: true });
  return (
    <p className="flex items-center gap-1 text-body1 text-foreground-2">
      <Clock20Regular />
      {isWide ? "Wide layout" : "Compact layout"}
    </p>
  );
}
```
