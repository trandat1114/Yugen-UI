"use client";

import { useState } from "react";
import { Add20Regular, ArrowDownload20Regular, MoreHorizontal20Regular } from "@fluentui/react-icons";
import { Avatar } from "@/components/ui/Avatar/Avatar";
import { Badge } from "@/components/ui/Badge/Badge";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { Pagination } from "@/components/ui/Pagination/Pagination";
import { SearchBox } from "@/components/ui/SearchBox/SearchBox";
import { Select } from "@/components/ui/Select/Select";
import { Table, TableBody, TableCell, TableCellLayout, TableHeader, TableHeaderCell, TableRow, TableSelectionCell } from "@/components/ui/Table/Table";

type Status = "active" | "trial" | "paused";

const STATUS: Record<Status, { label: string; color: "success" | "informative" | "warning" }> = {
  active: { label: "Active", color: "success" },
  trial: { label: "Trial", color: "informative" },
  paused: { label: "Paused", color: "warning" },
};

const CUSTOMERS: { id: string; name: string; email: string; plan: string; status: Status; seats: number }[] = [
  { id: "1", name: "Emma Clarke", email: "emma@northwind.com", plan: "Team", status: "active", seats: 12 },
  { id: "2", name: "Kenji Sato", email: "kenji@contoso.com", plan: "Business", status: "active", seats: 48 },
  { id: "3", name: "Lena Fischer", email: "lena@fabrikam.com", plan: "Team", status: "trial", seats: 5 },
  { id: "4", name: "Omar Haddad", email: "omar@tailspin.com", plan: "Starter", status: "paused", seats: 2 },
  { id: "5", name: "Sofia Rossi", email: "sofia@litware.com", plan: "Business", status: "active", seats: 30 },
  { id: "6", name: "Hana Kim", email: "hana@adatum.com", plan: "Team", status: "trial", seats: 8 },
  { id: "7", name: "Lucas Martin", email: "lucas@northwind.com", plan: "Starter", status: "active", seats: 3 },
  { id: "8", name: "Priya Nair", email: "priya@contoso.com", plan: "Business", status: "paused", seats: 22 },
];

const PAGE_SIZE = 5;

export default function DataTableBlock() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | Status>("all");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);

  const q = query.trim().toLowerCase();
  const rows = CUSTOMERS.filter(
    (c) => (status === "all" || c.status === status) && (!q || c.name.toLowerCase().includes(q) || c.email.includes(q)),
  );
  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const shown = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const picked = shown.filter((c) => selected.includes(c.id)).length;
  const first = rows.length ? (current - 1) * PAGE_SIZE + 1 : 0;
  const last = rows.length ? first + shown.length - 1 : 0;

  const toggle = (id: string) => setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const togglePage = (checked: boolean) =>
    setSelected((prev) => (checked ? [...new Set([...prev, ...shown.map((c) => c.id)])] : prev.filter((id) => !shown.some((c) => c.id === id))));

  return (
    <Card size="large" className="w-full gap-4 rounded-xlarge p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-subtitle1 font-semibold">Customers</h3>
          <p className="mt-0.5 text-body1 text-foreground-3">Accounts on a paid plan or a trial.</p>
        </div>
        <div className="flex gap-2">
          <Button icon={<ArrowDownload20Regular />}>Export</Button>
          <Button appearance="primary" icon={<Add20Regular />}>
            Add customer
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SearchBox
          aria-label="Search customers"
          placeholder="Search by name or email"
          rootClassName="w-full sm:w-72"
          value={query}
          onValueChange={(v) => {
            setQuery(v);
            setPage(1);
          }}
        />
        <Select
          aria-label="Status"
          className="w-40"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value as "all" | Status);
            setPage(1);
          }}
        >
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="trial">Trial</option>
          <option value="paused">Paused</option>
        </Select>
        {selected.length > 0 && <span className="text-caption1 text-foreground-3">{`${selected.length} selected`}</span>}
      </div>

      <div className="overflow-x-auto rounded-large border border-stroke-2">
        <Table aria-label="Customers" className="min-w-160">
          <TableHeader>
            <TableRow>
              <TableSelectionCell
                checked={picked === 0 ? false : picked === shown.length ? true : "mixed"}
                onCheckedChange={togglePage}
                disabled={shown.length === 0}
                aria-label="Select all rows on this page"
              />
              <TableHeaderCell>Customer</TableHeaderCell>
              <TableHeaderCell className="w-32">Plan</TableHeaderCell>
              <TableHeaderCell className="w-32">Status</TableHeaderCell>
              <TableHeaderCell align="end" className="w-24">
                Seats
              </TableHeaderCell>
              <TableHeaderCell className="w-14">
                <span className="sr-only">Actions</span>
              </TableHeaderCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.map((c) => (
              <TableRow key={c.id} selected={selected.includes(c.id)}>
                <TableSelectionCell subtle checked={selected.includes(c.id)} onCheckedChange={() => toggle(c.id)} aria-label={`Select ${c.name}`} />
                <TableCell>
                  <TableCellLayout media={<Avatar name={c.name} size={32} color="colorful" />} description={c.email}>
                    {c.name}
                  </TableCellLayout>
                </TableCell>
                <TableCell>{c.plan}</TableCell>
                <TableCell>
                  <Badge appearance="tint" color={STATUS[c.status].color}>
                    {STATUS[c.status].label}
                  </Badge>
                </TableCell>
                <TableCell align="end" className="tabular-nums">
                  {c.seats}
                </TableCell>
                <TableCell>
                  <Button appearance="subtle" size="small" icon={<MoreHorizontal20Regular />} aria-label={`Actions for ${c.name}`} />
                </TableCell>
              </TableRow>
            ))}
            {shown.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-8 text-center text-foreground-3">
                  No customers match these filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-caption1 text-foreground-3">{`Showing ${first}–${last} of ${rows.length}`}</p>
        <Pagination aria-label="Customer pages" page={current} pageCount={pageCount} onPageChange={setPage} size="small" />
      </div>
    </Card>
  );
}
