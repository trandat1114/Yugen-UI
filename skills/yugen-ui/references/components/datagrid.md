# DataGrid

DataGrid is an interactive data grid: sorting, row selection, resizable columns and virtualization for tens of thousands of rows.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/datagrid

The equivalent of Fluent 2's DataGrid. Define columns with createColumn<T>() (label, renderCell, compare, width…) and pass items + getRowId. The grid has role="grid" with correct aria-rowcount / aria-rowindex even when virtualized, and a single tab stop (roving tabindex): the arrow keys move cell by cell (left / right swap in RTL), plus Home / End, Ctrl + Home / End and PageUp / PageDown. Space selects a row; Shift + arrow or Shift + click selects a range. People choose which columns to show, and their order, with DataGridColumnPicker (hiddenColumns, columnOrder). The header is sticky. loading shows a skeleton following Wait UX (useSpinDelay), and a grid with no rows shows Empty. The logic is reusable through useDataGridSort, useDataGridSelection, useDataGridColumnVisibility and the pure functions sortItems, getVisibleColumns and getOrderedColumns.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  DataGrid, DataGridColumnPicker, createColumn, sortItems, getVisibleColumns, getOrderedColumns,
  useDataGridSort, useDataGridSelection, useDataGridColumnVisibility,
  type DataGridColumn, type DataGridSortState,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  DataGrid, DataGridColumnPicker, createColumn, sortItems, getVisibleColumns, getOrderedColumns,
  useDataGridSort, useDataGridSelection, useDataGridColumnVisibility,
  type DataGridColumn, type DataGridSortState,
} from "@/components/ui";
```

## Do

- Set aria-label (or aria-labelledby) on the grid, and make getRowId return a stable id, not the array index.
- Turn on virtualized for lists longer than a few hundred rows, with a fixed height and a uniform rowHeight.
- Use align="end" for number and currency columns and a fixed width for narrow columns; let the main column flex.

## Don't

- Don't put several buttons in each cell, since each one is a tab stop. Group them in an actions Menu.
- Don't use DataGrid for layout or card lists. Use Table (static) or List.
- Don't show your own spinner when reloading. Use the loading prop so the loader doesn't flash for less than 300ms.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly T[]` | — | Data in its original order; T is inferred for columns and getRowId. |
| `columns` | `DataGridColumn<T>[]` | — | Created with createColumn<T>({ columnId, label?, renderHeaderCell?, renderCell, compare?, width?, minWidth?, maxWidth?, resizable?, align?, sticky?, hideable? }). label is the plain-text header and the name in DataGridColumnPicker; use renderHeaderCell when the header needs more than text. |
| `columnOrder` | `string[]` | — | Display order of the columns (column ids). Columns missing from the array come after, in columns order; unknown ids are ignored. |
| `hiddenColumns` | `ReadonlySet<string>` | — | Ids of the columns not shown. A hideable: false column is always shown; hiding every column keeps the first one. A hidden column keeps its resized width and still sorts the rows if it is the sort column; focus moves to the next column when the focused one is hidden. |
| `getRowId` | `(item: T) => string` | — | Stable row id (key, selection). |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Row height 34 / 44 / 56px. |
| `sortable` | `boolean` | `false` | Click / Enter / Space on the header of a column with compare sorts by it (the same column again reverses the direction). |
| `sortState / defaultSortState` | `{ sortColumn: string \| undefined; sortDirection: "ascending" \| "descending" }` | — | Sort state (controlled / initial). |
| `onSortChange` | `(event, state) => void` | — | Called when the sort column or direction changes. |
| `selectionMode` | `"single" \| "multiselect"` | — | Adds a selection column. Without it, rows can't be selected. |
| `selectedItems / defaultSelectedItems` | `ReadonlySet<string> / Iterable<string>` | — | Selected ids (controlled / initial). |
| `onSelectionChange` | `(event, { selectedItems: Set<string> }) => void` | — | Called when the selection changes (click, Space, Shift + arrow, select all, Ctrl + A). |
| `selectionAppearance` | `"brand" \| "neutral" \| "none"` | `"brand"` | Background of selected rows. |
| `subtleSelection` | `boolean` | `false` | Checkboxes only show on hover / focus or when the row is selected. |
| `resizableColumns` | `boolean` | `false` | Resize handle on the trailing edge of each header (mouse, touch, keyboard; double-click fits the content). |
| `columnSizingOptions` | `Record<columnId, { defaultWidth?, minWidth?, maxWidth? }>` | — | Per-column size overrides (as in Fluent). |
| `onColumnResize` | `(event, { columnId, width }) => void` | — | Called when a column width changes. Nothing is saved by default. |
| `virtualized` | `boolean` | `false` | Renders only the rows in the viewport; aria-rowcount / aria-rowindex still reflect the real total. |
| `rowHeight` | `number` | — | Row height (px); defaults to the value for size. |
| `height` | `number \| string` | — | Height of the scroll container. virtualized without it → 400px (h-100). |
| `overscan` | `number` | `6` | Extra rows rendered above / below the viewport. |
| `focusMode` | `"cell" \| "row"` | `"cell"` | Arrow keys move by cell or by row. |
| `loading` | `boolean` | `false` | Skeleton after 300ms, kept for at least 500ms (useSpinDelay); aria-busy on the grid. |
| `empty` | `ReactNode` | — | Content when there are no rows; defaults to an Empty reading “No data”. |
| `DataGridColumnPicker.columns` | `DataGridColumn<T>[] \| { columnId, label?, hideable? }[]` | — | The same column array passed to DataGrid; for Table, an array of { columnId, label }. The menu shows label. |
| `DataGridColumnPicker.hiddenColumns` | `ReadonlySet<string>` | — | Ids of the hidden columns, the same value passed to DataGrid. |
| `DataGridColumnPicker.onHiddenColumnsChange` | `(event, { hiddenColumns: Set<string> }) => void` | — | Called when a column is checked / unchecked or Show all columns is chosen. Ids of columns that are not in columns right now are kept, so they can be saved. |
| `DataGridColumnPicker.columnOrder` | `string[]` | — | Column order, the same value passed to DataGrid. |
| `DataGridColumnPicker.onColumnOrderChange` | `(event, { columnOrder: string[] }) => void` | — | When set, menu items can be dragged (or moved with Alt + ↑ ↓) to change the column order. Also called during the drag so the grid follows. |
| `DataGridColumnPicker.sortState` | `DataGridSortState` | — | The sorted column shows an arrow in the menu, even while hidden. |
| `DataGridColumnPicker.align` | `"start" \| "center" \| "end"` | `"end"` | Menu alignment relative to the button. Inside a Toolbar, the button takes the Toolbar size and the subtle appearance. |
| `DataGridColumnPicker.compact` | `boolean` | `false` | The button shows only the icon and the number of hidden columns. The label (children or "Columns") stays the button's name for screen readers and voice control. |
| `DataGridColumnPicker.mode` | `"menu" \| "auto" \| "sheet"` | `"menu"` | auto: a menu when the viewport is at least breakpoint wide, a bottom sheet below that. sheet: always a Sheet (a side panel on wide screens). In the sheet, columns are reordered with a handle. |
| `DataGridColumnPicker.breakpoint` | `"lg" \| "xl" \| "2xl" \| "3xl" \| "4xl" \| "5xl"` | `"3xl"` | Minimum viewport width for the menu, the same tokens as Sheet: 3xl = 48rem (768px). |
| `DataGridColumnPicker.resettable` | `boolean \| { hiddenColumns?: Iterable<string>; columnOrder?: string[] }` | — | Adds a "Reset columns" item (disabled when nothing changed). true: every column shown, in columns order; an object: the table's default view. |
| `useDataGridSort / useDataGridSelection / useDataGridColumnVisibility / sortItems / getVisibleColumns / getOrderedColumns` | `hook / hook / hook / (items, columns, sortState) => T[] / (columns, hiddenColumns) => columns / (columns, columnOrder) => columns` | — | Logic you can use on its own, for example for server-side sorting, to drive the selection from a toolbar, or to build your own column picker. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### DataGrid

```tsx
type Order = {
  id: string;
  customer: string;
  email: string;
  status: "paid" | "pending" | "failed";
  amount: number;
  date: string;
};

const CUSTOMERS = [
  "Alex Chen", "Maria Garcia", "Sam Lee", "Priya Patel", "Jordan Kim",
  "Taylor Nguyen", "Chris Novak", "Hana Sato", "Ben Carter", "Ines Duarte",
];
const STATUSES = ["paid", "pending", "paid", "failed", "paid"] as const;

/** Deterministic data (no random): the same result on every render and on the server. */
function makeOrders(count: number): Order[] {
  return Array.from({ length: count }, (_, i) => {
    const customer = CUSTOMERS[(i * 7) % CUSTOMERS.length];
    return {
      id: "ORD-" + String(10001 + i),
      customer,
      email: customer.toLowerCase().replace(" ", ".") + "@contoso.com",
      status: STATUSES[(i * 3) % STATUSES.length],
      amount: 150 + ((i * 7919) % 97) * 65,
      date: "2026-" + String(1 + (i % 12)).padStart(2, "0") + "-" + String(1 + ((i * 11) % 28)).padStart(2, "0"),
    };
  });
}

const ORDERS = makeOrders(20);

const STATUS = {
  paid: { label: "Paid", color: "success" },
  pending: { label: "Pending", color: "warning" },
  failed: { label: "Failed", color: "danger" },
} as const;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

const orderColumns = [
  createColumn<Order>({
    columnId: "customer",
    label: "Customer",
    hideable: false,
    renderCell: (order) => (
      <TableCellLayout truncate media={<Avatar name={order.customer} size={24} color="colorful" />}>
        {order.customer}
      </TableCellLayout>
    ),
    compare: (a, b) => a.customer.localeCompare(b.customer, "en"),
    minWidth: 160,
  }),
  createColumn<Order>({
    columnId: "id",
    label: "Order ID",
    renderCell: (order) => order.id,
    compare: (a, b) => a.id.localeCompare(b.id),
    width: 104,
  }),
  createColumn<Order>({
    columnId: "status",
    label: "Status",
    renderCell: (order) => (
      <Badge appearance="tint" color={STATUS[order.status].color}>
        {STATUS[order.status].label}
      </Badge>
    ),
    compare: (a, b) => a.status.localeCompare(b.status),
    width: 140,
  }),
  createColumn<Order>({
    columnId: "date",
    label: "Date",
    renderCell: (order) => dateFormat.format(new Date(order.date)),
    compare: (a, b) => a.date.localeCompare(b.date),
    width: 112,
  }),
  createColumn<Order>({
    columnId: "amount",
    label: "Amount",
    renderCell: (order) => usd.format(order.amount),
    compare: (a, b) => a.amount - b.amount,
    width: 130,
    align: "end",
  }),
];

function HeroDemo() {
  return (
    <DataGrid
      aria-label="Orders"
      items={ORDERS}
      columns={orderColumns}
      getRowId={(order) => order.id}
      sortable
      defaultSortState={{ sortColumn: "date", sortDirection: "descending" }}
      selectionMode="multiselect"
      resizableColumns
      height={360}
      className="rounded-xlarge border border-stroke-2"
    />
  );
}
```

### Sorting (controlled)

Only columns with compare can be sorted. Sorting is stable, aria-sort is set on the header, and the icon comes with text for screen readers.

Shared setup used by the example:

```tsx
type Order = {
  id: string;
  customer: string;
  email: string;
  status: "paid" | "pending" | "failed";
  amount: number;
  date: string;
};

const CUSTOMERS = [
  "Alex Chen", "Maria Garcia", "Sam Lee", "Priya Patel", "Jordan Kim",
  "Taylor Nguyen", "Chris Novak", "Hana Sato", "Ben Carter", "Ines Duarte",
];
const STATUSES = ["paid", "pending", "paid", "failed", "paid"] as const;

/** Deterministic data (no random): the same result on every render and on the server. */
function makeOrders(count: number): Order[] {
  return Array.from({ length: count }, (_, i) => {
    const customer = CUSTOMERS[(i * 7) % CUSTOMERS.length];
    return {
      id: "ORD-" + String(10001 + i),
      customer,
      email: customer.toLowerCase().replace(" ", ".") + "@contoso.com",
      status: STATUSES[(i * 3) % STATUSES.length],
      amount: 150 + ((i * 7919) % 97) * 65,
      date: "2026-" + String(1 + (i % 12)).padStart(2, "0") + "-" + String(1 + ((i * 11) % 28)).padStart(2, "0"),
    };
  });
}

const ORDERS = makeOrders(20);

const STATUS = {
  paid: { label: "Paid", color: "success" },
  pending: { label: "Pending", color: "warning" },
  failed: { label: "Failed", color: "danger" },
} as const;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

const orderColumns = [
  createColumn<Order>({
    columnId: "customer",
    label: "Customer",
    hideable: false,
    renderCell: (order) => (
      <TableCellLayout truncate media={<Avatar name={order.customer} size={24} color="colorful" />}>
        {order.customer}
      </TableCellLayout>
    ),
    compare: (a, b) => a.customer.localeCompare(b.customer, "en"),
    minWidth: 160,
  }),
  createColumn<Order>({
    columnId: "id",
    label: "Order ID",
    renderCell: (order) => order.id,
    compare: (a, b) => a.id.localeCompare(b.id),
    width: 104,
  }),
  createColumn<Order>({
    columnId: "status",
    label: "Status",
    renderCell: (order) => (
      <Badge appearance="tint" color={STATUS[order.status].color}>
        {STATUS[order.status].label}
      </Badge>
    ),
    compare: (a, b) => a.status.localeCompare(b.status),
    width: 140,
  }),
  createColumn<Order>({
    columnId: "date",
    label: "Date",
    renderCell: (order) => dateFormat.format(new Date(order.date)),
    compare: (a, b) => a.date.localeCompare(b.date),
    width: 112,
  }),
  createColumn<Order>({
    columnId: "amount",
    label: "Amount",
    renderCell: (order) => usd.format(order.amount),
    compare: (a, b) => a.amount - b.amount,
    width: 130,
    align: "end",
  }),
];
```

```tsx
function SortDemo() {
  const [sortState, setSortState] = useState<DataGridSortState>({ sortColumn: "amount", sortDirection: "descending" });

  return (
    <div className="flex w-full flex-col gap-2">
      <span className="text-caption1 text-foreground-3">
        Sorted by: {sortState.sortColumn} · {sortState.sortDirection}
      </span>
      <DataGrid
        aria-label="Sorted orders"
        items={ORDERS.slice(0, 6)}
        columns={orderColumns}
        getRowId={(order) => order.id}
        sortable
        sortState={sortState}
        onSortChange={(_, next) => setSortState(next)}
        size="small"
        className="rounded-xlarge border border-stroke-2"
      />
    </div>
  );
}
```

### Multiple selection + toolbar

selectedItems / onSelectionChange is a Set<string> of ids. The header checkbox has an indeterminate state.

Shared setup used by the example:

```tsx
type Order = {
  id: string;
  customer: string;
  email: string;
  status: "paid" | "pending" | "failed";
  amount: number;
  date: string;
};

const CUSTOMERS = [
  "Alex Chen", "Maria Garcia", "Sam Lee", "Priya Patel", "Jordan Kim",
  "Taylor Nguyen", "Chris Novak", "Hana Sato", "Ben Carter", "Ines Duarte",
];
const STATUSES = ["paid", "pending", "paid", "failed", "paid"] as const;

/** Deterministic data (no random): the same result on every render and on the server. */
function makeOrders(count: number): Order[] {
  return Array.from({ length: count }, (_, i) => {
    const customer = CUSTOMERS[(i * 7) % CUSTOMERS.length];
    return {
      id: "ORD-" + String(10001 + i),
      customer,
      email: customer.toLowerCase().replace(" ", ".") + "@contoso.com",
      status: STATUSES[(i * 3) % STATUSES.length],
      amount: 150 + ((i * 7919) % 97) * 65,
      date: "2026-" + String(1 + (i % 12)).padStart(2, "0") + "-" + String(1 + ((i * 11) % 28)).padStart(2, "0"),
    };
  });
}

const ORDERS = makeOrders(20);

const STATUS = {
  paid: { label: "Paid", color: "success" },
  pending: { label: "Pending", color: "warning" },
  failed: { label: "Failed", color: "danger" },
} as const;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

const orderColumns = [
  createColumn<Order>({
    columnId: "customer",
    label: "Customer",
    hideable: false,
    renderCell: (order) => (
      <TableCellLayout truncate media={<Avatar name={order.customer} size={24} color="colorful" />}>
        {order.customer}
      </TableCellLayout>
    ),
    compare: (a, b) => a.customer.localeCompare(b.customer, "en"),
    minWidth: 160,
  }),
  createColumn<Order>({
    columnId: "id",
    label: "Order ID",
    renderCell: (order) => order.id,
    compare: (a, b) => a.id.localeCompare(b.id),
    width: 104,
  }),
  createColumn<Order>({
    columnId: "status",
    label: "Status",
    renderCell: (order) => (
      <Badge appearance="tint" color={STATUS[order.status].color}>
        {STATUS[order.status].label}
      </Badge>
    ),
    compare: (a, b) => a.status.localeCompare(b.status),
    width: 140,
  }),
  createColumn<Order>({
    columnId: "date",
    label: "Date",
    renderCell: (order) => dateFormat.format(new Date(order.date)),
    compare: (a, b) => a.date.localeCompare(b.date),
    width: 112,
  }),
  createColumn<Order>({
    columnId: "amount",
    label: "Amount",
    renderCell: (order) => usd.format(order.amount),
    compare: (a, b) => a.amount - b.amount,
    width: 130,
    align: "end",
  }),
];
```

```tsx
function SelectionDemo() {
  const [orders, setOrders] = useState(() => ORDERS.slice(0, 8));
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set(["ORD-10002"]));

  const remove = () => {
    setOrders((prev) => prev.filter((order) => !selected.has(order.id)));
    setSelected(new Set());
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <Toolbar aria-label="Actions for selected orders" className="rounded-xlarge border border-stroke-2">
        <span role="status" className="px-2 text-body1 font-semibold">
          {selected.size} of {orders.length} selected
        </span>
        <ToolbarDivider />
        <ToolbarButton icon={<Mail20Regular />} disabled={selected.size === 0}>
          Send email
        </ToolbarButton>
        <ToolbarButton icon={<Delete20Regular />} disabled={selected.size === 0} onClick={remove}>
          Delete
        </ToolbarButton>
      </Toolbar>
      <DataGrid
        aria-label="Selectable orders"
        items={orders}
        columns={orderColumns.slice(0, 3)}
        getRowId={(order) => order.id}
        selectionMode="multiselect"
        selectedItems={selected}
        onSelectionChange={(_, data) => setSelected(data.selectedItems)}
        size="small"
        className="rounded-xlarge border border-stroke-2"
      />
    </div>
  );
}
```

### Choosing and ordering columns

DataGridColumnPicker and DataGrid share hiddenColumns and columnOrder, both saved to localStorage. The menu stays open while you check columns; the hideable: false column (Customer) and the last visible column can't be unchecked. Drag an item in the menu (or press Alt + ↑ ↓) to change the column order; the grid follows right away. Hiding the sorted column keeps the row order, and the menu still shows the arrow on that column.

Shared setup used by the example:

```tsx
type Order = {
  id: string;
  customer: string;
  email: string;
  status: "paid" | "pending" | "failed";
  amount: number;
  date: string;
};

const CUSTOMERS = [
  "Alex Chen", "Maria Garcia", "Sam Lee", "Priya Patel", "Jordan Kim",
  "Taylor Nguyen", "Chris Novak", "Hana Sato", "Ben Carter", "Ines Duarte",
];
const STATUSES = ["paid", "pending", "paid", "failed", "paid"] as const;

/** Deterministic data (no random): the same result on every render and on the server. */
function makeOrders(count: number): Order[] {
  return Array.from({ length: count }, (_, i) => {
    const customer = CUSTOMERS[(i * 7) % CUSTOMERS.length];
    return {
      id: "ORD-" + String(10001 + i),
      customer,
      email: customer.toLowerCase().replace(" ", ".") + "@contoso.com",
      status: STATUSES[(i * 3) % STATUSES.length],
      amount: 150 + ((i * 7919) % 97) * 65,
      date: "2026-" + String(1 + (i % 12)).padStart(2, "0") + "-" + String(1 + ((i * 11) % 28)).padStart(2, "0"),
    };
  });
}

const ORDERS = makeOrders(20);

const STATUS = {
  paid: { label: "Paid", color: "success" },
  pending: { label: "Pending", color: "warning" },
  failed: { label: "Failed", color: "danger" },
} as const;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

const orderColumns = [
  createColumn<Order>({
    columnId: "customer",
    label: "Customer",
    hideable: false,
    renderCell: (order) => (
      <TableCellLayout truncate media={<Avatar name={order.customer} size={24} color="colorful" />}>
        {order.customer}
      </TableCellLayout>
    ),
    compare: (a, b) => a.customer.localeCompare(b.customer, "en"),
    minWidth: 160,
  }),
  createColumn<Order>({
    columnId: "id",
    label: "Order ID",
    renderCell: (order) => order.id,
    compare: (a, b) => a.id.localeCompare(b.id),
    width: 104,
  }),
  createColumn<Order>({
    columnId: "status",
    label: "Status",
    renderCell: (order) => (
      <Badge appearance="tint" color={STATUS[order.status].color}>
        {STATUS[order.status].label}
      </Badge>
    ),
    compare: (a, b) => a.status.localeCompare(b.status),
    width: 140,
  }),
  createColumn<Order>({
    columnId: "date",
    label: "Date",
    renderCell: (order) => dateFormat.format(new Date(order.date)),
    compare: (a, b) => a.date.localeCompare(b.date),
    width: 112,
  }),
  createColumn<Order>({
    columnId: "amount",
    label: "Amount",
    renderCell: (order) => usd.format(order.amount),
    compare: (a, b) => a.amount - b.amount,
    width: 130,
    align: "end",
  }),
];
```

```tsx
function load<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable (private mode, quota exceeded): the choice still works for this session.
  }
}

function ColumnsDemo() {
  const [hiddenColumns, setHiddenColumns] = useState<ReadonlySet<string>>(() => new Set(load("orders.hiddenColumns", ["id"])));
  const [columnOrder, setColumnOrder] = useState<string[]>(() => load("orders.columnOrder", []));
  const [sortState, setSortState] = useState<DataGridSortState>({ sortColumn: "date", sortDirection: "descending" });

  return (
    <div className="flex w-full flex-col gap-2">
      <Toolbar aria-label="Orders table" className="justify-end px-0">
        <DataGridColumnPicker
          columns={orderColumns}
          hiddenColumns={hiddenColumns}
          onHiddenColumnsChange={(_, data) => {
            setHiddenColumns(data.hiddenColumns);
            save("orders.hiddenColumns", [...data.hiddenColumns]);
          }}
          columnOrder={columnOrder}
          onColumnOrderChange={(_, data) => {
            setColumnOrder(data.columnOrder);
            save("orders.columnOrder", data.columnOrder);
          }}
          sortState={sortState}
        />
      </Toolbar>
      <DataGrid
        aria-label="Orders with chosen columns"
        items={ORDERS.slice(0, 6)}
        columns={orderColumns}
        getRowId={(order) => order.id}
        hiddenColumns={hiddenColumns}
        columnOrder={columnOrder}
        sortable
        sortState={sortState}
        onSortChange={(_, next) => setSortState(next)}
        size="small"
        className="rounded-xlarge border border-stroke-2"
      />
    </div>
  );
}
```

### Column picker for dense tables

compact: the button shows only the icon and the number of hidden columns; its label is still the button's name (give each table its own name when a page has several). mode="auto": a menu when the viewport is 768px or wider (breakpoint "3xl"), a bottom sheet below that, with one 44px row per column and a handle to reorder (drag, or Space then ↑ ↓). resettable brings back the table's default view (here: Email hidden, original order). The hideable: false column (Customer) shows a lock, still takes focus and is described as "Always shown". Make the window narrower than 768px to see the sheet.

Shared setup used by the example:

```tsx
type Order = {
  id: string;
  customer: string;
  email: string;
  status: "paid" | "pending" | "failed";
  amount: number;
  date: string;
};

const CUSTOMERS = [
  "Alex Chen", "Maria Garcia", "Sam Lee", "Priya Patel", "Jordan Kim",
  "Taylor Nguyen", "Chris Novak", "Hana Sato", "Ben Carter", "Ines Duarte",
];
const STATUSES = ["paid", "pending", "paid", "failed", "paid"] as const;

/** Deterministic data (no random): the same result on every render and on the server. */
function makeOrders(count: number): Order[] {
  return Array.from({ length: count }, (_, i) => {
    const customer = CUSTOMERS[(i * 7) % CUSTOMERS.length];
    return {
      id: "ORD-" + String(10001 + i),
      customer,
      email: customer.toLowerCase().replace(" ", ".") + "@contoso.com",
      status: STATUSES[(i * 3) % STATUSES.length],
      amount: 150 + ((i * 7919) % 97) * 65,
      date: "2026-" + String(1 + (i % 12)).padStart(2, "0") + "-" + String(1 + ((i * 11) % 28)).padStart(2, "0"),
    };
  });
}

const ORDERS = makeOrders(20);

const STATUS = {
  paid: { label: "Paid", color: "success" },
  pending: { label: "Pending", color: "warning" },
  failed: { label: "Failed", color: "danger" },
} as const;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

const orderColumns = [
  createColumn<Order>({
    columnId: "customer",
    label: "Customer",
    hideable: false,
    renderCell: (order) => (
      <TableCellLayout truncate media={<Avatar name={order.customer} size={24} color="colorful" />}>
        {order.customer}
      </TableCellLayout>
    ),
    compare: (a, b) => a.customer.localeCompare(b.customer, "en"),
    minWidth: 160,
  }),
  createColumn<Order>({
    columnId: "id",
    label: "Order ID",
    renderCell: (order) => order.id,
    compare: (a, b) => a.id.localeCompare(b.id),
    width: 104,
  }),
  createColumn<Order>({
    columnId: "status",
    label: "Status",
    renderCell: (order) => (
      <Badge appearance="tint" color={STATUS[order.status].color}>
        {STATUS[order.status].label}
      </Badge>
    ),
    compare: (a, b) => a.status.localeCompare(b.status),
    width: 140,
  }),
  createColumn<Order>({
    columnId: "date",
    label: "Date",
    renderCell: (order) => dateFormat.format(new Date(order.date)),
    compare: (a, b) => a.date.localeCompare(b.date),
    width: 112,
  }),
  createColumn<Order>({
    columnId: "amount",
    label: "Amount",
    renderCell: (order) => usd.format(order.amount),
    compare: (a, b) => a.amount - b.amount,
    width: 130,
    align: "end",
  }),
];
```

```tsx
const denseColumns = [
  ...orderColumns,
  createColumn<Order>({ columnId: "email", label: "Email", renderCell: (order) => order.email, minWidth: 220 }),
];

/** The table's default view: what "Reset columns" brings back. */
const DEFAULT_VIEW = { hiddenColumns: ["email"] };

function DenseColumnsDemo() {
  const [hiddenColumns, setHiddenColumns] = useState<ReadonlySet<string>>(() => new Set(DEFAULT_VIEW.hiddenColumns));
  const [columnOrder, setColumnOrder] = useState<string[]>([]);

  return (
    <div className="flex w-full min-w-0 flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-body1 font-semibold">{ORDERS.length} orders</span>
        <DataGridColumnPicker
          compact
          mode="auto"
          resettable={DEFAULT_VIEW}
          size="small"
          columns={denseColumns}
          hiddenColumns={hiddenColumns}
          onHiddenColumnsChange={(_, data) => setHiddenColumns(data.hiddenColumns)}
          columnOrder={columnOrder}
          onColumnOrderChange={(_, data) => setColumnOrder(data.columnOrder)}
        >
          Order columns
        </DataGridColumnPicker>
      </div>
      <DataGrid
        aria-label="Orders, dense view"
        items={ORDERS.slice(0, 6)}
        columns={denseColumns}
        getRowId={(order) => order.id}
        hiddenColumns={hiddenColumns}
        columnOrder={columnOrder}
        size="small"
        className="rounded-xlarge border border-stroke-2"
      />
    </div>
  );
}
```

### Column resizing, pinned first column

The handle receives focus when you Tab from a header cell: ← / → ±10px, Shift ±50px, double-click to fit the content. The sticky column stays in place when scrolling horizontally.

Shared setup used by the example:

```tsx
type Order = {
  id: string;
  customer: string;
  email: string;
  status: "paid" | "pending" | "failed";
  amount: number;
  date: string;
};

const CUSTOMERS = [
  "Alex Chen", "Maria Garcia", "Sam Lee", "Priya Patel", "Jordan Kim",
  "Taylor Nguyen", "Chris Novak", "Hana Sato", "Ben Carter", "Ines Duarte",
];
const STATUSES = ["paid", "pending", "paid", "failed", "paid"] as const;

/** Deterministic data (no random): the same result on every render and on the server. */
function makeOrders(count: number): Order[] {
  return Array.from({ length: count }, (_, i) => {
    const customer = CUSTOMERS[(i * 7) % CUSTOMERS.length];
    return {
      id: "ORD-" + String(10001 + i),
      customer,
      email: customer.toLowerCase().replace(" ", ".") + "@contoso.com",
      status: STATUSES[(i * 3) % STATUSES.length],
      amount: 150 + ((i * 7919) % 97) * 65,
      date: "2026-" + String(1 + (i % 12)).padStart(2, "0") + "-" + String(1 + ((i * 11) % 28)).padStart(2, "0"),
    };
  });
}

const ORDERS = makeOrders(20);

const STATUS = {
  paid: { label: "Paid", color: "success" },
  pending: { label: "Pending", color: "warning" },
  failed: { label: "Failed", color: "danger" },
} as const;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

const orderColumns = [
  createColumn<Order>({
    columnId: "customer",
    label: "Customer",
    hideable: false,
    renderCell: (order) => (
      <TableCellLayout truncate media={<Avatar name={order.customer} size={24} color="colorful" />}>
        {order.customer}
      </TableCellLayout>
    ),
    compare: (a, b) => a.customer.localeCompare(b.customer, "en"),
    minWidth: 160,
  }),
  createColumn<Order>({
    columnId: "id",
    label: "Order ID",
    renderCell: (order) => order.id,
    compare: (a, b) => a.id.localeCompare(b.id),
    width: 104,
  }),
  createColumn<Order>({
    columnId: "status",
    label: "Status",
    renderCell: (order) => (
      <Badge appearance="tint" color={STATUS[order.status].color}>
        {STATUS[order.status].label}
      </Badge>
    ),
    compare: (a, b) => a.status.localeCompare(b.status),
    width: 140,
  }),
  createColumn<Order>({
    columnId: "date",
    label: "Date",
    renderCell: (order) => dateFormat.format(new Date(order.date)),
    compare: (a, b) => a.date.localeCompare(b.date),
    width: 112,
  }),
  createColumn<Order>({
    columnId: "amount",
    label: "Amount",
    renderCell: (order) => usd.format(order.amount),
    compare: (a, b) => a.amount - b.amount,
    width: 130,
    align: "end",
  }),
];
```

```tsx
function ResizeDemo() {
  const [last, setLast] = useState("Drag the right edge of a header, or Tab to the handle and use the arrow keys.");

  return (
    <div className="flex w-full flex-col gap-2">
      <span className="text-caption1 text-foreground-3">{last}</span>
      <DataGrid
        aria-label="Orders with resizable columns"
        items={ORDERS.slice(0, 5)}
        columns={orderColumns.map((column, i) => (i === 0 ? { ...column, sticky: "start" as const, width: 200 } : column))}
        getRowId={(order) => order.id}
        selectionMode="single"
        resizableColumns
        onColumnResize={(_, data) => setLast(`Column ${data.columnId}: ${data.width}px`)}
        className="rounded-xlarge border border-stroke-2"
      />
    </div>
  );
}
```

### Virtualizing 10,000 rows

virtualized + height: only rows in the viewport (+ overscan) are rendered. Ctrl + End scrolls to the last row and focuses it.

Shared setup used by the example:

```tsx
type Order = {
  id: string;
  customer: string;
  email: string;
  status: "paid" | "pending" | "failed";
  amount: number;
  date: string;
};

const CUSTOMERS = [
  "Alex Chen", "Maria Garcia", "Sam Lee", "Priya Patel", "Jordan Kim",
  "Taylor Nguyen", "Chris Novak", "Hana Sato", "Ben Carter", "Ines Duarte",
];
const STATUSES = ["paid", "pending", "paid", "failed", "paid"] as const;

/** Deterministic data (no random): the same result on every render and on the server. */
function makeOrders(count: number): Order[] {
  return Array.from({ length: count }, (_, i) => {
    const customer = CUSTOMERS[(i * 7) % CUSTOMERS.length];
    return {
      id: "ORD-" + String(10001 + i),
      customer,
      email: customer.toLowerCase().replace(" ", ".") + "@contoso.com",
      status: STATUSES[(i * 3) % STATUSES.length],
      amount: 150 + ((i * 7919) % 97) * 65,
      date: "2026-" + String(1 + (i % 12)).padStart(2, "0") + "-" + String(1 + ((i * 11) % 28)).padStart(2, "0"),
    };
  });
}

const ORDERS = makeOrders(20);

const STATUS = {
  paid: { label: "Paid", color: "success" },
  pending: { label: "Pending", color: "warning" },
  failed: { label: "Failed", color: "danger" },
} as const;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

const orderColumns = [
  createColumn<Order>({
    columnId: "customer",
    label: "Customer",
    hideable: false,
    renderCell: (order) => (
      <TableCellLayout truncate media={<Avatar name={order.customer} size={24} color="colorful" />}>
        {order.customer}
      </TableCellLayout>
    ),
    compare: (a, b) => a.customer.localeCompare(b.customer, "en"),
    minWidth: 160,
  }),
  createColumn<Order>({
    columnId: "id",
    label: "Order ID",
    renderCell: (order) => order.id,
    compare: (a, b) => a.id.localeCompare(b.id),
    width: 104,
  }),
  createColumn<Order>({
    columnId: "status",
    label: "Status",
    renderCell: (order) => (
      <Badge appearance="tint" color={STATUS[order.status].color}>
        {STATUS[order.status].label}
      </Badge>
    ),
    compare: (a, b) => a.status.localeCompare(b.status),
    width: 140,
  }),
  createColumn<Order>({
    columnId: "date",
    label: "Date",
    renderCell: (order) => dateFormat.format(new Date(order.date)),
    compare: (a, b) => a.date.localeCompare(b.date),
    width: 112,
  }),
  createColumn<Order>({
    columnId: "amount",
    label: "Amount",
    renderCell: (order) => usd.format(order.amount),
    compare: (a, b) => a.amount - b.amount,
    width: 130,
    align: "end",
  }),
];
```

```tsx
const MANY_ORDERS = makeOrders(10000);

function VirtualDemo() {
  return (
    <DataGrid
      aria-label="10,000 orders"
      items={MANY_ORDERS}
      columns={orderColumns}
      getRowId={(order) => order.id}
      sortable
      selectionMode="multiselect"
      virtualized
      height={400}
      className="rounded-xlarge border border-stroke-2"
    />
  );
}
```

### Loading · empty · error

loading shows a skeleton after 300ms (kept for at least 500ms); no rows shows Empty; errors are handled by AsyncContent, with a Retry button.

Shared setup used by the example:

```tsx
type Order = {
  id: string;
  customer: string;
  email: string;
  status: "paid" | "pending" | "failed";
  amount: number;
  date: string;
};

const CUSTOMERS = [
  "Alex Chen", "Maria Garcia", "Sam Lee", "Priya Patel", "Jordan Kim",
  "Taylor Nguyen", "Chris Novak", "Hana Sato", "Ben Carter", "Ines Duarte",
];
const STATUSES = ["paid", "pending", "paid", "failed", "paid"] as const;

/** Deterministic data (no random): the same result on every render and on the server. */
function makeOrders(count: number): Order[] {
  return Array.from({ length: count }, (_, i) => {
    const customer = CUSTOMERS[(i * 7) % CUSTOMERS.length];
    return {
      id: "ORD-" + String(10001 + i),
      customer,
      email: customer.toLowerCase().replace(" ", ".") + "@contoso.com",
      status: STATUSES[(i * 3) % STATUSES.length],
      amount: 150 + ((i * 7919) % 97) * 65,
      date: "2026-" + String(1 + (i % 12)).padStart(2, "0") + "-" + String(1 + ((i * 11) % 28)).padStart(2, "0"),
    };
  });
}

const ORDERS = makeOrders(20);

const STATUS = {
  paid: { label: "Paid", color: "success" },
  pending: { label: "Pending", color: "warning" },
  failed: { label: "Failed", color: "danger" },
} as const;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

const orderColumns = [
  createColumn<Order>({
    columnId: "customer",
    label: "Customer",
    hideable: false,
    renderCell: (order) => (
      <TableCellLayout truncate media={<Avatar name={order.customer} size={24} color="colorful" />}>
        {order.customer}
      </TableCellLayout>
    ),
    compare: (a, b) => a.customer.localeCompare(b.customer, "en"),
    minWidth: 160,
  }),
  createColumn<Order>({
    columnId: "id",
    label: "Order ID",
    renderCell: (order) => order.id,
    compare: (a, b) => a.id.localeCompare(b.id),
    width: 104,
  }),
  createColumn<Order>({
    columnId: "status",
    label: "Status",
    renderCell: (order) => (
      <Badge appearance="tint" color={STATUS[order.status].color}>
        {STATUS[order.status].label}
      </Badge>
    ),
    compare: (a, b) => a.status.localeCompare(b.status),
    width: 140,
  }),
  createColumn<Order>({
    columnId: "date",
    label: "Date",
    renderCell: (order) => dateFormat.format(new Date(order.date)),
    compare: (a, b) => a.date.localeCompare(b.date),
    width: 112,
  }),
  createColumn<Order>({
    columnId: "amount",
    label: "Amount",
    renderCell: (order) => usd.format(order.amount),
    compare: (a, b) => a.amount - b.amount,
    width: 130,
    align: "end",
  }),
];
```

```tsx
type Scenario = "success" | "empty" | "error";

function StatesDemo() {
  const [scenario, setScenario] = useState<Scenario>("success");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [orders, setOrders] = useState(() => ORDERS.slice(0, 4));

  const load = (next: Scenario) =>
    new Promise<void>((resolve) => {
      setScenario(next);
      setLoading(true);
      setFailed(false);
      window.setTimeout(() => {
        setLoading(false);
        setFailed(next === "error");
        setOrders(next === "success" ? ORDERS.slice(4, 8) : []);
        resolve();
      }, 1500);
    });

  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <Button size="small" icon={<ArrowClockwise20Regular />} onClick={() => load("success")}>
          Reload
        </Button>
        <Button size="small" onClick={() => load("empty")}>
          Return empty
        </Button>
        <Button size="small" onClick={() => load("error")}>
          Simulate error
        </Button>
      </div>
      <AsyncContent status={failed ? "error" : "success"} onRetry={() => load(scenario === "error" ? "success" : scenario)}>
        <DataGrid
          aria-label="Orders from the server"
          items={orders}
          columns={orderColumns.slice(0, 3)}
          getRowId={(order) => order.id}
          loading={loading}
          size="small"
          className="rounded-xlarge border border-stroke-2"
        />
      </AsyncContent>
    </div>
  );
}
```

### RTL

Columns run right to left, ArrowLeft moves toward the end of the row, and dragging the handle left widens the column. No extra prop: the direction comes from DirectionProvider / YugenProvider.

Shared setup used by the example:

```tsx
type Order = {
  id: string;
  customer: string;
  email: string;
  status: "paid" | "pending" | "failed";
  amount: number;
  date: string;
};

const CUSTOMERS = [
  "Alex Chen", "Maria Garcia", "Sam Lee", "Priya Patel", "Jordan Kim",
  "Taylor Nguyen", "Chris Novak", "Hana Sato", "Ben Carter", "Ines Duarte",
];
const STATUSES = ["paid", "pending", "paid", "failed", "paid"] as const;

/** Deterministic data (no random): the same result on every render and on the server. */
function makeOrders(count: number): Order[] {
  return Array.from({ length: count }, (_, i) => {
    const customer = CUSTOMERS[(i * 7) % CUSTOMERS.length];
    return {
      id: "ORD-" + String(10001 + i),
      customer,
      email: customer.toLowerCase().replace(" ", ".") + "@contoso.com",
      status: STATUSES[(i * 3) % STATUSES.length],
      amount: 150 + ((i * 7919) % 97) * 65,
      date: "2026-" + String(1 + (i % 12)).padStart(2, "0") + "-" + String(1 + ((i * 11) % 28)).padStart(2, "0"),
    };
  });
}

const ORDERS = makeOrders(20);

const STATUS = {
  paid: { label: "Paid", color: "success" },
  pending: { label: "Pending", color: "warning" },
  failed: { label: "Failed", color: "danger" },
} as const;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

const orderColumns = [
  createColumn<Order>({
    columnId: "customer",
    label: "Customer",
    hideable: false,
    renderCell: (order) => (
      <TableCellLayout truncate media={<Avatar name={order.customer} size={24} color="colorful" />}>
        {order.customer}
      </TableCellLayout>
    ),
    compare: (a, b) => a.customer.localeCompare(b.customer, "en"),
    minWidth: 160,
  }),
  createColumn<Order>({
    columnId: "id",
    label: "Order ID",
    renderCell: (order) => order.id,
    compare: (a, b) => a.id.localeCompare(b.id),
    width: 104,
  }),
  createColumn<Order>({
    columnId: "status",
    label: "Status",
    renderCell: (order) => (
      <Badge appearance="tint" color={STATUS[order.status].color}>
        {STATUS[order.status].label}
      </Badge>
    ),
    compare: (a, b) => a.status.localeCompare(b.status),
    width: 140,
  }),
  createColumn<Order>({
    columnId: "date",
    label: "Date",
    renderCell: (order) => dateFormat.format(new Date(order.date)),
    compare: (a, b) => a.date.localeCompare(b.date),
    width: 112,
  }),
  createColumn<Order>({
    columnId: "amount",
    label: "Amount",
    renderCell: (order) => usd.format(order.amount),
    compare: (a, b) => a.amount - b.amount,
    width: 130,
    align: "end",
  }),
];
```

```tsx
type City = { id: string; name: string; country: string; population: number };

const CITIES: City[] = [
  { id: "cai", name: "القاهرة", country: "مصر", population: 22183 },
  { id: "riy", name: "الرياض", country: "السعودية", population: 7682 },
  { id: "dub", name: "دبي", country: "الإمارات", population: 3604 },
];

const cityColumns = [
  createColumn<City>({ columnId: "name", label: "المدينة", renderCell: (c) => c.name, compare: (a, b) => a.name.localeCompare(b.name, "ar") }),
  createColumn<City>({ columnId: "country", label: "الدولة", renderCell: (c) => c.country }),
  createColumn<City>({
    columnId: "population",
    label: "السكان (ألف)",
    renderCell: (c) => c.population.toLocaleString("ar"),
    compare: (a, b) => a.population - b.population,
    align: "end",
  }),
];

function RtlDemo() {
  return (
    <DirectionProvider dir="rtl">
      <div dir="rtl" className="w-full">
        <DataGrid
          aria-label="المدن"
          items={CITIES}
          columns={cityColumns}
          getRowId={(city) => city.id}
          sortable
          selectionMode="multiselect"
          resizableColumns
          size="small"
          className="rounded-xlarge border border-stroke-2"
        />
      </div>
    </DirectionProvider>
  );
}
```
