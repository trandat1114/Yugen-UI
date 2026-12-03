# AriaLiveAnnouncer

AriaLiveAnnouncer and useAnnounce read dynamic announcements to screen reader users.

- Category: Utilities
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/arialive

AriaLiveAnnouncer renders two hidden live regions (polite and assertive); add it once at the app root. useAnnounce() returns { announce }, called as announce(message, { politeness, batchId }). Announcements are queued, and batchId collapses a burst of announcements into the latest one. Without the provider, useAnnounce creates its own live regions in <body>.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { AriaLiveAnnouncer, useAnnounce } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { AriaLiveAnnouncer, useAnnounce } from "@/components/ui";
```

## Do

- Use polite for ordinary feedback (saved, result count); use assertive only for urgent errors.
- Keep announcements short and clear when heard on their own.
- Use batchId for events that repeat quickly (typing, dragging a slider).

## Don't

- Don't announce every small change in the UI.
- Don't use announcements instead of visible content. Sighted users need the feedback too.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `AriaLiveAnnouncer.children` | `ReactNode` | — | The app tree; rendered together with the two hidden live regions. |
| `useAnnounce()` | `() => { announce }` | — | Returns the announce function (falls back to a live region in <body> when there is no provider). |
| `announce(message, options?)` | `(string, AnnounceOptions) => void` | — | Adds an announcement to the queue. |
| `options.politeness` | `"polite" \| "assertive"` | `"polite"` | Reading priority. |
| `options.batchId` | `string` | — | A queued announcement with the same batchId is replaced by the new one. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### AriaLiveAnnouncer

```tsx
function AnnounceDemo() {
  const { announce } = useAnnounce();
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2">
        <Button
          appearance="primary"
          icon={<Cart20Regular />}
          onClick={() => {
            const next = count + 1;
            setCount(next);
            announce("Added to cart. Items in cart: " + next + ".", { batchId: "cart" });
          }}
        >
          Add to cart ({count})
        </Button>
        <Button onClick={() => announce("Can't reach the server.", { politeness: "assertive" })}>Show error</Button>
      </div>
      <span className="text-caption1 text-foreground-3">Turn on a screen reader (Narrator: Ctrl + Win + Enter) to hear it.</span>
    </div>
  );
}
```

### Provider at the root

Wrap the app in AriaLiveAnnouncer; any child component can then use useAnnounce.

```tsx
function SaveStatus() {
  const { announce } = useAnnounce();
  const [saved, setSaved] = useState(false);
  return (
    <Button
      icon={<Checkmark20Regular />}
      onClick={() => {
        setSaved(true);
        announce("Draft saved at " + new Date().toLocaleTimeString("en-US"));
      }}
    >
      {saved ? "Saved" : "Save draft"}
    </Button>
  );
}

function AnnouncerProviderDemo() {
  return (
    <AriaLiveAnnouncer>
      <SaveStatus />
    </AriaLiveAnnouncer>
  );
}
```

### batchId: merging repeated announcements

Type quickly in the search box: only the latest result count is read.

```tsx
const fruits = ["Apple", "Banana", "Orange", "Mango", "Pineapple", "Grape", "Guava", "Plum", "Kiwi", "Pear"];

function SearchAnnounceDemo() {
  const { announce } = useAnnounce();
  const [query, setQuery] = useState("");
  const results = fruits.filter((f) => f.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="flex w-72 flex-col gap-2">
      <SearchBox
        aria-label="Search fruit"
        value={query}
        onValueChange={(value) => {
          setQuery(value);
          const count = fruits.filter((f) => f.toLowerCase().includes(value.trim().toLowerCase())).length;
          announce(count + " results", { batchId: "search" });
        }}
      />
      <span className="text-caption1 text-foreground-3">
        {results.length} results: {results.join(", ")}
      </span>
    </div>
  );
}
```
