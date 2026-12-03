# Pagination

Pagination splits long content into pages and lets people move between them quickly.

- Category: Navigation
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/pagination

Always shows the first page, the last page and siblingCount pages around the current one; the rest collapse into “…”. The current page has a brand tint background and aria-current="page". Works controlled (page / onPageChange) or uncontrolled (defaultPage).

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Pagination } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Pagination } from "@/components/ui";
```

## Do

- Place Pagination right below the list or table it controls.
- Keep it in a fixed position so people can click repeatedly without moving the mouse.

## Don't

- Don't use it for continuous content (feeds). Consider loading more items instead.
- Don't show Pagination when there is only one page.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `page / defaultPage` | `number` | `— / 1` | Current page, starting at 1. |
| `pageCount` | `number` | — | Required. Total number of pages. |
| `onPageChange` | `(page: number) => void` | — | Called when another page is selected. |
| `siblingCount` | `number` | `1` | Pages shown on each side of the current page. |
| `size` | `"small" \| "medium"` | `"medium"` | Buttons 24 / 32px. |
| `showLabels` | `boolean` | `true` | Shows the “Previous” / “Next” labels. |
| `disabled` | `boolean` | — | Disables the whole control. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Pagination

```tsx
<Pagination pageCount={10} defaultPage={4} />
```

### Controlled

```tsx
const [page, setPage] = useState(1);

<div className="flex flex-col items-center gap-2">
  <Pagination page={page} pageCount={20} onPageChange={setPage} />
  <span className="text-caption1 text-foreground-3">Page {page} of 20</span>
</div>
```

### siblingCount & few pages

siblingCount={2} shows more pages on each side; with few pages, every page is shown.

```tsx
<div className="flex flex-col items-center gap-3">
  <Pagination pageCount={50} defaultPage={25} siblingCount={2} />
  <Pagination pageCount={5} defaultPage={2} />
</div>
```

### Small, icons only

size="small" and showLabels={false} for compact data tables.

```tsx
<Pagination size="small" showLabels={false} pageCount={12} defaultPage={6} />
```
