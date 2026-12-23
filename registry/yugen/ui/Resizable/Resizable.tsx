"use client";

import * as React from "react";
import { useDirection } from "@radix-ui/react-direction";
import {
  ChevronDown16Regular,
  ChevronLeft16Regular,
  ChevronRight16Regular,
  ChevronUp16Regular,
  ReOrderDotsVertical16Regular,
} from "../_internal/icons";
import { cn } from "@/lib/cn";
import { useIsomorphicLayoutEffect } from "../_internal/useIsomorphicLayoutEffect";
import { useYugenMessages } from "../YugenProvider/context";
import { resizableMessagesEn } from "./messages";
import {
  adjustLayout,
  initialLayout,
  isCollapsed,
  isPercent,
  near,
  resizePanel,
  toPercent,
  validateLayout,
  type PanelConstraints,
  type SizeInput,
} from "../_internal/resizableLayout";

export { resizableMessages, resizableMessagesVi, resizableMessagesEn, type ResizableMessages } from "./messages";

/**
 * Resizable: panels with dividers people drag or move with the keyboard (WAI-ARIA window splitter pattern).
 * Yugen's own splitter since #356 (replaces react-resizable-panels); the props and data attributes stay the same.
 * Sizes: a number is pixels, a string such as "30%" is a percentage (px, rem, em, vh and vw also work).
 *
 * In a horizontal RTL group the panels run right to left (`dir="rtl"` on the group); dragging and the arrow keys
 * follow what is on screen.
 */

type Orientation = "horizontal" | "vertical";

/* ------------------------------------------------------------------ public types (#371) */
/** Panel sizes by panel id, in percent (0–100). */
export type ResizableLayout = Record<string, number>;

/** Second argument of `onLayoutChanged`. */
export interface ResizableLayoutChange {
  /** The user dragged a divider or used the keyboard (false for `setLayout` and window resizes). */
  isUserInteraction: boolean;
  /** The layout that was asked for, before min / max sizes were applied. */
  requestedLayout?: ResizableLayout;
}

/** A panel's size. */
export interface ResizablePanelSize {
  asPercentage: number;
  inPixels: number;
}

/** What `groupRef` receives. */
export interface ResizableGroupHandle {
  getLayout: () => ResizableLayout;
  /** Applies a layout (clamped to the panels' limits) and returns the one applied. */
  setLayout: (layout: ResizableLayout) => ResizableLayout;
}

/** What `panelRef` receives. */
export interface ResizablePanelHandle {
  /** Collapses to `collapsedSize`; does nothing unless the panel is `collapsible`. */
  collapse: () => void;
  /** Expands a collapsed panel to its last size. */
  expand: () => void;
  getSize: () => ResizablePanelSize;
  isCollapsed: () => boolean;
  /** A number is pixels, a string such as "30%" is a percentage. */
  resize: (size: number | string) => void;
}

function setRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as React.MutableRefObject<T | null>).current = value;
}

/* ------------------------------------------------------------------ group controller */
interface PanelOptions {
  defaultSize?: SizeInput;
  minSize?: SizeInput;
  maxSize?: SizeInput;
  collapsible?: boolean;
  collapsedSize?: SizeInput;
  collapsedThreshold?: SizeInput;
  groupResizeBehavior?: "preserve-relative-size" | "preserve-pixel-size";
  disabled?: boolean;
}

type PanelResizeHandler = (size: ResizablePanelSize, id: string | number | undefined, prevSize: ResizablePanelSize | undefined) => void;

interface PanelRecord {
  id: string;
  element: HTMLDivElement | null;
  options: PanelOptions;
  onResize: React.RefObject<PanelResizeHandler | undefined>;
}

interface PanelLimits {
  min: number;
  max: number;
  collapsible: boolean;
  collapsedSize: number;
  collapsed: boolean;
}

interface GroupState {
  layout: ResizableLayout | null;
  limits: Record<string, PanelLimits>;
}

/** What a divider works on while it is dragged or moved with the keyboard. */
interface Session {
  ids: string[];
  sizes: number[];
  constraints: PanelConstraints[];
  /** Index of the panel before the divider. */
  pivot: number;
  /** Pixels the panels share. */
  available: number;
  /** -1 when the group runs right to left. */
  sign: 1 | -1;
}

interface GroupProps {
  orientation: Orientation;
  defaultLayout: ResizableLayout | undefined;
  onLayoutChange: ((layout: ResizableLayout) => void) | undefined;
  onLayoutChanged: ((layout: ResizableLayout, change: ResizableLayoutChange) => void) | undefined;
}

const PIXEL_OPTIONS = ["defaultSize", "minSize", "maxSize", "collapsedSize", "collapsedThreshold"] as const;

function constraintsOf(options: PanelOptions, available: number, element: Element | null): PanelConstraints {
  const minSize = Math.min(100, Math.max(0, toPercent(options.minSize, available, element) ?? 0));
  const maxSize = Math.max(minSize, Math.min(100, toPercent(options.maxSize, available, element) ?? 100));
  const collapsedSize = Math.max(0, toPercent(options.collapsedSize, available, element) ?? 0);
  return {
    minSize,
    maxSize,
    collapsible: options.collapsible === true,
    collapsedSize,
    collapsedThreshold: toPercent(options.collapsedThreshold, available, element) ?? (minSize - collapsedSize) / 2,
    disabled: options.disabled === true,
  };
}

function precedes(a: Node, b: Node) {
  return (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
}

function sameKeys(layout: ResizableLayout, ids: string[]) {
  const keys = Object.keys(layout);
  return keys.length === ids.length && ids.every((id) => typeof layout[id] === "number" && Number.isFinite(layout[id]));
}

function sameMap(a: ResizableLayout, b: ResizableLayout) {
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => b[key] !== undefined && near(a[key], b[key]));
}

function sameLimits(a: Record<string, PanelLimits>, b: Record<string, PanelLimits>) {
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => {
      const x = a[key];
      const y = b[key];
      return (
        y !== undefined &&
        near(x.min, y.min) &&
        near(x.max, y.max) &&
        near(x.collapsedSize, y.collapsedSize) &&
        x.collapsible === y.collapsible &&
        x.collapsed === y.collapsed
      );
    })
  );
}

class GroupController {
  element: HTMLDivElement | null = null;
  mounted = false;
  available = 0;
  layout: ResizableLayout | null = null;
  limits: Record<string, PanelLimits> | null = null;
  /** The layout last reported through `onLayoutChanged` (or the first one). */
  settled: ResizableLayout | null = null;
  /** Last open size of each panel, for `expand()`. */
  readonly expanded = new Map<string, number>();
  readonly panels = new Map<string, PanelRecord>();
  readonly handle: ResizableGroupHandle;

  constructor(
    readonly props: React.RefObject<GroupProps>,
    private readonly setState: (state: GroupState) => void,
    private readonly invalidate: () => void,
  ) {
    this.handle = {
      getLayout: () => ({ ...(this.layout ?? {}) }),
      setLayout: (layout) => this.setLayout(layout),
    };
  }

  get horizontal() {
    return this.props.current.orientation === "horizontal";
  }

  register(record: PanelRecord) {
    this.panels.set(record.id, record);
    if (this.mounted) this.invalidate();
    return () => {
      if (this.panels.get(record.id) === record) this.panels.delete(record.id);
      if (this.mounted) this.invalidate();
    };
  }

  /** Panels in DOM order. */
  ordered() {
    const records = [...this.panels.values()];
    return records.every((r) => r.element) ? records.sort((a, b) => (precedes(a.element!, b.element!) ? -1 : 1)) : records;
  }

  measure() {
    const element = this.element;
    if (!element) return 0;
    let size = this.horizontal ? element.clientWidth : element.clientHeight;
    for (const child of Array.from(element.children)) {
      if (child.getAttribute("role") === "separator" && child instanceof HTMLElement) {
        size -= this.horizontal ? child.offsetWidth : child.offsetHeight;
      }
    }
    return Math.max(0, size);
  }

  constraints(records: PanelRecord[]) {
    return records.map((r) => constraintsOf(r.options, this.available, r.element));
  }

  /** Pixel sizes wait for a measured group; percentages can be laid out on the server. */
  needsMeasure(records: PanelRecord[]) {
    return (
      this.available <= 0 &&
      records.some((r) => PIXEL_OPTIONS.some((key) => r.options[key] !== undefined && !isPercent(r.options[key])))
    );
  }

  /** Lays the panels out again after they mount, unmount or change their props. */
  recompute() {
    const records = this.ordered();
    if (records.length === 0) return;
    this.available = this.measure();
    if (this.needsMeasure(records)) return;
    const ids = records.map((r) => r.id);
    const constraints = this.constraints(records);
    const previous = this.layout;
    const requested = previous === null ? this.props.current.defaultLayout : undefined;
    const defaults = records.map((r) => toPercent(r.options.defaultSize, this.available, r.element));
    let sizes: number[];
    if (requested && sameKeys(requested, ids)) sizes = validateLayout(ids.map((id) => requested[id]), constraints);
    else if (previous) sizes = initialLayout(ids.map((id, i) => previous[id] ?? defaults[i]), constraints);
    else sizes = initialLayout(defaults, constraints);
    this.apply(ids, sizes, constraints, previous === null);
    if (previous === null) this.settled = this.layout;
    else this.settle(false);
  }

  /** The group changed size: pixel-sized panels keep their pixels, the others their share. */
  resized() {
    const before = this.available;
    const now = this.measure();
    if (Math.abs(now - before) < 0.5) return;
    if (this.layout === null || before <= 0) {
      this.recompute();
      return;
    }
    this.available = now;
    const records = this.ordered();
    const layout = this.layout;
    const keepPixels = records.map((r) => r.options.groupResizeBehavior === "preserve-pixel-size" && now > 0);
    const kept = records.reduce((sum, r, i) => sum + (keepPixels[i] ? ((layout[r.id] ?? 0) * before) / now : 0), 0);
    const others = records.reduce((sum, r, i) => sum + (keepPixels[i] ? 0 : (layout[r.id] ?? 0)), 0);
    // The other panels share what the pixel-sized ones leave, in their current proportions.
    const scale = others > 0 ? Math.max(0, 100 - kept) / others : 1;
    const sizes = records.map((r, i) => {
      const size = layout[r.id] ?? 0;
      return keepPixels[i] ? (size * before) / now : size * scale;
    });
    const constraints = this.constraints(records);
    this.apply(
      records.map((r) => r.id),
      validateLayout(sizes, constraints),
      constraints,
    );
    this.settle(false);
  }

  apply(ids: string[], sizes: readonly number[], constraints: PanelConstraints[], silent = false) {
    const next: ResizableLayout = {};
    const limits: Record<string, PanelLimits> = {};
    ids.forEach((id, i) => {
      next[id] = sizes[i];
      const c = constraints[i];
      limits[id] = {
        min: c.minSize,
        max: c.maxSize,
        collapsible: c.collapsible,
        collapsedSize: c.collapsedSize,
        collapsed: isCollapsed(sizes[i], c),
      };
      if (!limits[id].collapsed) this.expanded.set(id, sizes[i]);
    });
    const previous = this.layout;
    const unchanged = previous !== null && sameMap(previous, next);
    if (unchanged && this.limits && sameLimits(this.limits, limits)) return;
    this.layout = unchanged ? previous : next;
    this.limits = limits;
    this.setState({ layout: this.layout, limits });
    if (unchanged) return;
    for (const id of ids) {
      const size = next[id];
      const before = previous?.[id];
      if (before !== undefined && near(before, size)) continue;
      const px = (value: number) => (value * this.available) / 100;
      this.panels.get(id)?.onResize.current?.(
        { asPercentage: size, inPixels: px(size) },
        id,
        before === undefined ? undefined : { asPercentage: before, inPixels: px(before) },
      );
    }
    if (!silent) this.props.current.onLayoutChange?.({ ...next });
  }

  /** Reports a finished change once. */
  settle(user: boolean, requested?: ResizableLayout) {
    const layout = this.layout;
    if (!layout || (this.settled && sameMap(this.settled, layout))) return;
    this.settled = layout;
    this.props.current.onLayoutChanged?.({ ...layout }, { isUserInteraction: user, requestedLayout: requested });
  }

  session(separator: Element): Session | null {
    const layout = this.layout;
    if (!layout) return null;
    const records = this.ordered();
    let pivot = -1;
    records.forEach((r, i) => {
      if (r.element && precedes(r.element, separator)) pivot = i;
    });
    if (pivot < 0 || pivot >= records.length - 1) return null;
    this.available = this.measure() || this.available;
    const rtl =
      this.horizontal && this.element !== null && typeof getComputedStyle === "function" && getComputedStyle(this.element).direction === "rtl";
    return {
      ids: records.map((r) => r.id),
      sizes: records.map((r) => layout[r.id] ?? 0),
      constraints: this.constraints(records),
      pivot,
      available: this.available,
      sign: rtl ? -1 : 1,
    };
  }

  private current() {
    const layout = this.layout;
    if (!layout) return null;
    const records = this.ordered();
    return { records, ids: records.map((r) => r.id), sizes: records.map((r) => layout[r.id] ?? 0), constraints: this.constraints(records) };
  }

  setLayout(requested: ResizableLayout) {
    const state = this.current();
    if (!state) return { ...(this.layout ?? {}) };
    const sizes = validateLayout(
      state.ids.map((id, i) => requested[id] ?? state.sizes[i]),
      state.constraints,
    );
    this.apply(state.ids, sizes, state.constraints);
    this.settle(false, { ...requested });
    return { ...(this.layout ?? {}) };
  }

  resize(id: string, size: number | string, user = false) {
    const state = this.current();
    const index = state?.ids.indexOf(id) ?? -1;
    if (!state || index < 0) return;
    const target = toPercent(size, this.available, state.records[index].element);
    if (target === undefined) return;
    this.apply(state.ids, resizePanel(state.sizes, state.constraints, index, target), state.constraints);
    this.settle(user);
  }

  isCollapsed(id: string) {
    const state = this.current();
    const index = state?.ids.indexOf(id) ?? -1;
    return state !== null && index >= 0 && isCollapsed(state.sizes[index], state.constraints[index]);
  }

  collapse(id: string, user = false) {
    const state = this.current();
    const index = state?.ids.indexOf(id) ?? -1;
    if (!state || index < 0) return;
    const c = state.constraints[index];
    if (!c.collapsible || isCollapsed(state.sizes[index], c)) return;
    this.expanded.set(id, state.sizes[index]);
    this.apply(state.ids, resizePanel(state.sizes, state.constraints, index, c.collapsedSize), state.constraints);
    this.settle(user);
  }

  expand(id: string, user = false) {
    const state = this.current();
    const index = state?.ids.indexOf(id) ?? -1;
    if (!state || index < 0) return;
    const c = state.constraints[index];
    if (!isCollapsed(state.sizes[index], c)) return;
    const target = Math.max(c.minSize, this.expanded.get(id) ?? c.minSize);
    this.apply(state.ids, resizePanel(state.sizes, state.constraints, index, target), state.constraints);
    this.settle(user);
  }

  toggle(id: string, user = false) {
    if (this.isCollapsed(id)) this.expand(id, user);
    else this.collapse(id, user);
  }

  getSize(id: string): ResizablePanelSize {
    const size = this.layout?.[id] ?? 0;
    return { asPercentage: size, inPixels: (size * this.available) / 100 };
  }
}

interface ResizableGroupContextValue {
  controller: GroupController;
  orientation: Orientation;
  /** A horizontal group flipped for RTL (to mirror the collapse button's chevron). */
  mirrored: boolean;
  disabled: boolean;
  disableCursor: boolean;
  previewMode: "panel" | "separator";
  target: { coarse: number; fine: number };
  state: GroupState;
  defaultLayout: ResizableLayout | undefined;
  setResizing: (value: boolean) => void;
}

const ResizableGroupContext = React.createContext<ResizableGroupContextValue | null>(null);

/* ------------------------------------------------------------------ saved layouts */
/** The key prefix react-resizable-panels used, kept so layouts saved before #356 still load. */
const STORAGE_PREFIX = "react-resizable-panels:";

/** localStorage behind try/catch: private mode, a full quota or blocked storage only skip saving. */
function readLayout(key: string): ResizableLayout | undefined {
  try {
    const value = window.localStorage.getItem(key);
    if (value === null) return undefined;
    const parsed: unknown = JSON.parse(value);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return undefined;
    const layout: ResizableLayout = {};
    for (const [id, size] of Object.entries(parsed)) {
      if (typeof size !== "number" || !Number.isFinite(size)) return undefined;
      layout[id] = size;
    }
    return layout;
  } catch {
    return undefined;
  }
}

function writeLayout(key: string, layout: ResizableLayout) {
  try {
    window.localStorage.setItem(key, JSON.stringify(layout));
  } catch {
    /* not saved: the layout stays for this visit */
  }
}

/* ------------------------------------------------------------------ ResizablePanelGroup */
export interface ResizablePanelGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: Orientation;
  /** Initial sizes by panel id (uncontrolled). */
  defaultLayout?: ResizableLayout;
  /** Called on every change while dragging. */
  onLayoutChange?: (layout: ResizableLayout) => void;
  /** Called once a change is done (end of a drag, a key press, `setLayout`). */
  onLayoutChanged?: (layout: ResizableLayout, change: ResizableLayoutChange) => void;
  /** Locks every divider. */
  disabled?: boolean;
  /** Keeps the default cursor while dragging. */
  disableCursor?: boolean;
  /** "separator" moves only the divider while dragging and resizes the panels on release. */
  resizePreviewMode?: "panel" | "separator";
  /** Smallest hit area of a divider, in pixels, for touch (coarse) and mouse (fine) pointers. */
  resizeTargetMinimumSize?: { coarse: number; fine: number };
  groupRef?: React.Ref<ResizableGroupHandle | null>;
  elementRef?: React.Ref<HTMLDivElement | null>;
  /**
   * Saves the layout to localStorage (key `react-resizable-panels:<persistKey>`) after each change and restores it on
   * reload. Give every ResizablePanel a stable `id` so the saved sizes match the right panels.
   */
  persistKey?: string;
  /** RTL: a horizontal group runs right to left (default). false keeps the LTR layout. */
  mirrorInRtl?: boolean;
}

export function ResizablePanelGroup({ persistKey, ...props }: ResizablePanelGroupProps) {
  return persistKey ? <PersistedPanelGroup persistKey={persistKey} {...props} /> : <PanelGroup {...props} />;
}

const subscribeNothing = () => () => {};

/**
 * A group with a saved layout. On the server and during hydration localStorage is not read, so the HTML matches;
 * the saved layout is applied right after hydration. A client-only render reads it on the first mount.
 */
function PersistedPanelGroup({
  persistKey,
  defaultLayout,
  onLayoutChanged,
  groupRef,
  ...props
}: ResizablePanelGroupProps & { persistKey: string }) {
  const key = STORAGE_PREFIX + persistKey;
  const hydrating = React.useSyncExternalStore(subscribeNothing, () => false, () => true);
  const persisted = React.useMemo(() => (hydrating ? undefined : readLayout(key)), [hydrating, key]);
  const api = React.useRef<ResizableGroupHandle | null>(null);
  const restoreAfterHydration = React.useRef(hydrating);

  React.useEffect(() => {
    if (hydrating || !restoreAfterHydration.current) return;
    restoreAfterHydration.current = false;
    if (defaultLayout === undefined && persisted) api.current?.setLayout(persisted);
  }, [hydrating, defaultLayout, persisted]);

  const setGroupRef = React.useCallback(
    (handle: ResizableGroupHandle | null) => {
      api.current = handle;
      setRef(groupRef, handle);
    },
    [groupRef],
  );

  return (
    <PanelGroup
      {...props}
      groupRef={setGroupRef}
      defaultLayout={defaultLayout ?? persisted}
      onLayoutChanged={(layout, change) => {
        writeLayout(key, layout);
        onLayoutChanged?.(layout, change);
      }}
    />
  );
}

const DEFAULT_TARGET = { coarse: 20, fine: 10 };

function PanelGroup({
  className,
  dir,
  style,
  orientation = "horizontal",
  mirrorInRtl = true,
  defaultLayout,
  onLayoutChange,
  onLayoutChanged,
  disabled = false,
  disableCursor = false,
  resizePreviewMode = "panel",
  resizeTargetMinimumSize = DEFAULT_TARGET,
  groupRef,
  elementRef,
  children,
  ...props
}: Omit<ResizablePanelGroupProps, "persistKey">) {
  const contextDir = useDirection();
  const horizontalRtl = orientation === "horizontal" && contextDir === "rtl" && dir === undefined;
  const mirrored = horizontalRtl && mirrorInRtl;
  // Not mirrored: force LTR so dragging follows the pointer (ResizablePanel gives its content the text direction back).
  const groupDir = dir ?? (horizontalRtl ? (mirrorInRtl ? "rtl" : "ltr") : undefined);

  const props$ = React.useRef<GroupProps>({ orientation, defaultLayout, onLayoutChange, onLayoutChanged });
  useIsomorphicLayoutEffect(() => {
    props$.current = { orientation, defaultLayout, onLayoutChange, onLayoutChanged };
  });

  const [state, setState] = React.useState<GroupState>({ layout: null, limits: {} });
  const [version, setVersion] = React.useState(0);
  const [resizing, setResizing] = React.useState(false);
  const [controller] = React.useState(() => new GroupController(props$, setState, () => setVersion((v) => v + 1)));

  React.useImperativeHandle(groupRef, () => controller.handle, [controller]);

  const setElement = React.useCallback(
    (node: HTMLDivElement | null) => {
      controller.element = node;
      setRef(elementRef, node);
    },
    [controller, elementRef],
  );

  // Panels register in their own layout effects, before this one runs.
  useIsomorphicLayoutEffect(() => {
    controller.mounted = true;
    controller.recompute();
  }, [controller, version, orientation]);

  React.useEffect(() => {
    const element = controller.element;
    if (!element || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => controller.resized());
    observer.observe(element);
    return () => {
      observer.disconnect();
      controller.mounted = false;
    };
  }, [controller]);

  const context = React.useMemo<ResizableGroupContextValue>(
    () => ({
      controller,
      orientation,
      mirrored,
      disabled,
      disableCursor,
      previewMode: resizePreviewMode,
      target: resizeTargetMinimumSize,
      state,
      defaultLayout,
      setResizing,
    }),
    [controller, orientation, mirrored, disabled, disableCursor, resizePreviewMode, resizeTargetMinimumSize, state, defaultLayout],
  );

  return (
    <ResizableGroupContext.Provider value={context}>
      <div
        {...props}
        ref={setElement}
        dir={groupDir}
        data-group
        data-resizing={resizing || undefined}
        className={cn("size-full", className)}
        style={{
          overflow: "hidden",
          position: resizePreviewMode === "separator" ? "relative" : undefined,
          ...style,
          display: "flex",
          flexDirection: orientation === "horizontal" ? "row" : "column",
          flexWrap: "nowrap",
          // Panels can still scroll across the resize axis.
          touchAction: orientation === "horizontal" ? "pan-y" : "pan-x",
        }}
      >
        {children}
      </div>
    </ResizableGroupContext.Provider>
  );
}

/* ------------------------------------------------------------------ ResizablePanel */
export interface ResizablePanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onResize"> {
  /** A number is pixels, a string such as "30%" is a percentage. */
  defaultSize?: number | string;
  minSize?: number | string;
  maxSize?: number | string;
  collapsible?: boolean;
  /** Size when collapsed. */
  collapsedSize?: number | string;
  /** How far past `minSize` the user drags before the panel collapses. */
  collapsedThreshold?: number | string;
  /** When the group resizes (window), keep this panel's share or its pixel size. */
  groupResizeBehavior?: "preserve-relative-size" | "preserve-pixel-size";
  disabled?: boolean;
  onResize?: (size: ResizablePanelSize, id: string | number | undefined, prevSize: ResizablePanelSize | undefined) => void;
  panelRef?: React.Ref<ResizablePanelHandle | null>;
  elementRef?: React.Ref<HTMLDivElement | null>;
}

/** Style before the group has laid the panels out (server render, first client render). */
function fallbackFlex(saved: number | undefined, defaultSize: SizeInput | undefined): React.CSSProperties {
  if (saved !== undefined) return { flexGrow: saved };
  if (defaultSize === undefined) return { flexGrow: 1 };
  if (isPercent(defaultSize)) return { flexGrow: toPercent(defaultSize, 0) };
  return { flexGrow: 0, flexShrink: 0, flexBasis: typeof defaultSize === "number" ? `${defaultSize}px` : defaultSize };
}

export function ResizablePanel({
  dir,
  id,
  className,
  style,
  children,
  defaultSize,
  minSize,
  maxSize,
  collapsible,
  collapsedSize,
  collapsedThreshold,
  groupResizeBehavior,
  disabled,
  onResize,
  panelRef,
  elementRef,
  ...props
}: ResizablePanelProps) {
  const contextDir = useDirection();
  const group = React.useContext(ResizableGroupContext);
  const controller = group?.controller;
  const autoId = React.useId();
  const panelId = id !== undefined ? String(id) : autoId;
  const element = React.useRef<HTMLDivElement | null>(null);
  const onResizeRef = React.useRef(onResize);
  useIsomorphicLayoutEffect(() => {
    onResizeRef.current = onResize;
  });

  const setElement = React.useCallback(
    (node: HTMLDivElement | null) => {
      element.current = node;
      setRef(elementRef, node);
    },
    [elementRef],
  );

  useIsomorphicLayoutEffect(() => {
    if (!controller) return;
    return controller.register({
      id: panelId,
      element: element.current,
      onResize: onResizeRef,
      options: { defaultSize, minSize, maxSize, collapsible, collapsedSize, collapsedThreshold, groupResizeBehavior, disabled },
    });
  }, [controller, panelId, defaultSize, minSize, maxSize, collapsible, collapsedSize, collapsedThreshold, groupResizeBehavior, disabled]);

  React.useImperativeHandle(
    panelRef,
    () => ({
      collapse: () => controller?.collapse(panelId),
      expand: () => controller?.expand(panelId),
      getSize: () => controller?.getSize(panelId) ?? { asPercentage: 0, inPixels: 0 },
      isCollapsed: () => controller?.isCollapsed(panelId) ?? false,
      resize: (size: number | string) => controller?.resize(panelId, size),
    }),
    [controller, panelId],
  );

  const size = group?.state.layout?.[panelId];
  const flex = size !== undefined ? { flexGrow: size } : fallbackFlex(group?.defaultLayout?.[panelId], defaultSize);
  const horizontal = (group?.orientation ?? "horizontal") === "horizontal";

  return (
    <div
      {...props}
      ref={setElement}
      id={panelId}
      dir={dir ?? (contextDir === "rtl" ? "rtl" : undefined)}
      data-panel
      data-disabled={disabled || undefined}
      style={{
        minWidth: 0,
        minHeight: 0,
        maxWidth: "100%",
        maxHeight: "100%",
        display: "flex",
        flexBasis: 0,
        flexShrink: 1,
        overflow: "visible",
        ...flex,
      }}
    >
      <div
        className={className}
        style={{
          maxHeight: "100%",
          maxWidth: "100%",
          flexGrow: 1,
          overflow: "auto",
          ...style,
          touchAction: horizontal ? "pan-y" : "pan-x",
        }}
      >
        {children}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ ResizableHandle */
export interface ResizableHandleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "role" | "tabIndex"> {
  /** Locks this divider. */
  disabled?: boolean;
  /** Turns off the double-click that resets the neighbouring panels. */
  disableDoubleClick?: boolean;
  /** Shown while dragging with `resizePreviewMode="separator"`. */
  preview?: React.ReactNode;
  elementRef?: React.Ref<HTMLDivElement>;
  /** Shows a grip in the middle of the divider. */
  withHandle?: boolean;
  /**
   * A button that collapses / expands the panel before ("before": above / at the start) or after ("after") the divider.
   * That panel must be `collapsible`. Keyboard: Enter on the divider does the same.
   */
  collapseButton?: "before" | "after";
  /** Button label while the panel is open. Defaults to `messages.resizable.collapse`. */
  collapseLabel?: string;
  /** Button label while the panel is collapsed. Defaults to `messages.resizable.expand`. */
  expandLabel?: string;
}

const KEYBOARD_STEP = 5;

function adjacentPanelId(separator: HTMLElement, side: "before" | "after") {
  let el = side === "before" ? separator.previousElementSibling : separator.nextElementSibling;
  while (el && !el.hasAttribute("data-panel")) el = side === "before" ? el.previousElementSibling : el.nextElementSibling;
  return el?.id || null;
}

function isAction(target: EventTarget | null) {
  return target instanceof Element && target.closest("[data-resizable-action]") !== null;
}

interface Drag {
  pointerId: number;
  start: number;
  session: Session;
  last: readonly number[];
  cursor: { cursor: string; userSelect: string } | null;
}

export function ResizableHandle({
  withHandle = false,
  collapseButton,
  collapseLabel,
  expandLabel,
  disabled: disabledProp = false,
  disableDoubleClick = false,
  preview,
  className,
  style,
  elementRef,
  children,
  onKeyDown,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  onPointerEnter,
  onPointerLeave,
  onDoubleClick,
  onFocus,
  onBlur,
  ...props
}: ResizableHandleProps) {
  const group = React.useContext(ResizableGroupContext);
  const controller = group?.controller;
  const msg = useYugenMessages("resizable", resizableMessagesEn);
  const orientation = group?.orientation ?? "horizontal";
  const horizontal = orientation === "horizontal";
  const mirrored = group?.mirrored ?? false;
  const disabled = disabledProp || (group?.disabled ?? false);
  const previewMode = group?.previewMode ?? "panel";
  const [element, setElement] = React.useState<HTMLDivElement | null>(null);
  const [ids, setIds] = React.useState<{ before: string | null; after: string | null }>({ before: null, after: null });
  const [active, setActive] = React.useState(false);
  const [hover, setHover] = React.useState(false);
  const [focus, setFocus] = React.useState(false);
  const [offset, setOffset] = React.useState<number | null>(null);
  const drag = React.useRef<Drag | null>(null);

  const setRefs = React.useCallback(
    (node: HTMLDivElement | null) => {
      setElement(node);
      setRef(elementRef, node);
    },
    [elementRef],
  );

  // The panels on each side, in DOM order (the logical order, also when RTL flips the layout).
  useIsomorphicLayoutEffect(() => {
    const before = element ? adjacentPanelId(element, "before") : null;
    const after = element ? adjacentPanelId(element, "after") : null;
    setIds((current) => (current.before === before && current.after === after ? current : { before, after }));
  });

  const targetId = collapseButton === "before" ? ids.before : collapseButton === "after" ? ids.after : null;
  const isCollapsedTarget = targetId ? (group?.state.limits[targetId]?.collapsed ?? false) : false;
  const toggle = (id: string | null) => {
    if (id) controller?.toggle(id, true);
  };

  const endDrag = (commit: boolean) => {
    const current = drag.current;
    if (!current) return;
    drag.current = null;
    if (element?.hasPointerCapture?.(current.pointerId)) element.releasePointerCapture(current.pointerId);
    if (current.cursor && typeof document !== "undefined") {
      document.documentElement.style.cursor = current.cursor.cursor;
      document.documentElement.style.userSelect = current.cursor.userSelect;
    }
    setActive(false);
    setOffset(null);
    group?.setResizing(false);
    if (!controller) return;
    if (commit && previewMode === "separator") controller.apply(current.session.ids, current.last, current.session.constraints);
    controller.settle(true);
  };

  // Unmounted mid-drag: give the page its cursor back.
  const setResizing = group?.setResizing;
  React.useEffect(
    () => () => {
      const current = drag.current;
      drag.current = null;
      if (current?.cursor) {
        document.documentElement.style.cursor = current.cursor.cursor;
        document.documentElement.style.userSelect = current.cursor.userSelect;
      }
      if (current) setResizing?.(false);
    },
    [setResizing],
  );

  const move = (session: Session, delta: number, trigger: "pointer" | "keyboard") => {
    const next = adjustLayout(session.sizes, session.constraints, session.pivot, delta, trigger);
    controller?.apply(session.ids, next, session.constraints);
    return next;
  };

  const state = disabled ? "disabled" : active ? "active" : focus ? "focus" : hover ? "hover" : "inactive";
  const limits = ids.before ? group?.state.limits[ids.before] : undefined;
  const valueNow = ids.before ? group?.state.layout?.[ids.before] : undefined;

  const horizontalIcon = (collapseButton === "before") !== isCollapsedTarget;
  const ChevronIcon = horizontal
    ? horizontalIcon
      ? ChevronLeft16Regular
      : ChevronRight16Regular
    : horizontalIcon
      ? ChevronUp16Regular
      : ChevronDown16Regular;

  const cursor = disabled || group?.disableCursor ? undefined : horizontal ? "col-resize" : "row-resize";
  const target = group?.target ?? DEFAULT_TARGET;

  return (
    <div
      {...props}
      ref={setRefs}
      role="separator"
      tabIndex={disabled ? -1 : 0}
      aria-orientation={horizontal ? "vertical" : "horizontal"}
      aria-controls={ids.before ?? undefined}
      aria-valuenow={valueNow === undefined ? undefined : Math.round(valueNow)}
      aria-valuemin={limits ? Math.round(limits.collapsible ? limits.collapsedSize : limits.min) : undefined}
      aria-valuemax={limits ? Math.round(limits.max) : undefined}
      aria-disabled={disabled || undefined}
      aria-keyshortcuts={collapseButton ? "Enter" : undefined}
      data-separator={state}
      data-mirrored={mirrored || undefined}
      style={
        {
          ...style,
          cursor,
          touchAction: "none",
          "--yugen-resize-fine": `${target.fine}px`,
          "--yugen-resize-coarse": `${target.coarse}px`,
          transform:
            offset === null ? style?.transform : horizontal ? `translateX(${offset}px)` : `translateY(${offset}px)`,
        } as React.CSSProperties
      }
      onFocus={(event) => {
        onFocus?.(event);
        if (event.target === event.currentTarget) setFocus(true);
      }}
      onBlur={(event) => {
        onBlur?.(event);
        setFocus(false);
      }}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        setHover(true);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        setHover(false);
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (event.defaultPrevented || disabled || event.button !== 0 || isAction(event.target) || !controller) return;
        const session = controller.session(event.currentTarget);
        if (!session) return;
        event.preventDefault();
        event.currentTarget.focus({ preventScroll: true });
        event.currentTarget.setPointerCapture?.(event.pointerId);
        let saved: Drag["cursor"] = null;
        if (cursor) {
          const root = document.documentElement.style;
          saved = { cursor: root.cursor, userSelect: root.userSelect };
          root.cursor = cursor;
          root.userSelect = "none";
        }
        drag.current = {
          pointerId: event.pointerId,
          start: horizontal ? event.clientX : event.clientY,
          session,
          last: session.sizes,
          cursor: saved,
        };
        setActive(true);
        group?.setResizing(true);
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        const current = drag.current;
        if (!current || event.pointerId !== current.pointerId) return;
        const { session } = current;
        const px = (horizontal ? event.clientX : event.clientY) - current.start;
        const delta = session.available > 0 ? ((px * session.sign) / session.available) * 100 : 0;
        if (previewMode === "separator") {
          current.last = adjustLayout(session.sizes, session.constraints, session.pivot, delta, "pointer");
          const moved = current.last[session.pivot] - session.sizes[session.pivot];
          setOffset(((moved * session.available) / 100) * session.sign);
        } else current.last = move(session, delta, "pointer");
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event);
        if (drag.current?.pointerId === event.pointerId) endDrag(true);
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        if (drag.current?.pointerId === event.pointerId) endDrag(true);
      }}
      onLostPointerCapture={(event) => {
        onLostPointerCapture?.(event);
        if (drag.current?.pointerId === event.pointerId) endDrag(true);
      }}
      onDoubleClick={(event) => {
        onDoubleClick?.(event);
        if (event.defaultPrevented || disabled || disableDoubleClick || isAction(event.target) || !controller) return;
        const session = controller.session(event.currentTarget);
        if (!session) return;
        // Back to the default size of the panel before the divider (or after it, when only that one has one).
        for (const index of [session.pivot, session.pivot + 1]) {
          const record = controller.panels.get(session.ids[index]);
          const size = toPercent(record?.options.defaultSize, session.available, record?.element);
          if (size === undefined) continue;
          controller.resize(session.ids[index], `${size}%`, true);
          break;
        }
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented || event.target !== event.currentTarget || disabled || !controller) return;
        if (event.key === "F6") {
          // Next (Shift: previous) divider of the same group.
          event.preventDefault();
          const all = Array.from(controller.element?.children ?? []).filter(
            (child): child is HTMLElement =>
              child instanceof HTMLElement && child.getAttribute("role") === "separator" && child.getAttribute("aria-disabled") !== "true",
          );
          const index = all.indexOf(event.currentTarget);
          if (all.length > 1 && index >= 0) all[(index + (event.shiftKey ? all.length - 1 : 1)) % all.length].focus({ preventScroll: true });
          return;
        }
        if (event.key === "Enter") {
          event.preventDefault();
          // The collapse button's panel, or else the panel before the divider.
          toggle(collapseButton ? targetId : ids.before);
          return;
        }
        const session = controller.session(event.currentTarget);
        if (!session) return;
        const back = horizontal ? "ArrowLeft" : "ArrowUp";
        const forward = horizontal ? "ArrowRight" : "ArrowDown";
        const sign = horizontal ? session.sign : 1;
        let delta: number | undefined;
        if (event.key === back) delta = -KEYBOARD_STEP * sign;
        else if (event.key === forward) delta = KEYBOARD_STEP * sign;
        else if (event.key === "Home") delta = -100;
        else if (event.key === "End") delta = 100;
        if (delta === undefined) return;
        event.preventDefault();
        move(session, delta, "keyboard");
        controller.settle(true);
      }}
      className={cn(
        "group/handle relative flex shrink-0 items-center justify-center bg-stroke-2",
        "transition-colors duration-faster ease-easy-ease",
        // A horizontal group has a vertical divider (aria-orientation="vertical") and the other way round.
        "aria-[orientation=vertical]:w-px aria-[orientation=horizontal]:h-px",
        // A wider hit area than the 1px line (resizeTargetMinimumSize).
        "before:absolute aria-[orientation=vertical]:before:inset-y-0 aria-[orientation=vertical]:before:left-1/2 aria-[orientation=vertical]:before:w-(--yugen-resize-fine) aria-[orientation=vertical]:before:-translate-x-1/2",
        "aria-[orientation=horizontal]:before:inset-x-0 aria-[orientation=horizontal]:before:top-1/2 aria-[orientation=horizontal]:before:h-(--yugen-resize-fine) aria-[orientation=horizontal]:before:-translate-y-1/2",
        "pointer-coarse:aria-[orientation=vertical]:before:w-(--yugen-resize-coarse) pointer-coarse:aria-[orientation=horizontal]:before:h-(--yugen-resize-coarse)",
        "hover:bg-brand-stroke focus-visible:bg-brand-stroke data-[separator=active]:bg-brand-stroke data-[separator=hover]:bg-brand-stroke",
        "data-[separator=disabled]:bg-stroke-disabled",
        className,
      )}
    >
      {withHandle && (
        <span
          className={cn(
            "z-10 flex h-4 w-3 shrink-0 items-center justify-center rounded-small border border-stroke-1 bg-background-1 text-foreground-3",
            "transition-colors duration-faster ease-easy-ease group-aria-[orientation=horizontal]/handle:rotate-90",
            "group-data-[separator=active]/handle:border-brand-stroke group-data-[separator=active]/handle:text-brand-foreground-1",
          )}
        >
          <ReOrderDotsVertical16Regular className="size-2.5" />
        </span>
      )}
      {collapseButton && (
        // The pointer copy of Enter on the divider: hidden from the accessibility tree and not focusable
        // (a span, not a button: the divider is already the control and must not contain focusable elements — axe nested-interactive).
        <span
          aria-hidden
          data-resizable-action=""
          title={isCollapsedTarget ? (expandLabel ?? msg.expand) : (collapseLabel ?? msg.collapse)}
          onClick={() => {
            toggle(targetId);
            element?.focus({ preventScroll: true });
          }}
          className={cn(
            "absolute z-10 flex size-5 cursor-pointer items-center justify-center rounded-circular border border-stroke-1 bg-background-1 text-foreground-2 shadow-2",
            "transition-colors duration-faster ease-easy-ease hover:border-brand-stroke hover:text-brand-foreground-1 active:bg-background-1-pressed",
            // When its panel is collapsed to 0 the divider sits on the group's edge: move the button inside.
            horizontal
              ? cn("top-3", !isCollapsedTarget ? "left-1/2 -translate-x-1/2" : collapseButton === "before" ? "inset-s-0" : "inset-e-0")
              : cn("inset-s-3", !isCollapsedTarget ? "top-1/2 -translate-y-1/2" : collapseButton === "before" ? "top-0" : "bottom-0"),
          )}
        >
          <ChevronIcon className={cn("size-3", horizontal && mirrored && "-scale-x-100")} />
        </span>
      )}
      {active && previewMode === "separator" ? preview : null}
      {children}
    </div>
  );
}
