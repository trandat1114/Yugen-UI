# StatusPage & ErrorBoundary

StatusPage is a page for HTTP errors (404, 500, 503…), being offline and new versions; ErrorBoundary shows it when its children fail.

- Category: Feedback
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/statuspage

`status` picks the built-in title, description and code (from `messages.statusPage`): 400, 401, 403, 404, 408, 410, 429, 500, 502, 503, 504, "offline", "update". The code is shown large so it is recognised at a glance, with a readable "Error 404" line; the title is an h1 (or `headingAs="h2"` inside a region). It never navigates on its own: pass your router's buttons / links to `primaryAction` and `secondaryAction`; use `children` for suggestions or a search box. `errorId` shows a selectable error ID with a copy button; `autoFocus` moves focus to the title after a client-side navigation. ErrorBoundary catches render errors in its children: a file that fails to load after a deploy (a tab opened earlier) shows "A new version is available" + Reload, any other error shows 500 + Try again; `resetKeys` (the path, say) clears the error on navigation. The docs use this component for their own 404 page.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { StatusPage, ErrorBoundary, isChunkLoadError, statusPageCopy, type StatusPageStatus } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { StatusPage, ErrorBoundary, isChunkLoadError, statusPageCopy, type StatusPageStatus } from "@/components/ui";
```

## Do

- Say what happened and what to do next; always offer at least one way out (Try again, Home, Search).
- Wrap the route content in an ErrorBoundary with the path in `resetKeys`, so an error on one page doesn't blank the whole app.
- Send errors to your error tracker in `onError` and show the same ID through `errorId`.

## Don't

- Don't show stack traces or technical messages to people.
- Don't use the number alone as the content; always have a written title.
- Don't reload the page automatically without saying so first.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `400 \| 401 \| 403 \| 404 \| 408 \| 410 \| 429 \| 500 \| 502 \| 503 \| 504 \| "offline" \| "update"` | — | Picks the built-in title, description and code. |
| `code` | `ReactNode \| null` | `code of status` | Code shown large; null hides it. |
| `title / description` | `ReactNode` | `from status` | Overrides the built-in copy; description={null} hides it. |
| `primaryAction / secondaryAction` | `ReactNode` | — | Action buttons / links (Button, your router's Link). |
| `illustration` | `ReactNode` | — | Illustration in place of the built-in code / icon. |
| `errorId` | `string` | — | Error ID to send to support: selectable text + copy button. |
| `headingAs` | `"h1" \| "h2"` | `"h1"` | Element of the title. |
| `autoFocus` | `boolean` | `false` | Moves focus to the title when shown (client-side navigation). |
| `fullscreen` | `boolean` | `false` | At least as tall as the screen. |
| `children` | `ReactNode` | — | Extra content under the description: page suggestions, a search box. |
| `ref` | `Ref<HTMLDivElement>` | — | Points to the outer element. |
| `ErrorBoundary.fallback` | `ReactNode \| ({ error, reset }) => ReactNode` | — | Replaces the default page (new version + Reload, or 500 + Try again). |
| `ErrorBoundary.onError` | `(error, info) => void` | — | Called when an error is caught. |
| `ErrorBoundary.resetKeys` | `unknown[]` | — | When a value changes, the error clears and the children render again. |
| `ErrorBoundary.statusPageProps` | `StatusPageProps` | — | Passed to the default page (for example fullscreen when wrapping the whole app). |
| `isChunkLoadError(error)` | `(error: unknown) => boolean` | — | A JS file failed to load after a deploy; reloading the page is enough. |
| `statusPageCopy(status, messages?)` | `(status, messages?) => { title, description }` | — | Built-in copy of a status, for a <title> for example. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### StatusPage & ErrorBoundary

```tsx
function StatusHero() {
  return (
    <StatusPage
      status={404}
      headingAs="h2"
      primaryAction={
        <Button appearance="primary" icon={<Search20Regular />}>
          Search
        </Button>
      }
      secondaryAction={
        <Button asChild>
          <a href="#home">Home</a>
        </Button>
      }
    />
  );
}
```

### Statuses

Built-in copy per status; 500 with a copyable error ID.

```tsx
const STATUSES: StatusPageStatus[] = [401, 403, 429, 500, 503, "offline", "update"];

function StatusGallery() {
  const [status, setStatus] = useState<StatusPageStatus>(500);
  return (
    <div className="flex w-full flex-col items-center gap-2">
      <ToggleGroup
        type="single"
        size="small"
        aria-label="Status"
        value={String(status)}
        onValueChange={(v) => v && setStatus(STATUSES.find((s) => String(s) === v) ?? 500)}
        className="flex-wrap"
      >
        {STATUSES.map((s) => (
          <ToggleGroupItem key={s} value={String(s)}>
            {s === "offline" ? "Offline" : s === "update" ? "Update" : s}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <StatusPage
        status={status}
        headingAs="h2"
        errorId={status === 500 ? "7f3a-91c2" : undefined}
        primaryAction={<Button appearance="primary">{status === "update" ? "Reload" : "Try again"}</Button>}
      />
    </div>
  );
}
```

### ErrorBoundary

Press to make the child fail while rendering: the default 500 page takes its place, and Try again renders the child again.

```tsx
function Report({ broken }: { broken: boolean }) {
  if (broken) throw new Error("Report data is malformed");
  return <p className="text-body1 text-foreground-1">Revenue is up 12% this quarter.</p>;
}

function StatusBoundary() {
  const [broken, setBroken] = useState(false);
  return (
    <div className="flex w-full flex-col items-center gap-3">
      <Button onClick={() => setBroken(true)}>Break the report</Button>
      <ErrorBoundary
        // Retry renders the report again; here it works the second time.
        onError={() => setTimeout(() => setBroken(false))}
        statusPageProps={{ headingAs: "h2", className: "min-h-0 py-6" }}
      >
        <Report broken={broken} />
      </ErrorBoundary>
    </div>
  );
}
```
