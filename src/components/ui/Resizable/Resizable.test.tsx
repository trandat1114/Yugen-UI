import { describe, expect, it, vi } from "vitest";
import { act, render } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { captureConsole } from "@/test/consoleCapture";
import { renderOnServer } from "@/test/serverRender";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  type ResizableGroupHandle,
  type ResizablePanelGroupProps,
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
