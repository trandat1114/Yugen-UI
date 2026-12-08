# Hooks

Nine shared hooks that Yugen UI's own components use: state, screen, storage, shortcuts and measuring.

- Category: Utilities
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/hooks

The library exports the hooks its own components use, so apps don't copy them or pull in a second hooks library: useControllableState (the x / defaultX / onXChange pattern), useDisclosure, useMediaQuery, useLocalStorage (SSR-safe, synced across tabs), useClipboard, useHotkeys (skips form fields, arrow keys follow reading direction in RTL), useDebouncedValue, useIntersection and useElementSize. All of them are safe to render on the server: without a window they return their starting value and update after hydration.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  useControllableState,
  useDisclosure,
  useMediaQuery,
  useLocalStorage,
  useClipboard,
  useHotkeys,
  useDebouncedValue,
  useIntersection,
  useElementSize,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  useControllableState,
  useDisclosure,
  useMediaQuery,
  useLocalStorage,
  useClipboard,
  useHotkeys,
  useDebouncedValue,
  useIntersection,
  useElementSize,
} from "@/components/ui";
```

## Do

- Use useControllableState in every component with an x / defaultX / onXChange pair, so controlled and uncontrolled behave the same.
- Use useMediaQuery for logic (swapping a component, changing the column count); use Tailwind breakpoints for purely visual changes.
- Prefix useLocalStorage keys with your app's name, and store only small, non-sensitive data.
- Register global shortcuts in a few high-level places, and let useHotkeys skip form fields instead of filtering yourself.

## Don't

- Don't read a useLocalStorage value while rendering to decide the server HTML. The first render is always the initial value.
- Don't put tokens or personal data in localStorage.
- Don't use `left` / `right` for reading-direction navigation shortcuts. Use `start` / `end` so RTL works.
- Don't debounce a value people need to see respond immediately (the input still binds the raw value).

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `useControllableState({ value, defaultValue, onChange })` | `[T, (next: SetStateAction<T>) => void]` | — | The setter has stable identity and does nothing when the value is unchanged. `value === undefined` means uncontrolled. |
| `useDisclosure({ open, defaultOpen, onOpenChange })` | `{ open, setOpen, onOpen, onClose, onToggle }` | `defaultOpen: false` | Open / closed state; also works in controlled mode. |
| `useMediaQuery(query, { defaultValue })` | `boolean` | `false` | The value when there is no window (server, tests). Built on useSyncExternalStore, so it doesn't flash. |
| `useLocalStorage(key, initialValue, { serialize, deserialize })` | `[T, set, remove]` | — | `set` takes a value or an updater; `remove()` deletes the key and returns to the initial value. Corrupt data or blocked localStorage never throws. Values are stored as JSON; `serialize` / `deserialize` read an existing key in another format. |
| `useClipboard({ timeout })` | `{ copy(text): Promise<boolean>, copied, reset }` | `1600` | `timeout` (ms) is how long `copied` stays true. |
| `useHotkeys(hotkeys, options)` | `void` | — | options: target (document by default), enabled (true), enableOnFormTags (false), preventDefault (true), repeat (false: a held key counts once). Valid keys: mod / ctrl / meta / alt / shift + a key, plus the aliases esc, space, up, down, left, right, start, end. |
| `useDebouncedValue(value, delay)` | `T` | `300` | Returns the value at once on the first render; afterwards it only changes once `value` has been still for `delay` ms. |
| `useIntersection({ root, rootMargin, threshold, once })` | `{ ref, isIntersecting, entry }` | — | Attach `ref` to the element. Without IntersectionObserver it is always false. |
| `useElementSize({ box, enabled })` | `{ ref, width, height }` | `box: "content-box", enabled: true` | 0 × 0 until measured (server, first render). The first measure runs before the browser paints, so nothing flashes. Also works with vertical writing modes. Pass `enabled: false` when the size is already known (a fixed width, for example): no measuring, no ResizeObserver, no extra render, and the result stays 0 × 0. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Hooks

```tsx
interface ExpandProps {
  /** Controlled: the parent holds the state. */
  expanded?: boolean;
  /** Uncontrolled: the component holds it, starting from this value. */
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
}

function Expand({ expanded, defaultExpanded = false, onExpandedChange }: ExpandProps) {
  const [isExpanded, setExpanded] = useControllableState({ value: expanded, defaultValue: defaultExpanded, onChange: onExpandedChange });
  return (
    <Button appearance="outline" aria-expanded={isExpanded} onClick={() => setExpanded((prev) => !prev)}>
      {isExpanded ? "Collapse" : "Expand"}
    </Button>
  );
}

function ControllableDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Expand />
      <Expand expanded={open} onExpandedChange={setOpen} />
      <span className="text-caption1 text-foreground-3">The parent controls the second button: {open ? "open" : "closed"}</span>
    </div>
  );
}
```

### useDisclosure

Open / close / toggle for dialogs, menus and panels. The functions have stable identity, so pass them straight to onClick.

```tsx
function DisclosureDemo() {
  const { open, onOpen, onClose, onToggle } = useDisclosure();
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={onOpen}>Open</Button>
        <Button appearance="outline" onClick={onClose}>
          Close
        </Button>
        <Button appearance="subtle" onClick={onToggle}>
          Toggle
        </Button>
      </div>
      <p className="text-body1 text-foreground-2">{open ? "The panel is open." : "The panel is closed."}</p>
    </div>
  );
}
```

### useMediaQuery

Follows a CSS media query. Resize the window or switch the OS color scheme to see it update at once, without a flash on re-render.

```tsx
function MediaQueryDemo() {
  const wide = useMediaQuery("(min-width: 768px)");
  const dark = useMediaQuery("(prefers-color-scheme: dark)");
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge appearance={wide ? "filled" : "outline"}>{wide ? "Wide screen ≥ 768px" : "Narrow screen"}</Badge>
      <Badge appearance={dark ? "filled" : "outline"}>{dark ? "System: dark" : "System: light"}</Badge>
      <Badge appearance={reduce ? "filled" : "outline"}>{reduce ? "Reduced motion" : "Full motion"}</Badge>
    </div>
  );
}
```

### useLocalStorage

Stores JSON in localStorage, synced between hooks with the same key and between tabs. The server and the first hydration render use the initial value, so the HTML never mismatches.

```tsx
function LocalStorageDemo() {
  const [name, setName, resetName] = useLocalStorage("docs-hooks-name", "");
  const [compact, setCompact] = useLocalStorage("docs-hooks-compact", false);
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <Input aria-label="Your name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      <Switch label="Compact" checked={compact} onCheckedChange={setCompact} />
      <div className="flex flex-wrap items-center gap-3">
        <Button appearance="outline" size="small" onClick={resetName}>
          Clear name
        </Button>
        <span className="text-caption1 text-foreground-3">Reload the page or open a second tab: the values stay.</span>
      </div>
    </div>
  );
}
```

### useClipboard

Copies text to the clipboard; `copied` turns itself off after the timeout. A fallback for insecure contexts is built in.

```tsx
function ClipboardDemo() {
  const { copy, copied } = useClipboard({ timeout: 2000 });
  const token = "yugen_live_4f9a2c71";
  return (
    <div className="flex flex-wrap items-center gap-3">
      <code className="rounded-medium bg-background-3 px-2 py-1 text-body1">{token}</code>
      <Button appearance="outline" onClick={() => copy(token)}>
        {copied ? "Copied" : "Copy"}
      </Button>
      <span role="status" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}
```

### useHotkeys

Keys are key combinations; `mod` is ⌘ on Mac and Ctrl elsewhere. Plain shortcuts don't fire while typing in a field; `start` / `end` flip in RTL.

```tsx
function HotkeysDemo() {
  const [log, setLog] = useState<string[]>([]);
  const push = (name: string) => setLog((prev) => [name, ...prev].slice(0, 4));
  // Listen only inside this box: shortcuts on document would also block the arrow keys that scroll the page.
  const [area, setArea] = useState<HTMLDivElement | null>(null);
  useHotkeys(
    {
      "mod+k": () => push("⌘/Ctrl + K"),
      "?": () => push("?"),
      start: () => push("← toward text start (start)"),
      end: () => push("→ toward text end (end)"),
    },
    { target: area },
  );
  return (
    <div ref={setArea} tabIndex={0} role="group" aria-label="Shortcut test area" className="flex max-w-sm flex-col gap-3 rounded-large p-1">
      <p className="text-body1 text-foreground-2">
        Click this box, then press <Kbd>Ctrl</Kbd> / <Kbd>⌘</Kbd> + <Kbd>K</Kbd>, <Kbd>?</Kbd> or an arrow key. In the input below, plain
        keys are ignored and Ctrl / ⌘ shortcuts still run.
      </p>
      <Input aria-label="Test input" placeholder="Type ? here: nothing happens" />
      <ul className="min-h-24 text-body1 text-foreground-1">
        {log.map((entry, i) => (
          <li key={`${i}-${entry}`}>{entry}</li>
        ))}
      </ul>
    </div>
  );
}
```

### useDebouncedValue

The value only changes once the user stops typing for the delay. Call your API with the debounced value instead of on every key.

```tsx
function DebouncedDemo() {
  const [query, setQuery] = useState("");
  const debounced = useDebouncedValue(query, 400);
  const [searches, setSearches] = useState(0);
  useEffect(() => {
    if (debounced) setSearches((n) => n + 1);
  }, [debounced]);
  return (
    <div className="flex max-w-sm flex-col gap-2">
      <Input aria-label="Search" placeholder="Type a few characters quickly…" value={query} onChange={(e) => setQuery(e.target.value)} />
      <p className="text-body1 text-foreground-2">Typing: “{query}”</p>
      <p className="text-body1 text-foreground-2">
        After 400ms: “{debounced}”, “API” called {searches} times
      </p>
    </div>
  );
}
```

### useIntersection

Tells you whether an element is in view. Use `once` for lazy loading or an effect that should run a single time.

```tsx
function IntersectionDemo() {
  const { ref, isIntersecting } = useIntersection<HTMLDivElement>({ threshold: 0.6 });
  return (
    <div className="flex flex-col gap-2">
      <Badge appearance={isIntersecting ? "filled" : "outline"}>{isIntersecting ? "Card is in view" : "Card is out of view"}</Badge>
      <div className="h-40 overflow-auto rounded-large border border-stroke-2 p-3" tabIndex={0} aria-label="Scroll area">
        <div className="h-48 text-caption1 text-foreground-3">Scroll down…</div>
        <div ref={ref} className="rounded-medium bg-brand-background p-4 text-center text-foreground-on-brand">
          Tracked card
        </div>
        <div className="h-48" />
      </div>
    </div>
  );
}
```

### useElementSize

Measures an element with ResizeObserver, so layout can follow its container instead of the window size.

```tsx
function ElementSizeDemo() {
  const { ref, width, height } = useElementSize<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="max-w-full min-w-40 resize overflow-auto rounded-large border border-dashed border-stroke-1 p-4"
      style={{ width: 320, height: 120 }}
    >
      <p className="text-body1 text-foreground-1">
        {Math.round(width)} × {Math.round(height)} px
      </p>
      <p className="text-caption1 text-foreground-3">{width < 280 ? "Compact layout" : "Full layout"}. Drag the bottom-right corner to resize.</p>
    </div>
  );
}
```
