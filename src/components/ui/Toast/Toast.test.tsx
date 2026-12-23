import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { act, render, screen, within } from "@testing-library/react";
import { YugenProvider } from "../YugenProvider/YugenProvider";
import { Toaster, dismissAllToasts, toast, useToast } from "./Toast";

function show(options: Parameters<typeof toast>[0]) {
  act(() => {
    toast(options);
  });
  return screen.getByText(String(options.title)).closest("li") as HTMLElement;
}

const closeButton = (item: HTMLElement) => within(item).queryByRole("button", { name: "Đóng thông báo" });

describe("Toast dismissible", () => {
  beforeEach(() => {
    render(<Toaster />);
  });
  afterEach(() => {
    act(() => dismissAllToasts());
  });

  it("mặc định có nút đóng; dismissible: false ẩn nút", () => {
    expect(closeButton(show({ toastId: "a", title: "Có nút" }))).toBeInTheDocument();
    expect(closeButton(show({ toastId: "b", title: "Không nút", dismissible: false }))).toBeNull();
  });
});

describe("toast() và useToast().dispatchToast", () => {
  beforeEach(() => {
    render(<Toaster />);
  });
  afterEach(() => {
    act(() => dismissAllToasts());
  });

  it("cả hai đều hiện toast", () => {
    let api: ReturnType<typeof useToast> | undefined;
    function Probe() {
      api = useToast();
      return null;
    }
    render(<Probe />);
    act(() => {
      toast({ toastId: "z", title: "Helper" });
      api?.dispatchToast({ toastId: "w", title: "Hook" });
    });
    for (const title of ["Helper", "Hook"]) expect(screen.getByText(title)).toBeInTheDocument();
  });
});

describe("<Toaster /> trong YugenProvider gốc", () => {
  afterEach(() => {
    act(() => dismissAllToasts());
  });

  it("toast() gọi trước khi Toaster mount vẫn hiện khi nó mount", () => {
    toast({ toastId: "before", title: "Gọi trước khi render" });
    render(
      <YugenProvider>
        <p>Nội dung</p>
        <Toaster />
      </YugenProvider>,
    );
    expect(screen.getByText("Nội dung")).toBeInTheDocument();
    expect(screen.getByText("Gọi trước khi render")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: /F8/ })).toBeInTheDocument();
  });
});
