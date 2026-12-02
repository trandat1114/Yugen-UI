"use client";

import * as React from "react";
import { ArrowSortDown20Regular, ArrowSortUp20Regular } from "../_internal/icons";
import { cn } from "@/lib/cn";
import { Checkbox } from "../Checkbox/Checkbox";
import { useYugenMessages, useComponentDefaults, COMPACT_SIZE } from "../YugenProvider/context";
import { tableMessagesEn } from "./messages";

export { tableMessages, tableMessagesVi, tableMessagesEn, type TableMessages } from "./messages";

/** Fluent 2 Table — https://fluent2.microsoft.design/components/web/react/core/table/usage */
export type TableSize = "extra-small" | "small" | "medium";
export type TableSortDirection = "ascending" | "descending";
/** Căn nội dung ô theo chiều đọc: end cho số, tiền tệ, ngày (đảo trong RTL). */
export type TableCellAlign = "start" | "center" | "end";

interface TableContextValue {
  size: TableSize;
  sortable: boolean;
}

const TableContext = React.createContext<TableContextValue>({ size: "medium", sortable: false });
/** true khi đang nằm trong TableHeader (cell render thành `th`, hàng không có hover). */
const TableHeaderContext = React.createContext(false);

/** Chiều cao hàng 24 / 34 / 44px. */
const ROW_HEIGHT: Record<TableSize, string> = {
  "extra-small": "h-6",
  small: "h-8.5",
  medium: "h-11",
};

const ALIGN_TEXT: Record<TableCellAlign, string> = { start: "text-start", center: "text-center", end: "text-end" };
/** Nút sắp xếp trong tiêu đề: icon đi sau chữ, cả cụm theo cùng hướng căn với ô dữ liệu. */
const ALIGN_FLEX: Record<TableCellAlign, string> = { start: "justify-start", center: "justify-center", end: "justify-end" };

const TEXT: Record<TableSize, string> = {
  "extra-small": "text-caption1",
  small: "text-body1",
  medium: "text-body1",
};

/* ------------------------------------------------------------------ Table */
export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  size?: TableSize;
  /** Mọi TableHeaderCell thành nút sắp xếp (có thể tắt riêng từng cột bằng `sortable={false}`). */
  sortable?: boolean;
}

export function Table(inProps: TableProps & { ref?: React.Ref<HTMLTableElement> }) {
  const {
    size = "medium",
    sortable = false,
    className,
    ref,
    ...props
  } = useComponentDefaults("Table", inProps, COMPACT_SIZE);
  const context = React.useMemo(() => ({ size, sortable }), [size, sortable]);
  return (
    <TableContext.Provider value={context}>
      <table
        ref={ref}
        className={cn(
          "not-prose w-full table-fixed border-collapse text-start align-middle text-foreground-1 tabular-nums",
          TEXT[size],
          className,
        )}
        {...props}
      />
    </TableContext.Provider>
  );
}

/* ------------------------------------------------------------------ Sections */
export function TableHeader({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement> & { ref?: React.Ref<HTMLTableSectionElement> }) {
  return (
    <TableHeaderContext.Provider value>
      <thead ref={ref} className={className} {...props} />
    </TableHeaderContext.Provider>
  );
}

export function TableBody({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement> & { ref?: React.Ref<HTMLTableSectionElement> }) {
  return <tbody ref={ref} className={className} {...props} />;
}

/* ------------------------------------------------------------------ TableRow */
export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  /** none: hover subtle · neutral: nền xám (đang thao tác) · brand: tint brand (đang chọn). */
  appearance?: "none" | "neutral" | "brand";
  /** Hàng đang được chọn — tương đương appearance="brand". */
  selected?: boolean;
}

export function TableRow({
  appearance,
  selected = false,
  className,
  ref,
  ...props
}: TableRowProps & { ref?: React.Ref<HTMLTableRowElement> }) {
  const { size } = React.useContext(TableContext);
  const inHeader = React.useContext(TableHeaderContext);
  const look = appearance ?? (selected ? "brand" : "none");
  return (
    <tr
      ref={ref}
      data-selected={selected || undefined}
      className={cn(
        "group/row",
        ROW_HEIGHT[size],
        inHeader
          ? "border-b border-stroke-2"
          : [
              "border-b border-stroke-3 transition-colors duration-faster ease-easy-ease",
              look === "none" && "hover:bg-subtle-hover active:bg-subtle-pressed",
              look === "neutral" && "bg-subtle-pressed",
              look === "brand" && "bg-brand-background-2 hover:bg-brand-background-2-hover",
            ],
        className,
      )}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ TableHeaderCell */
export interface TableHeaderCellProps extends Omit<React.ThHTMLAttributes<HTMLTableCellElement>, "onClick" | "align"> {
  /** Ghi đè `sortable` của Table cho riêng cột này. */
  sortable?: boolean;
  /** Hướng đang sắp xếp; để trống = chưa sắp xếp theo cột này. */
  sortDirection?: TableSortDirection;
  /** Với cột sortable, gắn vào nút bên trong (bấm hoặc Enter/Space). */
  onClick?: React.MouseEventHandler<HTMLElement>;
  /** Căn tiêu đề (kể cả nút sắp xếp) cùng hướng với ô của cột. Mặc định "start". */
  align?: TableCellAlign;
}

export function TableHeaderCell({
  sortable,
  sortDirection,
  onClick,
  align = "start",
  className,
  children,
  ref,
  ...props
}: TableHeaderCellProps & { ref?: React.Ref<HTMLTableCellElement> }) {
  const ctx = React.useContext(TableContext);
  const isSortable = sortable ?? ctx.sortable;
  const SortIcon = sortDirection === "ascending" ? ArrowSortUp20Regular : ArrowSortDown20Regular;

  if (!isSortable) {
    return (
      <th
        ref={ref}
        scope="col"
        onClick={onClick}
        className={cn("relative px-2 align-middle font-semibold text-foreground-1", ALIGN_TEXT[align], className)}
        {...props}
      >
        {children}
      </th>
    );
  }

  return (
    <th
      ref={ref}
      scope="col"
      aria-sort={sortDirection ?? "none"}
      className={cn(
        "relative p-0 align-middle font-semibold text-foreground-1",
        ALIGN_TEXT[align],
        "transition-colors duration-faster ease-easy-ease hover:bg-subtle-hover active:bg-subtle-pressed",
        className,
      )}
      {...props}
    >
      <button
        type="button"
        onClick={onClick}
        className={cn("flex w-full cursor-pointer items-center gap-1 px-2 py-0.5 font-semibold", ALIGN_TEXT[align], ALIGN_FLEX[align])}
      >
        <span className="min-w-0 truncate">{children}</span>
        {sortDirection && (
          <SortIcon aria-hidden className={cn("shrink-0 text-foreground-2", ctx.size === "extra-small" ? "size-4" : "size-5")} />
        )}
      </button>
    </th>
  );
}

/* ------------------------------------------------------------------ TableCell */
export interface TableCellProps extends Omit<React.TdHTMLAttributes<HTMLTableCellElement>, "align"> {
  /** Căn nội dung: "end" cho số, tiền tệ, ngày. Mặc định theo bảng (đầu dòng). */
  align?: TableCellAlign;
}

export function TableCell({ align, className, ref, ...props }: TableCellProps & { ref?: React.Ref<HTMLTableCellElement> }) {
  return <td ref={ref} className={cn("relative px-2 align-middle", align && ALIGN_TEXT[align], className)} {...props} />;
}

/* ------------------------------------------------------------------ TableCellLayout */
export interface TableCellLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Avatar / icon trước nội dung chính. */
  media?: React.ReactNode;
  /** Dòng phụ dưới nội dung chính. */
  description?: React.ReactNode;
  /** primary: nội dung chính in đậm. */
  appearance?: "primary";
  /** Cắt chữ dài bằng "…". */
  truncate?: boolean;
}

export function TableCellLayout({
  media,
  description,
  appearance,
  truncate = false,
  className,
  children,
  ref,
  ...props
}: TableCellLayoutProps & { ref?: React.Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className={cn("flex min-w-0 items-center gap-2", className)} {...props}>
      {media && <span className="flex shrink-0 items-center text-foreground-2">{media}</span>}
      <div className="flex min-w-0 flex-col">
        <span className={cn(appearance === "primary" && "font-semibold", truncate && "truncate")}>{children}</span>
        {description && (
          <span className={cn("text-caption1 text-foreground-2", truncate && "truncate")}>{description}</span>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ TableCellActions */
/** Nhóm nút chỉ hiện khi hover / focus vào hàng (đặt trong TableCell). */
export function TableCellActions({
  className,
  ref,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { ref?: React.Ref<HTMLDivElement> }) {
  return (
    <div
      ref={ref}
      className={cn(
        "absolute inset-e-2 top-1/2 flex -translate-y-1/2 items-center gap-1 opacity-0",
        // Màn hình cảm ứng không có hover: luôn hiện.
        "transition-opacity duration-faster ease-easy-ease group-hover/row:opacity-100 focus-within:opacity-100 pointer-coarse:opacity-100",
        className,
      )}
      {...props}
    />
  );
}

/* ------------------------------------------------------------------ TableSelectionCell */
export interface TableSelectionCellProps extends Omit<React.TdHTMLAttributes<HTMLTableCellElement>, "onChange"> {
  checked?: boolean | "mixed";
  onCheckedChange?: (checked: boolean) => void;
  /** Chỉ hiện checkbox khi hover hàng hoặc khi đã chọn. */
  subtle?: boolean;
  disabled?: boolean;
}

export function TableSelectionCell({
  checked = false,
  onCheckedChange,
  subtle = false,
  disabled,
  className,
  "aria-label": ariaLabel,
  ref,
  ...props
}: TableSelectionCellProps & { ref?: React.Ref<HTMLTableCellElement> }) {
  const inHeader = React.useContext(TableHeaderContext);
  const msg = useYugenMessages("table", tableMessagesEn);
  const Cell = (inHeader ? "th" : "td") as "td";
  return (
    <Cell
      ref={ref}
      className={cn(
        "w-11 px-0 text-center align-middle [&>span]:py-0",
        subtle &&
          !checked &&
          "opacity-0 transition-opacity duration-faster group-hover/row:opacity-100 focus-within:opacity-100 pointer-coarse:opacity-100",
        className,
      )}
      {...props}
    >
      <Checkbox
        checked={checked === "mixed" ? "indeterminate" : checked}
        onCheckedChange={(value) => onCheckedChange?.(value === true)}
        disabled={disabled}
        aria-label={ariaLabel ?? (inHeader ? msg.selectAllRows : msg.selectRow)}
      />
    </Cell>
  );
}

declare module "../YugenProvider/context" {
  interface YugenComponentDefaults {
    Table: TableProps;
  }
}
