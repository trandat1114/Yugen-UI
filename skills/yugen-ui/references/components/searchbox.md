# SearchBox

SearchBox is an input dedicated to search, with a magnifier icon and a quick clear button.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/searchbox

The X button appears only when the box has content; Esc also clears it. Works controlled (value + onValueChange) or uncontrolled (defaultValue). Accepts every Input prop (label, hint, appearance, size…).

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { SearchBox } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { SearchBox } from "@/components/ui";
```

## Do

- Place the SearchBox where it's easy to see, above the content it searches.
- Update results as people type when the data set is small; debounce API calls.
- Use a placeholder that describes the search scope (“Search documents”).

## Don't

- Don't use SearchBox for regular data entry. Use Input.
- Don't clear the search text when people move to another page of results.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value / defaultValue` | `string` | — | Content (controlled / uncontrolled). |
| `onValueChange` | `(value: string) => void` | — | Called on typing, clicking X or pressing Esc. |
| `onChange` | `ChangeEventHandler` | — | Native event (also fires when the box is cleared). |
| `dismissLabel` | `string` | `"Clear search"` | aria-label of the X button. |
| `contentBefore / contentAfter` | `ReactNode` | — | Replaces the magnifier icon / adds content after the X button. |
| `appearance, size, label, hint, rootClassName…` | `InputProps` | — | Inherited from Input. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### SearchBox

```tsx
<SearchBox placeholder="Search the docs" rootClassName="w-72" />
```

### Filter a list (controlled)

Results sit in a list panel with a count, highlighted matches (diacritics are ignored: “xoai” finds “Xoài”) and an empty state. onValueChange also runs when X or Esc clears the box.

```tsx
const FRUITS = [
  { name: "Xoài cát Hoà Lộc", origin: "Tiền Giang" },
  { name: "Sầu riêng Ri6", origin: "Bến Tre" },
  { name: "Măng cụt", origin: "Lái Thiêu" },
  { name: "Chôm chôm Java", origin: "Vĩnh Long" },
  { name: "Thanh long ruột đỏ", origin: "Bình Thuận" },
  { name: "Vú sữa Lò Rèn", origin: "Tiền Giang" },
];

function FruitFilterDemo() {
  const [query, setQuery] = useState("");
  const results = FRUITS.filter((f) => normalizeSearchText(f.name).includes(normalizeSearchText(query.trim())));

  return (
    <div className="w-80 overflow-hidden rounded-xlarge border border-stroke-2 bg-background-1 shadow-4">
      <div className="flex flex-col gap-1 border-b border-stroke-2 p-3">
        <SearchBox aria-label="Search fruit" aria-controls="fruit-results" value={query} onValueChange={setQuery} />
        <p aria-live="polite" className="text-caption1 text-foreground-3">
          {results.length} / {FRUITS.length} fruits
        </p>
      </div>
      {results.length > 0 ? (
        <List id="fruit-results" aria-label="Results" className="divide-y divide-stroke-3">
          {results.map((f) => (
            <ListItem
              key={f.name}
              media={<Avatar name={f.name} size={32} color="colorful" />}
              title={<HighlightMatch text={f.name} query={query} />}
              description={f.origin}
              className="px-3"
            />
          ))}
        </List>
      ) : (
        <p id="fruit-results" className="px-3 py-5 text-center text-body1 text-foreground-3">
          No fruit matches “{query}”.
        </p>
      )}
    </div>
  );
}
```

### Appearance

outline (default), underline, filled-darker, filled-lighter.

```tsx
<div className="grid w-72 gap-3 rounded-xlarge bg-background-1 p-4">
  <SearchBox aria-label="Outline" placeholder="Outline" />
  <SearchBox appearance="underline" aria-label="Underline" placeholder="Underline" />
  <SearchBox appearance="filled-darker" aria-label="Filled darker" placeholder="Filled darker" />
  <SearchBox appearance="filled-lighter" aria-label="Filled lighter" placeholder="Filled lighter" />
</div>
```

### Size & disabled

small, medium, large; the icon is 16 / 20 / 24px.

```tsx
<SearchBox size="small" aria-label="Small" defaultValue="Small" rootClassName="w-48" />
<SearchBox aria-label="Medium" defaultValue="Medium" rootClassName="w-48" />
<SearchBox size="large" aria-label="Large" defaultValue="Large" rootClassName="w-48" />
<SearchBox disabled aria-label="Disabled" rootClassName="w-48" />
```
