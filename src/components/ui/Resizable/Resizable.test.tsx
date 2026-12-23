import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act, fireEvent, render } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { captureConsole } from "@/test/consoleCapture";
import { renderOnServer } from "@/test/serverRender";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  type ResizableGroupHandle,
  type ResizablePanelGroupProps,
  type ResizablePanelHandle,
} from "./Resizable";

const KEY = "react-resizable-panels:bo-cuc";

/** Đọc kích thước hiển thị mà không khóa vào cách thư viện biểu diễn flexGrow.
 * v4.26+ dùng hệ số phân số (0.25), các bản cũ dùng số phần trăm (25). */
function percent(container: ParentNode, id: string) {
  const panel = container.querySelector<HTMLElement>(`[data-panel][id="${id}"]`);
  if (!panel) throw new Error(`Không thấy panel ${id}`);
  const value = Number(panel.style.flexGrow);
  return value <= 1 ? value * 100 : value;
}

function Layout(props: Partial<ResizablePanelGroupProps>) {
  return (
    <ResizablePanelGroup orientation="horizontal" persistKey="bo-cuc" {...props}>
      <ResizablePanel id="a" defaultSize="40%">
        A
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel id="b" defaultSize="60%">
        B
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

describe("ResizablePanelGroup persistKey", () => {
  it("render thuần client: khôi phục bố cục đã lưu ngay từ lần mount đầu", async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ a: 25, b: 75 }));
    const setLayout = vi.fn();
    const { container } = render(
      <Layout groupRef={(handle) => {
        if (handle) vi.spyOn(handle, "setLayout").mockImplementation(setLayout);
      }} />,
    );
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 150));
    });
    expect(percent(container, "a")).toBeCloseTo(25, 0);
    expect(percent(container, "b")).toBeCloseTo(75, 0);
    // Không qua hydration → không cần áp lại bằng API mệnh lệnh.
    expect(setLayout).not.toHaveBeenCalled();
  });

  it("SSR + hydration: HTML server không phụ thuộc localStorage, không lệch hydration, bố cục đã lưu được áp sau đó", async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ a: 25, b: 75 }));
    const html = renderOnServer(<Layout />);
    const container = document.createElement("div");
    container.innerHTML = html;
    document.body.appendChild(container);
    // Server không đọc được localStorage → không có 25 / 75 trong HTML.
    expect(container.querySelector<HTMLElement>('[data-panel][id="a"]')?.style.flexGrow).not.toBe("25");

    const onRecoverableError = vi.fn();
    const capture = captureConsole();
    let root: ReturnType<typeof hydrateRoot> | undefined;
    try {
      await act(async () => {
        root = hydrateRoot(container, <Layout />, { onRecoverableError });
        await new Promise((resolve) => setTimeout(resolve, 150));
      });
    } finally {
      capture.restore();
    }
    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(capture.errors.filter((m) => /did not match|hydrat/i.test(m))).toEqual([]);
    expect(percent(container, "a")).toBeCloseTo(25, 0);
    expect(percent(container, "b")).toBeCloseTo(75, 0);

    // Bố cục mặc định lúc hydration không ghi đè bố cục đã lưu.
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 150));
    });
    expect(JSON.parse(window.localStorage.getItem(KEY) ?? "{}")).toEqual({ a: 25, b: 75 });

    act(() => root?.unmount());
    container.remove();
  });

  it("defaultLayout truyền vào thắng bố cục đã lưu", async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ a: 25, b: 75 }));
    const { container } = render(<Layout defaultLayout={{ a: 70, b: 30 }} />);
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 150));
    });
    expect(percent(container, "a")).toBeCloseTo(70, 0);
  });

  it("khôi phục đúng layout khi id panel là số dạng chuỗi giống số nguyên", async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ "10": 25, "2": 75 }));
    const { container } = render(
      <ResizablePanelGroup orientation="horizontal" persistKey="bo-cuc">
        <ResizablePanel id="10" defaultSize="40%">A</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel id="2" defaultSize="60%">B</ResizablePanel>
      </ResizablePanelGroup>,
    );
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 150));
    });
    expect(percent(container, "10")).toBeCloseTo(25, 0);
    expect(percent(container, "2")).toBeCloseTo(75, 0);
  });

  it("groupRef của người dùng vẫn nhận API mệnh lệnh", () => {
    const handles: (ResizableGroupHandle | null)[] = [];
    render(
      <Layout
        groupRef={(handle) => {
          handles.push(handle);
        }}
      />,
    );
    expect(typeof handles[0]?.setLayout).toBe("function");
    expect(typeof handles[0]?.getLayout).toBe("function");
  });
});

/* ------------------------------------------------------------------ own splitter (#356) */
function sizeOf(container: ParentNode, id: string) {
  return percent(container, id);
}

function separators(container: ParentNode) {
  return Array.from(container.querySelectorAll<HTMLElement>("[role=separator]"));
}

/** jsdom has no layout: give the group a width so pointer deltas turn into percentages. */
function setWidth(container: ParentNode, width: number) {
  const group = container.querySelector<HTMLElement>("[data-group]")!;
  Object.defineProperty(group, "clientWidth", { configurable: true, value: width });
  Object.defineProperty(group, "clientHeight", { configurable: true, value: width });
  return group;
}

function Sidebar(props: Partial<ResizablePanelGroupProps> & { collapseButton?: "before" | "after"; panel?: React.ComponentProps<typeof ResizablePanel> }) {
  const { collapseButton, panel, ...group } = props;
  return (
    <ResizablePanelGroup orientation="horizontal" {...group}>
      <ResizablePanel id="side" defaultSize="30%" minSize="20%" maxSize="60%" collapsible {...panel}>
        Side
      </ResizablePanel>
      <ResizableHandle collapseButton={collapseButton} />
      <ResizablePanel id="main" defaultSize="70%">
        Main
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

describe("ResizableHandle keyboard", () => {
  it("moves by 5% with the arrows, to the limits with Home / End, and reports each change once", () => {
    const changed = vi.fn();
    const { container } = render(<Sidebar onLayoutChanged={changed} />);
    const [handle] = separators(container);
    expect(handle).toHaveAttribute("aria-valuenow", "30");
    expect(handle).toHaveAttribute("aria-valuemin", "0");
    expect(handle).toHaveAttribute("aria-valuemax", "60");
    expect(handle).toHaveAttribute("aria-controls", "side");
    expect(handle).toHaveAttribute("aria-orientation", "vertical");
    expect(handle).toHaveAttribute("tabindex", "0");

    fireEvent.keyDown(handle, { key: "ArrowRight" });
    expect(sizeOf(container, "side")).toBeCloseTo(35, 3);
    expect(changed).toHaveBeenLastCalledWith({ side: 35, main: 65 }, { isUserInteraction: true, requestedLayout: undefined });
    fireEvent.keyDown(handle, { key: "ArrowLeft" });
    expect(sizeOf(container, "side")).toBeCloseTo(30, 3);
    fireEvent.keyDown(handle, { key: "ArrowUp" });
    expect(sizeOf(container, "side")).toBeCloseTo(30, 3);
    fireEvent.keyDown(handle, { key: "End" });
    expect(sizeOf(container, "side")).toBeCloseTo(60, 3);
    fireEvent.keyDown(handle, { key: "Home" });
    expect(sizeOf(container, "side")).toBeCloseTo(0, 3);
    expect(changed).toHaveBeenCalledTimes(4);
    fireEvent.keyDown(handle, { key: "a" });
    expect(changed).toHaveBeenCalledTimes(4);
  });

  it("Enter collapses the panel before the divider and opens it at its last size", () => {
    const { container } = render(<Sidebar />);
    const [handle] = separators(container);
    fireEvent.keyDown(handle, { key: "ArrowRight" });
    fireEvent.keyDown(handle, { key: "Enter" });
    expect(sizeOf(container, "side")).toBeCloseTo(0, 3);
    fireEvent.keyDown(handle, { key: "Enter" });
    expect(sizeOf(container, "side")).toBeCloseTo(35, 3);
  });

  it("uses the vertical arrows in a vertical group", () => {
    const { container } = render(
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel id="top" defaultSize="50%">Top</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel id="bottom" defaultSize="50%">Bottom</ResizablePanel>
      </ResizablePanelGroup>,
    );
    const [handle] = separators(container);
    expect(handle).toHaveAttribute("aria-orientation", "horizontal");
    fireEvent.keyDown(handle, { key: "ArrowDown" });
    expect(sizeOf(container, "top")).toBeCloseTo(55, 3);
    fireEvent.keyDown(handle, { key: "ArrowUp" });
    fireEvent.keyDown(handle, { key: "ArrowUp" });
    expect(sizeOf(container, "top")).toBeCloseTo(45, 3);
  });

  it("F6 moves to the next divider of the group, Shift+F6 back", () => {
    const { container } = render(
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel id="a" defaultSize="30%">A</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel id="b" defaultSize="40%">B</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel id="c" defaultSize="30%">C</ResizablePanel>
      </ResizablePanelGroup>,
    );
    const [first, second] = separators(container);
    first.focus();
    fireEvent.keyDown(first, { key: "F6" });
    expect(second).toHaveFocus();
    fireEvent.keyDown(second, { key: "F6", shiftKey: true });
    expect(first).toHaveFocus();
    expect(first).toHaveAttribute("data-separator", "focus");
  });

  it("a disabled group or divider does not move", () => {
    const { container, rerender } = render(<Sidebar disabled />);
    const [handle] = separators(container);
    expect(handle).toHaveAttribute("data-separator", "disabled");
    expect(handle).toHaveAttribute("aria-disabled", "true");
    expect(handle).toHaveAttribute("tabindex", "-1");
    fireEvent.keyDown(handle, { key: "ArrowRight" });
    expect(sizeOf(container, "side")).toBeCloseTo(30, 3);
    rerender(<Sidebar />);
    expect(handle).toHaveAttribute("data-separator", "inactive");
  });

  it("the user's onKeyDown can take over a key", () => {
    const { container } = render(
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel id="a" defaultSize="50%">A</ResizablePanel>
        <ResizableHandle onKeyDown={(event) => event.preventDefault()} />
        <ResizablePanel id="b" defaultSize="50%">B</ResizablePanel>
      </ResizablePanelGroup>,
    );
    fireEvent.keyDown(separators(container)[0], { key: "ArrowRight" });
    expect(sizeOf(container, "a")).toBeCloseTo(50, 3);
  });
});

describe("ResizableHandle pointer", () => {
  it("drags the divider, reports every step and the end once", () => {
    const change = vi.fn();
    const changed = vi.fn();
    const { container } = render(<Sidebar onLayoutChange={change} onLayoutChanged={changed} />);
    setWidth(container, 1000);
    const [handle] = separators(container);
    fireEvent.pointerEnter(handle);
    expect(handle).toHaveAttribute("data-separator", "hover");
    fireEvent.pointerDown(handle, { button: 0, pointerId: 1, clientX: 300 });
    expect(handle).toHaveAttribute("data-separator", "active");
    expect(container.querySelector("[data-group]")).toHaveAttribute("data-resizing", "true");
    expect(document.documentElement.style.cursor).toBe("col-resize");
    fireEvent.pointerMove(handle, { pointerId: 1, clientX: 350 });
    fireEvent.pointerMove(handle, { pointerId: 2, clientX: 900 });
    fireEvent.pointerMove(handle, { pointerId: 1, clientX: 400 });
    expect(sizeOf(container, "side")).toBeCloseTo(40, 3);
    expect(change).toHaveBeenCalledTimes(2);
    expect(changed).not.toHaveBeenCalled();
    fireEvent.pointerUp(handle, { pointerId: 1, clientX: 400 });
    expect(changed).toHaveBeenCalledTimes(1);
    expect(changed).toHaveBeenLastCalledWith({ side: 40, main: 60 }, { isUserInteraction: true, requestedLayout: undefined });
    expect(document.documentElement.style.cursor).toBe("");
    expect(container.querySelector("[data-group]")).not.toHaveAttribute("data-resizing");
    // The divider took focus for the keyboard.
    expect(handle).toHaveAttribute("data-separator", "focus");
    fireEvent.blur(handle);
    fireEvent.pointerLeave(handle);
    expect(handle).toHaveAttribute("data-separator", "inactive");
  });

  it("collapses past the threshold and follows the pointer back", () => {
    const { container } = render(<Sidebar />);
    setWidth(container, 1000);
    const [handle] = separators(container);
    fireEvent.pointerDown(handle, { button: 0, pointerId: 1, clientX: 300 });
    fireEvent.pointerMove(handle, { pointerId: 1, clientX: 150 });
    expect(sizeOf(container, "side")).toBeCloseTo(20, 3);
    fireEvent.pointerMove(handle, { pointerId: 1, clientX: 50 });
    expect(sizeOf(container, "side")).toBeCloseTo(0, 3);
    fireEvent.pointerCancel(handle, { pointerId: 1 });
    expect(handle).toHaveAttribute("data-separator", "focus");
  });

  it("ignores other buttons, the collapse button and disableCursor keeps the cursor", () => {
    const { container } = render(<Sidebar collapseButton="before" disableCursor />);
    setWidth(container, 1000);
    const [handle] = separators(container);
    expect(handle.style.cursor).toBe("");
    fireEvent.pointerDown(handle, { button: 2, pointerId: 1, clientX: 300 });
    expect(handle).not.toHaveAttribute("data-separator", "active");
    fireEvent.pointerDown(handle.querySelector("[data-resizable-action]")!, { button: 0, pointerId: 1, clientX: 300 });
    expect(handle).not.toHaveAttribute("data-separator", "active");
    fireEvent.pointerDown(handle, { button: 0, pointerId: 1, clientX: 300 });
    expect(document.documentElement.style.cursor).toBe("");
    fireEvent.lostPointerCapture(handle, { pointerId: 1 });
    expect(handle).toHaveAttribute("data-separator", "focus");
  });

  it('resizePreviewMode="separator" moves only the divider until release', () => {
    const { container } = render(
      <ResizablePanelGroup orientation="horizontal" resizePreviewMode="separator">
        <ResizablePanel id="a" defaultSize="50%">A</ResizablePanel>
        <ResizableHandle preview={<span data-testid="preview" />} />
        <ResizablePanel id="b" defaultSize="50%">B</ResizablePanel>
      </ResizablePanelGroup>,
    );
    setWidth(container, 1000);
    const [handle] = separators(container);
    fireEvent.pointerDown(handle, { button: 0, pointerId: 1, clientX: 500 });
    fireEvent.pointerMove(handle, { pointerId: 1, clientX: 600 });
    expect(sizeOf(container, "a")).toBeCloseTo(50, 3);
    expect(handle.style.transform).toBe("translateX(100px)");
    expect(container.querySelector("[data-testid=preview]")).not.toBeNull();
    fireEvent.pointerUp(handle, { pointerId: 1 });
    expect(sizeOf(container, "a")).toBeCloseTo(60, 3);
    expect(handle.style.transform).toBe("");
    expect(container.querySelector("[data-testid=preview]")).toBeNull();
  });

  it("double-click resets the panel to its default size, unless turned off", () => {
    const { container, rerender } = render(<Sidebar />);
    const [handle] = separators(container);
    fireEvent.keyDown(handle, { key: "End" });
    fireEvent.doubleClick(handle);
    expect(sizeOf(container, "side")).toBeCloseTo(30, 3);
    rerender(
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel id="side">Side</ResizablePanel>
        <ResizableHandle disableDoubleClick />
        <ResizablePanel id="main">Main</ResizablePanel>
      </ResizablePanelGroup>,
    );
    const [fresh] = separators(container);
    fireEvent.keyDown(fresh, { key: "ArrowRight" });
    fireEvent.doubleClick(fresh);
    expect(sizeOf(container, "side")).toBeCloseTo(55, 3);
  });

  it("unmounting mid-drag gives the cursor back", () => {
    const { container, unmount } = render(<Sidebar />);
    setWidth(container, 1000);
    fireEvent.pointerDown(separators(container)[0], { button: 0, pointerId: 1, clientX: 300 });
    expect(document.documentElement.style.cursor).toBe("col-resize");
    unmount();
    expect(document.documentElement.style.cursor).toBe("");
  });
});

describe("Resizable imperative API", () => {
  it("panelRef collapses, expands, resizes and reads the size; onResize follows", () => {
    let api: ResizablePanelHandle | null = null;
    const onResize = vi.fn();
    const { container } = render(
      <Sidebar
        panel={{
          panelRef: (handle) => {
            api = handle;
          },
          onResize,
        }}
      />,
    );
    expect(onResize).toHaveBeenLastCalledWith({ asPercentage: 30, inPixels: 0 }, "side", undefined);
    act(() => api!.collapse());
    expect(api!.isCollapsed()).toBe(true);
    expect(api!.getSize().asPercentage).toBeCloseTo(0, 3);
    act(() => api!.collapse());
    act(() => api!.expand());
    expect(sizeOf(container, "side")).toBeCloseTo(30, 3);
    act(() => api!.expand());
    act(() => api!.resize("45%"));
    expect(sizeOf(container, "side")).toBeCloseTo(45, 3);
    act(() => api!.resize(200));
    expect(sizeOf(container, "side")).toBeCloseTo(45, 3);
    expect(onResize).toHaveBeenLastCalledWith({ asPercentage: 45, inPixels: 0 }, "side", { asPercentage: 30, inPixels: 0 });
  });

  it("groupRef applies a layout within the limits and reports what was asked for", () => {
    let api: ResizableGroupHandle | null = null;
    const changed = vi.fn();
    render(
      <Sidebar
        onLayoutChanged={changed}
        groupRef={(handle) => {
          api = handle;
        }}
      />,
    );
    expect(api!.getLayout()).toEqual({ side: 30, main: 70 });
    let applied: ReturnType<ResizableGroupHandle["setLayout"]> | undefined;
    act(() => {
      applied = api!.setLayout({ side: 90, main: 10 });
    });
    expect(applied).toEqual({ side: 60, main: 40 });
    expect(changed).toHaveBeenLastCalledWith({ side: 60, main: 40 }, { isUserInteraction: false, requestedLayout: { side: 90, main: 10 } });
  });

  it("the collapse button toggles the panel after the divider", () => {
    const { container } = render(
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel id="editor" defaultSize="70%">Editor</ResizablePanel>
        <ResizableHandle collapseButton="after" collapseLabel="Hide" expandLabel="Show" />
        <ResizablePanel id="terminal" defaultSize="30%" minSize="20%" collapsible>Terminal</ResizablePanel>
      </ResizablePanelGroup>,
    );
    const [handle] = separators(container);
    const button = handle.querySelector<HTMLElement>("[data-resizable-action]")!;
    expect(button).toHaveAttribute("title", "Hide");
    fireEvent.click(button);
    expect(sizeOf(container, "terminal")).toBeCloseTo(0, 3);
    expect(button).toHaveAttribute("title", "Show");
    expect(handle).toHaveFocus();
    fireEvent.keyDown(handle, { key: "Enter" });
    expect(sizeOf(container, "terminal")).toBeCloseTo(30, 3);
  });
});

describe("Resizable layout", () => {
  it("lays out again when a panel mounts or unmounts", () => {
    function Panels({ third }: { third: boolean }) {
      return (
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel id="a" defaultSize="50%">A</ResizablePanel>
          <ResizableHandle />
          <ResizablePanel id="b" defaultSize="50%">B</ResizablePanel>
          {third && <ResizableHandle />}
          {third && (
            <ResizablePanel id="c" defaultSize="20%" minSize="20%">
              C
            </ResizablePanel>
          )}
        </ResizablePanelGroup>
      );
    }
    const { container, rerender } = render(<Panels third={false} />);
    rerender(<Panels third />);
    const total = ["a", "b", "c"].reduce((sum, id) => sum + sizeOf(container, id), 0);
    expect(total).toBeCloseTo(100, 3);
    expect(sizeOf(container, "c")).toBeCloseTo(20, 3);
    rerender(<Panels third={false} />);
    expect(sizeOf(container, "a") + sizeOf(container, "b")).toBeCloseTo(100, 3);
  });

  it("waits for a measured group before laying out pixel sizes, then keeps pixel-sized panels on resize", () => {
    let notify: (() => void) | undefined;
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          notify = callback;
        }
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    try {
      const { container } = render(
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel id="nav" defaultSize={200} minSize={100} groupResizeBehavior="preserve-pixel-size">
            Nav
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel id="body">Body</ResizablePanel>
        </ResizablePanelGroup>,
      );
      const nav = container.querySelector<HTMLElement>('[data-panel][id="nav"]')!;
      expect(nav.style.flexBasis).toBe("200px");
      expect(nav.style.flexGrow).toBe("0");
      const body = container.querySelector<HTMLElement>('[data-panel][id="body"]')!;
      expect(body.style.flexGrow).toBe("1");

      setWidth(container, 1000);
      act(() => notify?.());
      expect(sizeOf(container, "nav")).toBeCloseTo(20, 3);
      setWidth(container, 500);
      act(() => notify?.());
      expect(sizeOf(container, "nav")).toBeCloseTo(40, 3);
      act(() => notify?.());
      expect(sizeOf(container, "nav")).toBeCloseTo(40, 3);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("panels share the space when they have no default size, and a lone panel is fine", () => {
    const { container } = render(
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel id="a">A</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel id="b">B</ResizablePanel>
      </ResizablePanelGroup>,
    );
    expect(sizeOf(container, "a")).toBeCloseTo(50, 3);
    const lone = render(<ResizablePanel id="x">X</ResizablePanel>);
    expect(lone.container.querySelector("[data-panel]")).not.toBeNull();
  });

  it("ignores a saved layout that is not a size map", async () => {
    window.localStorage.setItem(KEY, JSON.stringify({ a: "wide", b: 75 }));
    const { container } = render(<Layout />);
    expect(percent(container, "a")).toBeCloseTo(40, 0);
    window.localStorage.setItem(KEY, JSON.stringify([25, 75]));
    const again = render(<Layout />);
    expect(percent(again.container, "a")).toBeCloseTo(40, 0);
    window.localStorage.setItem(KEY, "{not json");
    const broken = render(<Layout />);
    expect(percent(broken.container, "a")).toBeCloseTo(40, 0);
  });
});
