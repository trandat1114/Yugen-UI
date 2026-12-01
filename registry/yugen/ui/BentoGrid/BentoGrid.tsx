"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { warnDev } from "@/lib/deprecate";
import { useComponentDefaults } from "../YugenProvider/context";

export type BentoSpan = 1 | 2 | 3 | 4 | 5 | 6;
export type BentoBreakpoint = "base" | "sm" | "md" | "lg" | "xl";
export type BentoResponsive = BentoSpan | Partial<Record<BentoBreakpoint, BentoSpan>>;

const GRID_COLUMNS: Record<BentoBreakpoint, Record<BentoSpan, string>> = {
  base: {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
    5: "grid-cols-5",
    6: "grid-cols-6",
  },
  sm: {
    1: "sm:grid-cols-1",
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-3",
    4: "sm:grid-cols-4",
    5: "sm:grid-cols-5",
    6: "sm:grid-cols-6",
  },
  md: {
    1: "md:grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
    5: "md:grid-cols-5",
    6: "md:grid-cols-6",
  },
  lg: {
    1: "lg:grid-cols-1",
    2: "lg:grid-cols-2",
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
    5: "lg:grid-cols-5",
    6: "lg:grid-cols-6",
  },
  xl: {
    1: "xl:grid-cols-1",
    2: "xl:grid-cols-2",
    3: "xl:grid-cols-3",
    4: "xl:grid-cols-4",
    5: "xl:grid-cols-5",
    6: "xl:grid-cols-6",
  },
};

const COL_SPANS: Record<BentoBreakpoint, Record<BentoSpan, string>> = {
  base: {
    1: "col-span-1",
    2: "col-span-2",
    3: "col-span-3",
    4: "col-span-4",
    5: "col-span-5",
    6: "col-span-6",
  },
  sm: {
    1: "sm:col-span-1",
    2: "sm:col-span-2",
    3: "sm:col-span-3",
    4: "sm:col-span-4",
    5: "sm:col-span-5",
    6: "sm:col-span-6",
  },
  md: {
    1: "md:col-span-1",
    2: "md:col-span-2",
    3: "md:col-span-3",
    4: "md:col-span-4",
    5: "md:col-span-5",
    6: "md:col-span-6",
  },
  lg: {
    1: "lg:col-span-1",
    2: "lg:col-span-2",
    3: "lg:col-span-3",
    4: "lg:col-span-4",
    5: "lg:col-span-5",
    6: "lg:col-span-6",
  },
  xl: {
    1: "xl:col-span-1",
    2: "xl:col-span-2",
    3: "xl:col-span-3",
    4: "xl:col-span-4",
    5: "xl:col-span-5",
    6: "xl:col-span-6",
  },
};

const ROW_SPANS: Record<BentoBreakpoint, Record<BentoSpan, string>> = {
  base: {
    1: "row-span-1",
    2: "row-span-2",
    3: "row-span-3",
    4: "row-span-4",
    5: "row-span-5",
    6: "row-span-6",
  },
  sm: {
    1: "sm:row-span-1",
    2: "sm:row-span-2",
    3: "sm:row-span-3",
    4: "sm:row-span-4",
    5: "sm:row-span-5",
    6: "sm:row-span-6",
  },
  md: {
    1: "md:row-span-1",
    2: "md:row-span-2",
    3: "md:row-span-3",
    4: "md:row-span-4",
    5: "md:row-span-5",
    6: "md:row-span-6",
  },
  lg: {
    1: "lg:row-span-1",
    2: "lg:row-span-2",
    3: "lg:row-span-3",
    4: "lg:row-span-4",
    5: "lg:row-span-5",
    6: "lg:row-span-6",
  },
  xl: {
    1: "xl:row-span-1",
    2: "xl:row-span-2",
    3: "xl:row-span-3",
    4: "xl:row-span-4",
    5: "xl:row-span-5",
    6: "xl:row-span-6",
  },
};

/**
 * Cùng các lớp nhưng theo bề rộng của khung chứa (container query, `breakpoints="container"`): sm ≈ 42rem, md 48rem,
 * lg 64rem, xl 80rem — gần với breakpoint của viewport, nên một bố cục dùng được ở cả hai chế độ.
 */
const CONTAINER_GRID_COLUMNS: Record<BentoBreakpoint, Record<BentoSpan, string>> = {
  base: {
    1: "grid-cols-1",
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
    5: "grid-cols-5",
    6: "grid-cols-6",
  },
  sm: {
    1: "@2xl:grid-cols-1",
    2: "@2xl:grid-cols-2",
    3: "@2xl:grid-cols-3",
    4: "@2xl:grid-cols-4",
    5: "@2xl:grid-cols-5",
    6: "@2xl:grid-cols-6",
  },
  md: {
    1: "@3xl:grid-cols-1",
    2: "@3xl:grid-cols-2",
    3: "@3xl:grid-cols-3",
    4: "@3xl:grid-cols-4",
    5: "@3xl:grid-cols-5",
    6: "@3xl:grid-cols-6",
  },
  lg: {
    1: "@5xl:grid-cols-1",
    2: "@5xl:grid-cols-2",
    3: "@5xl:grid-cols-3",
    4: "@5xl:grid-cols-4",
    5: "@5xl:grid-cols-5",
    6: "@5xl:grid-cols-6",
  },
  xl: {
    1: "@7xl:grid-cols-1",
    2: "@7xl:grid-cols-2",
    3: "@7xl:grid-cols-3",
    4: "@7xl:grid-cols-4",
    5: "@7xl:grid-cols-5",
    6: "@7xl:grid-cols-6",
  },
};

const CONTAINER_COL_SPANS: Record<BentoBreakpoint, Record<BentoSpan, string>> = {
  base: {
    1: "col-span-1",
    2: "col-span-2",
    3: "col-span-3",
    4: "col-span-4",
    5: "col-span-5",
    6: "col-span-6",
  },
  sm: {
    1: "@2xl:col-span-1",
    2: "@2xl:col-span-2",
    3: "@2xl:col-span-3",
    4: "@2xl:col-span-4",
    5: "@2xl:col-span-5",
    6: "@2xl:col-span-6",
  },
  md: {
    1: "@3xl:col-span-1",
    2: "@3xl:col-span-2",
    3: "@3xl:col-span-3",
    4: "@3xl:col-span-4",
    5: "@3xl:col-span-5",
    6: "@3xl:col-span-6",
  },
  lg: {
    1: "@5xl:col-span-1",
    2: "@5xl:col-span-2",
    3: "@5xl:col-span-3",
    4: "@5xl:col-span-4",
    5: "@5xl:col-span-5",
    6: "@5xl:col-span-6",
  },
  xl: {
    1: "@7xl:col-span-1",
    2: "@7xl:col-span-2",
    3: "@7xl:col-span-3",
    4: "@7xl:col-span-4",
    5: "@7xl:col-span-5",
    6: "@7xl:col-span-6",
  },
};

const CONTAINER_ROW_SPANS: Record<BentoBreakpoint, Record<BentoSpan, string>> = {
  base: {
    1: "row-span-1",
    2: "row-span-2",
    3: "row-span-3",
    4: "row-span-4",
    5: "row-span-5",
    6: "row-span-6",
  },
  sm: {
    1: "@2xl:row-span-1",
    2: "@2xl:row-span-2",
    3: "@2xl:row-span-3",
    4: "@2xl:row-span-4",
    5: "@2xl:row-span-5",
    6: "@2xl:row-span-6",
  },
  md: {
    1: "@3xl:row-span-1",
    2: "@3xl:row-span-2",
    3: "@3xl:row-span-3",
    4: "@3xl:row-span-4",
    5: "@3xl:row-span-5",
    6: "@3xl:row-span-6",
  },
  lg: {
    1: "@5xl:row-span-1",
    2: "@5xl:row-span-2",
    3: "@5xl:row-span-3",
    4: "@5xl:row-span-4",
    5: "@5xl:row-span-5",
    6: "@5xl:row-span-6",
  },
  xl: {
    1: "@7xl:row-span-1",
    2: "@7xl:row-span-2",
    3: "@7xl:row-span-3",
    4: "@7xl:row-span-4",
    5: "@7xl:row-span-5",
    6: "@7xl:row-span-6",
  },
};

const GAP_CLASSES = {
  small: "gap-2",
  medium: "gap-4",
  large: "gap-6",
} as const;

function responsiveClasses(value: BentoResponsive, classes: Record<BentoBreakpoint, Record<BentoSpan, string>>) {
  const entries = typeof value === "number" ? { base: value } : value;
  return Object.entries(entries).map(([breakpoint, span]) => classes[breakpoint as BentoBreakpoint][span as BentoSpan]);
}

const DEFAULT_COLUMNS = { base: 1, sm: 2, lg: 4 } as const;

export type BentoBreakpoints = "viewport" | "container";

/** Chế độ breakpoint của BentoGrid gần nhất, để BentoGridItem chọn đúng bảng lớp span. */
const BentoModeContext = React.createContext<BentoBreakpoints>("viewport");

export interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Số cột theo breakpoint; không đo layout bằng JavaScript. */
  columns?: BentoResponsive;
  gap?: keyof typeof GAP_CLASSES;
  /**
   * viewport: breakpoint theo bề rộng màn hình (mặc định) · container: theo bề rộng của chính khung chứa BentoGrid
   * (container query) — cho lưới đặt trong cột hẹp, panel hay card. Vẫn là CSS, không đo bằng JavaScript.
   */
  breakpoints?: BentoBreakpoints;
}

export function BentoGrid(inProps: BentoGridProps & { ref?: React.Ref<HTMLDivElement> }) {
  const { className, columns = DEFAULT_COLUMNS, gap = "medium", breakpoints = "viewport", ref, ...props } = useComponentDefaults("BentoGrid", inProps);
  const container = breakpoints === "container";
  const grid = (
    <div
      ref={ref}
      data-bento-grid
      data-bento-columns={typeof columns === "number" ? columns : undefined}
      data-bento-breakpoints={container ? "container" : undefined}
      className={cn(
        "grid min-w-0 auto-rows-[minmax(8rem,auto)] items-stretch",
        GAP_CLASSES[gap],
        responsiveClasses(columns, container ? CONTAINER_GRID_COLUMNS : GRID_COLUMNS),
        className,
      )}
      {...props}
    />
  );
  return (
    <BentoModeContext.Provider value={breakpoints}>
      {/* Container query đo phần tử bọc ngoài: lưới không thể tự đo chính nó. */}
      {container ? <div className="@container w-full min-w-0">{grid}</div> : grid}
    </BentoModeContext.Provider>
  );
}

export interface BentoGridItemProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  colSpan?: BentoResponsive;
  rowSpan?: BentoResponsive;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Nội dung đầu ô, thường là media hoặc một header trực quan. */
  header?: React.ReactNode;
  media?: React.ReactNode;
  icon?: React.ReactNode;
  /** Nút / link riêng của ô; vẫn bấm được khi ô là link card. */
  action?: React.ReactNode;
  /**
   * Link card: tiêu đề thành link và vùng bấm phủ cả ô; tên link là tiêu đề, `description` là mô tả của link. `action`
   * nằm trên vùng bấm nên không có control lồng trong link. Cần `title`.
   */
  href?: string;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
  /** Heading element for the title slot; use `div` when the surrounding page owns the heading. */
  titleAs?: "h2" | "h3" | "h4" | "h5" | "div";
}

export function BentoGridItem(inProps: BentoGridItemProps & { ref?: React.Ref<HTMLElement> }) {
  const {
    className,
    colSpan = 1,
    rowSpan = 1,
    title,
    description,
    header,
    media,
    icon,
    action,
    href,
    target,
    rel,
    titleAs: Title = "h3",
    ref,
    children,
    ...props
  } = inProps;
  const descriptionId = React.useId();
  const container = React.useContext(BentoModeContext) === "container";
  const linked = href !== undefined && title !== undefined && title !== null;
  if (href !== undefined && !linked) {
    warnDev("BentoGridItem.href", '"BentoGridItem.href" needs a `title`, which names the link; the item renders without a link.');
  }
  const itemClassName = cn(
    "group relative flex min-w-0 flex-col overflow-hidden rounded-xlarge border border-stroke-2 bg-background-1 p-5 text-foreground-1",
    "**:min-w-0 [&_img]:max-w-full",
    linked && [
      "transition-[background-color,border-color,box-shadow] duration-faster motion-reduce:transition-none",
      "hover:border-stroke-1-hover hover:bg-background-1-hover hover:shadow-4",
      // Focus của link (tiêu đề) hiện thành vòng quanh cả ô.
      "has-[[data-bento-link]:focus-visible]:outline-2 has-[[data-bento-link]:focus-visible]:outline-offset-2 has-[[data-bento-link]:focus-visible]:outline-brand-stroke",
      "forced-colors:has-[[data-bento-link]:focus-visible]:outline-[Highlight]",
    ],
    responsiveClasses(colSpan, container ? CONTAINER_COL_SPANS : COL_SPANS),
    responsiveClasses(rowSpan, container ? CONTAINER_ROW_SPANS : ROW_SPANS),
    className,
  );
  const titleContent = linked ? (
    <a
      data-bento-link=""
      href={href}
      target={target}
      rel={rel}
      aria-describedby={description ? descriptionId : undefined}
      className="outline-none after:absolute after:inset-0 after:content-['']"
    >
      {title}
    </a>
  ) : (
    title
  );
  return (
    <article data-bento-item ref={ref} className={itemClassName} {...props}>
      {header && <div className="-mx-5 -mt-5 mb-5 overflow-hidden [&_img]:block [&_img]:h-auto [&_img]:w-full">{header}</div>}
      {(icon || title || description) && (
        <div className="flex items-start gap-3">
          {icon && <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-large bg-brand-background-2 text-brand-foreground-2 [&_svg]:size-5">{icon}</span>}
          {(title || description) && (
            <div className="min-w-0">
              {title && <Title className="wrap-break-word font-display text-title3 font-semibold">{titleContent}</Title>}
              {description && (
                <p id={descriptionId} className="mt-1 wrap-break-word text-body2 text-foreground-2">
                  {description}
                </p>
              )}
            </div>
          )}
        </div>
      )}
      {children && <div className="mt-4 wrap-break-word text-body2 text-foreground-2">{children}</div>}
      {/* z-10: nằm trên vùng bấm của link card. */}
      {action && <div className="relative z-10 mt-5 flex flex-wrap items-center gap-2">{action}</div>}
      {media && <div className="mt-auto -mx-5 -mb-5 overflow-hidden pt-5 [&_img]:block [&_img]:h-auto [&_img]:w-full">{media}</div>}
    </article>
  );
}

declare module "../YugenProvider/context" {
  interface YugenComponentDefaults {
    BentoGrid: BentoGridProps;
  }
}
