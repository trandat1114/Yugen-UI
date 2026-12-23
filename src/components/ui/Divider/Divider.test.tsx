import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Divider } from "./Divider";

describe("Divider orientation", () => {
  it("mặc định ngang; orientation=\"vertical\" là đường kẻ dọc", () => {
    render(
      <>
        <Divider data-testid="h" />
        <Divider data-testid="v" orientation="vertical" />
      </>,
    );
    expect(screen.getByTestId("h")).toHaveAttribute("aria-orientation", "horizontal");
    expect(screen.getByTestId("v")).toHaveAttribute("aria-orientation", "vertical");
    expect(screen.getByTestId("v")).toHaveClass("flex-col");
  });
});
