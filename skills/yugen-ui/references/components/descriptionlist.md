# DescriptionList

DescriptionList shows label / value pairs: order details, a profile, a summary of settings.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/descriptionlist

DescriptionList is a `<dl>`; each DescriptionItem is a `<dt>` and a `<dd>`. columns is the maximum number of columns: narrow containers drop columns without breakpoints. The inline layout puts label and value on one row; valueAlign end pushes values to the end of the row for totals. copyable adds a button that copies the value, and screen readers hear the item's label with it.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { DescriptionList, DescriptionItem } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { DescriptionList, DescriptionItem } from "@/components/ui";
```

## Do

- Keep labels short, in sentence case, without a colon.
- Turn on copyable for values people copy: order numbers, email addresses, API keys.
- Use fullWidth for long values (addresses, notes) when there are several columns.

## Don't

- Don't use DescriptionList for many rows with the same columns. Use Table.
- Don't leave a value empty; write “None yet” or a dash with an explanation.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `1 \| 2 \| 3 \| 4` | `1` | Maximum number of columns; narrow containers drop columns. |
| `layout` | `"stacked" \| "inline"` | `"stacked"` | Label above the value, or on the same row. |
| `divided` | `boolean` | `false` | Line above every item. |
| `valueAlign` | `"start" \| "end"` | `"start"` | end: values at the end of the row (inline layout). |
| `DescriptionItem.label` | `ReactNode` | — | Label (<dt>). |
| `DescriptionItem.children` | `ReactNode` | — | Value (<dd>). |
| `DescriptionItem.copyable` | `boolean \| string` | — | Copy button: true copies the shown text, a string copies that string. |
| `DescriptionItem.fullWidth` | `boolean` | — | Spans the whole row when there are several columns. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### DescriptionList

```tsx
<DescriptionList columns={2} className="w-full max-w-xl">
  <DescriptionItem label="Order ID" copyable>
    ORD-2041
  </DescriptionItem>
  <DescriptionItem label="Order date">Oct 27, 2026, 9:10 AM</DescriptionItem>
  <DescriptionItem label="Customer">Maria Garcia</DescriptionItem>
  <DescriptionItem label="Email" copyable="maria.garcia@example.com">
    <a className="text-link hover:underline" href="mailto:maria.garcia@example.com">maria.garcia@example.com</a>
  </DescriptionItem>
  <DescriptionItem label="Shipping address" fullWidth>
    400 Market Street, Suite 12, San Francisco, CA 94105
  </DescriptionItem>
</DescriptionList>
```

### Inline & divided

Label and value on one row with a line between items, for profile and settings pages.

```tsx
<DescriptionList layout="inline" divided className="w-full max-w-lg">
  <DescriptionItem label="Name">Sam Lee</DescriptionItem>
  <DescriptionItem label="Role">Admin</DescriptionItem>
  <DescriptionItem label="Time zone">(UTC+09:00) Osaka, Sapporo, Tokyo</DescriptionItem>
  <DescriptionItem label="API key" copyable>
    <span className="font-mono">yg_live_51Hc…9QeD</span>
  </DescriptionItem>
</DescriptionList>
```

### Totals

valueAlign end pushes values to the end of the row; the last item is bolder through className.

```tsx
<DescriptionList layout="inline" valueAlign="end" className="w-full max-w-xs tabular-nums">
  <DescriptionItem label="Subtotal">$1,240.00</DescriptionItem>
  <DescriptionItem label="Shipping">Free</DescriptionItem>
  <DescriptionItem label="Discount">−$124.00</DescriptionItem>
  <DescriptionItem label="Total" className="border-t border-stroke-2 pt-2 font-semibold [&_dt]:text-foreground-1">
    $1,116.00
  </DescriptionItem>
</DescriptionList>
```
