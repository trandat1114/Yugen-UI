# Autocomplete

Autocomplete is a search box with suggestions: type to filter, pick a suggestion to fill it, or press Enter to search the raw query.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/autocomplete

Unlike Combobox (one value from a fixed list), the value of Autocomplete is free text and the suggestions only help fill it in. It filters ignoring diacritics (“xoai” finds “Xoài”), highlights matches, groups suggestions (recent searches, people, documents…), shows a loading state that follows Wait UX and announces the number of suggestions to screen readers. Keyboard: ↓/↑ move through suggestions, Enter picks one or searches, Esc closes the list (press again to clear the input).

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Autocomplete } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Autocomplete } from "@/components/ui";
```

## Do

- Use it for search boxes with suggestions; use Combobox when people must pick exactly one value.
- Limit the number of suggestions (maxSuggestions) and group them when there are several kinds of results.
- Debounce and cancel stale requests when calling an API.

## Don't

- Don't fill the first suggestion into the input while people are typing.
- Don't hide the Enter action: people must be able to search with their exact query.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `suggestions` | `(string \| AutocompleteSuggestion)[]` | — | Suggestions: value, label, description, icon, group, disabled. |
| `filter` | `boolean \| (s, query) => boolean` | `true` | Filters ignoring diacritics; false when the server has already filtered. |
| `onSelect` | `(s: AutocompleteSuggestion) => void` | — | Called when a suggestion is picked. |
| `onSubmit` | `(query: string) => void` | — | Called on Enter when no suggestion is active. |
| `loading` | `boolean` | `false` | Suggestions are loading; the spinner appears after 300ms. |
| `noResultsText` | `ReactNode \| null` | `"No matching suggestions"` | Shown when no suggestions match; null closes the list instead. The old name emptyMessage is deprecated (removed in 1.0). |
| `maxSuggestions` | `number` | `8` | Maximum number of suggestions. |
| `minChars` | `number` | `1` | Characters needed before the list opens; 0 = open on focus. |
| `highlight` | `boolean` | `true` | Highlights the matching part. |
| `listLabel` | `string` | `"Search suggestions"` | aria-label of the list. |
| `value / defaultValue / onValueChange` | `string / (v: string) => void` | — | Query (controlled / uncontrolled). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Autocomplete

```tsx
const PAGES = ["Button", "Combobox", "DataGrid", "DatePicker", "Dialog", "Drawer", "Sheet", "Tabs", "Theme Designer", "Toast"];

function AutocompleteHero() {
  const [query, setQuery] = useState("");
  return (
    <Autocomplete
      aria-label="Search docs"
      placeholder="Search components…"
      suggestions={PAGES}
      value={query}
      onValueChange={setQuery}
      onSelect={(s) => toast({ title: `Open ${s.value}` })}
      onSubmit={(q) => toast({ title: `Search “${q}”` })}
      rootClassName="w-80"
    />
  );
}
```

### Groups, icons & recent searches

minChars={0} opens the recent searches as soon as the input gets focus; suggestions can be disabled.

```tsx
const RECENT: AutocompleteSuggestion[] = [
  { value: "september invoices", group: "Recent searches", icon: <Clock20Regular /> },
  { value: "Maria Garcia", group: "Recent searches", icon: <Clock20Regular /> },
];
const ENTITIES: AutocompleteSuggestion[] = [
  { value: "Maria Garcia", description: "Accountant · Main office", group: "People", icon: <People20Regular /> },
  { value: "Sam Lee", description: "Engineer · Kyoto office", group: "People", icon: <People20Regular /> },
  { value: "Invoice INV-2026-091", description: "$12,400.00 · paid", group: "Documents", icon: <DocumentText20Regular /> },
  { value: "Office lease", description: "Expires Dec 31", group: "Documents", icon: <DocumentText20Regular /> },
  { value: "Q3 report (archived)", description: "Read-only", group: "Documents", icon: <DocumentText20Regular />, disabled: true },
];

function AutocompleteGroups() {
  const [query, setQuery] = useState("");
  return (
    <Autocomplete
      aria-label="Search people or documents"
      placeholder="Search people, documents…"
      minChars={0}
      suggestions={query.trim() ? ENTITIES : RECENT}
      value={query}
      onValueChange={setQuery}
      rootClassName="w-80"
    />
  );
}
```

### Suggestions from a server

filter={false} when the server has already filtered; loading shows a spinner if the wait passes 300ms.

```tsx
const CITIES = ["Hakodate", "Hamamatsu", "Himeji", "Hiroshima", "Kanazawa", "Kobe", "Kyoto", "Nagoya", "Nara", "Osaka"];

function AutocompleteAsync() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const search = (q: string) => {
    setQuery(q);
    setLoading(true);
    // Fakes a 600ms API call. In a real app, debounce and cancel the previous request.
    window.setTimeout(() => {
      const needle = q.trim().toLowerCase();
      setResults(CITIES.filter((c) => c.toLowerCase().startsWith(needle)));
      setLoading(false);
    }, 600);
  };

  return (
    <Autocomplete
      aria-label="City"
      placeholder="Type a city name…"
      suggestions={results}
      filter={false}
      loading={loading}
      value={query}
      onValueChange={search}
      noResultsText="No cities found"
      rootClassName="w-80"
    />
  );
}
```
