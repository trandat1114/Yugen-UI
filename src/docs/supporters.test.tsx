import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SupporterChip, avatarUrlOf, githubHandleOf, parseRemoteSupporter, profileUrlOf } from "./supporters";

describe("supporters (#507)", () => {
  it("accepts only GitHub identity and avatar URLs", () => {
    const supporter = { name: "Octocat", href: "https://github.com/octocat" };
    expect(githubHandleOf(supporter)).toBe("octocat");
    expect(profileUrlOf({ ...supporter, href: "https://evil.example/octocat" }, "octocat")).toBe("https://github.com/octocat");
    expect(avatarUrlOf({ ...supporter, avatarUrl: "https://evil.example/avatar.png" }, "octocat")).toBe("https://github.com/octocat.png?size=80");
    expect(avatarUrlOf({ ...supporter, avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4" }, "octocat")).toBe(
      "https://avatars.githubusercontent.com/u/1?v=4",
    );
  });

  it("normalizes remote data without exposing unrelated fields", () => {
    expect(
      parseRemoteSupporter({
        name: " Octocat ",
        href: "javascript:alert(1)",
        githubHandle: "@octocat",
        avatarUrl: "https://evil.example/avatar.png",
        amount: 5000,
        message: "private",
      }),
    ).toEqual({ name: "Octocat", href: "https://github.com/octocat", githubHandle: "octocat" });
  });

  it("keeps a text fallback when a GitHub avatar fails", async () => {
    const { container } = render(
      <ul>
        <SupporterChip supporter={{ name: "Octocat", href: "https://github.com/octocat" }} />
      </ul>,
    );
    const image = container.querySelector('img[src="https://github.com/octocat.png?size=80"]');
    expect(image).toBeTruthy();
    fireEvent.error(image!);
    await waitFor(() => expect(screen.getByText("OC")).toBeInTheDocument());
    expect(screen.getByRole("link", { name: "Octocat" })).toHaveAttribute("href", "https://github.com/octocat");
  });

  it("does not turn an unvalidated href into a link", () => {
    render(
      <ul>
        <SupporterChip supporter={{ name: "Named supporter", href: "https://evil.example" }} />
      </ul>,
    );
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.getByText("Named supporter")).toBeInTheDocument();
  });
});
