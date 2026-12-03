# Table

Table arranges data in rows and columns so people can scan, compare and act on each record.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/table

Made up of Table, TableHeader, TableHeaderCell (sorting with aria-sort), TableBody, TableRow, TableCell, TableCellLayout, TableSelectionCell and TableCellActions. The example at the top is a complete DataTable with filtering, sorting, row selection, an action menu and pagination.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  Table, TableHeader, TableHeaderCell, TableBody, TableRow, TableCell,
  TableCellLayout, TableSelectionCell, TableCellActions,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  Table, TableHeader, TableHeaderCell, TableBody, TableRow, TableCell,
  TableCellLayout, TableSelectionCell, TableCellActions,
} from "@/components/ui";
```

## Do

- Align column headers with their data; align number columns to the end.
- Allow sorting on columns people often compare; the header shows the sort direction.
- Put row actions in a “…” Menu or in TableCellActions to keep the table compact.

## Don't

- Don't use Table for page layout.
- Don't fit too many columns on narrow screens. Wrap the table in overflow-x-auto or hide secondary columns.
- Don't show selected rows with background color alone. Always include a checkbox.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Table.size` | `"extra-small" \| "small" \| "medium"` | `"medium"` | Row height 24 / 34 / 44px. |
| `Table.sortable` | `boolean` | `false` | Turns every TableHeaderCell into a sort button. |
| `TableHeaderCell.sortDirection` | `"ascending" \| "descending"` | — | Shows the ArrowSortUp/Down icon and sets aria-sort. |
| `TableHeaderCell.sortable / onClick` | `boolean / MouseEventHandler` | — | Turns sorting on / off for one column; onClick goes on the button in the header. |
| `TableHeaderCell.align` | `"start" \| "center" \| "end"` | `"start"` | Aligns the header with the column's cells; on a sortable column the sort button follows. end for numbers, amounts and dates. |
| `TableCell.align` | `"start" \| "center" \| "end"` | — | Aligns the cell content (flips in RTL). Replaces the old HTML align attribute. |
| `TableRow.selected / appearance` | `boolean / "none" \| "neutral" \| "brand"` | — | Background state of the row. |
| `TableCellLayout.media / description / appearance / truncate` | `ReactNode / ReactNode / "primary" / boolean` | — | Cell layout: media + main content + description. |
| `TableSelectionCell.checked / onCheckedChange / subtle` | `boolean \| "mixed" / (checked) => void / boolean` | — | Row selection checkbox; inside TableHeader it becomes the select-all cell. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Table

```tsx
type Invoice = {
  id: string;
  customer: string;
  email: string;
  status: "paid" | "pending" | "failed";
  amount: number;
  date: string;
};

const invoices: Invoice[] = [
  { id: "INV-1042", customer: "Alex Chen", email: "alex.chen@contoso.com", status: "paid", amount: 2490, date: "2026-10-18" },
  { id: "INV-1041", customer: "Maria Garcia", email: "maria.garcia@contoso.com", status: "pending", amount: 1350, date: "2026-10-17" },
  { id: "INV-1040", customer: "Sam Lee", email: "sam.lee@contoso.com", status: "paid", amount: 5820, date: "2026-10-15" },
  { id: "INV-1039", customer: "Priya Patel", email: "priya.patel@contoso.com", status: "failed", amount: 760, date: "2026-10-14" },
  { id: "INV-1038", customer: "Jordan Kim", email: "jordan.kim@contoso.com", status: "paid", amount: 3150, date: "2026-10-12" },
  { id: "INV-1037", customer: "Taylor Nguyen", email: "taylor.nguyen@contoso.com", status: "pending", amount: 980, date: "2026-10-11" },
  { id: "INV-1036", customer: "Chris Novak", email: "chris.novak@contoso.com", status: "paid", amount: 4200, date: "2026-10-09" },
  { id: "INV-1035", customer: "Hana Sato", email: "hana.sato@contoso.com", status: "paid", amount: 1890, date: "2026-10-08" },
  { id: "INV-1034", customer: "Ben Carter", email: "ben.carter@contoso.com", status: "failed", amount: 640, date: "2026-10-06" },
  { id: "INV-1033", customer: "Ines Duarte", email: "ines.duarte@contoso.com", status: "pending", amount: 2750, date: "2026-10-05" },
  { id: "INV-1032", customer: "Leo Rossi", email: "leo.rossi@contoso.com", status: "paid", amount: 3600, date: "2026-10-03" },
  { id: "INV-1031", customer: "Mia Wong", email: "mia.wong@contoso.com", status: "paid", amount: 1120, date: "2026-10-01" },
];

const STATUS = {
  paid: { label: "Paid", color: "success" },
  pending: { label: "Pending", color: "warning" },
  failed: { label: "Failed", color: "danger" },
} as const;

const PAGE_SIZE = 5;
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

type SortKey = "customer" | "date" | "amount";

function DataTableDemo() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: SortKey; direction: TableSortDirection }>({ key: "date", direction: "descending" });
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(0);

  const filtered = invoices.filter((row) => row.customer.toLowerCase().includes(query.trim().toLowerCase()));
  const sorted = [...filtered].sort((a, b) => {
    const { key, direction } = sort;
    const diff = key === "amount" ? a.amount - b.amount : a[key].localeCompare(b[key], "en");
    return direction === "ascending" ? diff : -diff;
  });
  const pageCount = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const current = Math.min(page, pageCount - 1);
  const rows = sorted.slice(current * PAGE_SIZE, (current + 1) * PAGE_SIZE);
  const selectedOnPage = rows.filter((row) => selected.includes(row.id)).length;

  const toggleSort = (key: SortKey) =>
    setSort((prev) => ({ key, direction: prev.key === key && prev.direction === "ascending" ? "descending" : "ascending" }));
  const directionOf = (key: SortKey) => (sort.key === key ? sort.direction : undefined);
  const toggleRow = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const togglePage = (checked: boolean) => {
    const ids = rows.map((row) => row.id);
    setSelected((prev) => (checked ? [...new Set([...prev, ...ids])] : prev.filter((id) => !ids.includes(id))));
  };

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Input
          aria-label="Filter by customer"
          placeholder="Filter by customer…"
          contentBefore={<Search20Regular />}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(0);
          }}
          rootClassName="w-full max-w-72"
        />
        <span className="text-caption1 text-foreground-3">
          {selected.length} of {invoices.length} invoices selected
        </span>
      </div>

      <div className="overflow-x-auto rounded-xlarge border border-stroke-2">
        <Table sortable aria-label="Invoices" className="min-w-180">
          <TableHeader>
            <TableRow>
              <TableSelectionCell
                checked={selectedOnPage === 0 ? false : selectedOnPage === rows.length ? true : "mixed"}
                onCheckedChange={togglePage}
                aria-label="Select all rows on this page"
              />
              <TableHeaderCell sortDirection={directionOf("customer")} onClick={() => toggleSort("customer")}>
                Customer
              </TableHeaderCell>
              <TableHeaderCell sortable={false} className="w-36">
                Status
              </TableHeaderCell>
              <TableHeaderCell sortDirection={directionOf("date")} onClick={() => toggleSort("date")} className="w-28">
                Date
              </TableHeaderCell>
              <TableHeaderCell sortDirection={directionOf("amount")} onClick={() => toggleSort("amount")} className="w-36">
                Amount
              </TableHeaderCell>
              <TableHeaderCell sortable={false} className="w-14">
                <span className="sr-only">Actions</span>
              </TableHeaderCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id} selected={selected.includes(row.id)}>
                <TableSelectionCell
                  checked={selected.includes(row.id)}
                  onCheckedChange={() => toggleRow(row.id)}
                  aria-label={"Select " + row.id}
                />
                <TableCell>
                  <TableCellLayout truncate media={<Avatar name={row.customer} color="colorful" />} description={row.email}>
                    {row.customer}
                  </TableCellLayout>
                </TableCell>
                <TableCell>
                  <Badge appearance="tint" color={STATUS[row.status].color}>
                    {STATUS[row.status].label}
                  </Badge>
                </TableCell>
                <TableCell>{dateFormat.format(new Date(row.date))}</TableCell>
                <TableCell>{usd.format(row.amount)}</TableCell>
                <TableCell>
                  <Menu>
                    <MenuTrigger asChild>
                      <Button appearance="subtle" icon={<MoreHorizontal20Regular />} aria-label={"Actions for " + row.id} />
                    </MenuTrigger>
                    <MenuPopover align="end">
                      <MenuItem icon={<Eye20Regular />}>View details</MenuItem>
                      <MenuItem icon={<Copy20Regular />} onSelect={() => navigator.clipboard?.writeText(row.id)}>
                        Copy invoice ID
                      </MenuItem>
                      <MenuDivider />
                      <MenuItem icon={<ArrowUndo20Regular className="rtl:-scale-x-100" />} disabled={row.status !== "paid"}>
                        Refund
                      </MenuItem>
                    </MenuPopover>
                  </Menu>
                </TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="h-24 text-center text-foreground-3">
                  No matching results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-caption1 text-foreground-3">
          Page {current + 1} of {pageCount} · {sorted.length} results
        </span>
        <div className="flex gap-2">
          <Button size="small" icon={<ChevronLeft20Regular className="rtl:-scale-x-100" />} disabled={current === 0} onClick={() => setPage(current - 1)}>
            Previous
          </Button>
          <Button
            size="small"
            icon={<ChevronRight20Regular className="rtl:-scale-x-100" />}
            iconPosition="after"
            disabled={current >= pageCount - 1}
            onClick={() => setPage(current + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
```

### Basic

TableCellLayout combines an icon with the main content.

```tsx
<Table aria-label="Files" className="w-full">
  <TableHeader>
    <TableRow>
      <TableHeaderCell>File</TableHeaderCell>
      <TableHeaderCell className="w-32">Last modified</TableHeaderCell>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>
        <TableCellLayout truncate media={<Document20Regular />}>Q3 report.docx</TableCellLayout>
      </TableCell>
      <TableCell className="text-foreground-2">2 hours ago</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>
        <TableCellLayout truncate media={<Folder20Regular />}>Project docs</TableCellLayout>
      </TableCell>
      <TableCell className="text-foreground-2">Yesterday</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>
        <TableCellLayout truncate media={<DocumentPdf20Regular />}>Contract.pdf</TableCellLayout>
      </TableCell>
      <TableCell className="text-foreground-2">3 days ago</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Size

extra-small (24px) and small (34px); medium, the default, is 44px tall.

```tsx
<div className="flex w-full flex-col gap-4">
  <Table size="extra-small" aria-label="extra-small">
    <TableHeader>
      <TableRow>
        <TableHeaderCell>Name</TableHeaderCell>
        <TableHeaderCell>Role</TableHeaderCell>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>Alex Chen</TableCell>
        <TableCell>Engineer</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>Maria Garcia</TableCell>
        <TableCell>Designer</TableCell>
      </TableRow>
    </TableBody>
  </Table>
  <Table size="small" aria-label="small">
    <TableHeader>
      <TableRow>
        <TableHeaderCell>Name</TableHeaderCell>
        <TableHeaderCell>Role</TableHeaderCell>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>Alex Chen</TableCell>
        <TableCell>Engineer</TableCell>
      </TableRow>
      <TableRow>
        <TableCell>Maria Garcia</TableCell>
        <TableCell>Designer</TableCell>
      </TableRow>
    </TableBody>
  </Table>
</div>
```

### Row selection & actions

A subtle TableSelectionCell shows its checkbox only on hover; TableCellActions shows buttons when the row is hovered or focused.

```tsx
const members = [
  { id: "alex", name: "Alex Chen" },
  { id: "maria", name: "Maria Garcia" },
  { id: "sam", name: "Sam Lee" },
];

function TableSelectionDemo() {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  return (
    <Table aria-label="Members" className="w-full">
      <TableHeader>
        <TableRow>
          <TableSelectionCell
            checked={selected.length === 0 ? false : selected.length === members.length ? true : "mixed"}
            onCheckedChange={(checked) => setSelected(checked ? members.map((m) => m.id) : [])}
          />
          <TableHeaderCell>Member</TableHeaderCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((m) => (
          <TableRow key={m.id} selected={selected.includes(m.id)}>
            <TableSelectionCell subtle checked={selected.includes(m.id)} onCheckedChange={() => toggle(m.id)} aria-label={"Select " + m.name} />
            <TableCell>
              <TableCellLayout media={<Avatar name={m.name} size={24} color="colorful" />}>{m.name}</TableCellLayout>
              <TableCellActions>
                <Button appearance="subtle" size="small" icon={<Edit20Regular />} aria-label={"Edit " + m.name} />
              </TableCellActions>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

### Choosing columns

Table has no column definitions: keep the set of hidden column ids in state, render cells conditionally and use DataGridColumnPicker as the column button. A hideable: false column is always shown.

```tsx
const staff = [
  { id: "alex", name: "Alex Chen", role: "Software engineer", team: "Platform" },
  { id: "maria", name: "Maria Garcia", role: "Designer", team: "Experience" },
  { id: "sam", name: "Sam Lee", role: "Product manager", team: "Growth" },
];

const staffColumns = [
  { columnId: "name", label: "Member", hideable: false },
  { columnId: "role", label: "Role" },
  { columnId: "team", label: "Team" },
];

function TableColumnsDemo() {
  const [hiddenColumns, setHiddenColumns] = useState<ReadonlySet<string>>(() => new Set(["team"]));
  const shown = (columnId: string) => !hiddenColumns.has(columnId);

  return (
    <div className="flex w-full flex-col items-end gap-2">
      <DataGridColumnPicker
        columns={staffColumns}
        hiddenColumns={hiddenColumns}
        onHiddenColumnsChange={(_, data) => setHiddenColumns(data.hiddenColumns)}
      />
      <Table aria-label="Members" className="w-full">
        <TableHeader>
          <TableRow>
            <TableHeaderCell>Member</TableHeaderCell>
            {shown("role") && <TableHeaderCell>Role</TableHeaderCell>}
            {shown("team") && <TableHeaderCell>Team</TableHeaderCell>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {staff.map((person) => (
            <TableRow key={person.id}>
              <TableCell>{person.name}</TableCell>
              {shown("role") && <TableCell>{person.role}</TableCell>}
              {shown("team") && <TableCell>{person.team}</TableCell>}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
```
