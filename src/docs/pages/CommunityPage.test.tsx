import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SUPPORT, type Supporter } from "../support";
import { CommunityPage } from "./CommunityPage";

const config = (over: Partial<typeof SUPPORT>): typeof SUPPORT => ({
  ...SUPPORT,
  links: [],
  qr: undefined,
  message: null,
  supporters: [] as Supporter[],
  ...over,
});

function supportCard() {
  const ways = document.getElementById("ways");
  expect(ways).not.toBeNull();
  return ways!;
}

describe("Community support card (#508)", () => {
  it("previews both configured channels and keeps one primary CTA", () => {
    render(
      <CommunityPage
        support={
          config({
            links: [{ label: "GitHub Sponsors", href: "https://github.com/sponsors/trandat1114" }],
            qr: { src: "support/vietqr.png", alt: { en: "VietQR", vi: "VietQR" } },
          })
        }
      />,
    );
    const card = supportCard();
    const channels = within(card).getByRole("list", { name: "Ủng hộ Yugen UI" });
    expect(within(channels).getByText("VietQR")).toBeInTheDocument();
    expect(within(channels).getByText("GitHub Sponsors")).toBeInTheDocument();
    expect(within(card).getAllByRole("link", { name: "Mở trang ủng hộ" })).toHaveLength(1);
  });

  it("renders only the channel that is configured", () => {
    const { rerender } = render(
      <CommunityPage
        support={config({ qr: { src: "support/vietqr.png", alt: { en: "VietQR", vi: "VietQR" } } })}
      />,
    );
    let channels = within(supportCard()).getByRole("list", { name: "Ủng hộ Yugen UI" });
    expect(within(channels).getByText("VietQR")).toBeInTheDocument();
    expect(within(channels).queryByText("GitHub Sponsors")).toBeNull();

    rerender(
      <CommunityPage
        support={config({ links: [{ label: "GitHub Sponsors", href: "https://github.com/sponsors/trandat1114" }] })}
      />,
    );
    channels = within(supportCard()).getByRole("list", { name: "Ủng hộ Yugen UI" });
    expect(within(channels).queryByText("VietQR")).toBeNull();
    expect(within(channels).getByText("GitHub Sponsors")).toBeInTheDocument();
  });

  it("hides the support card when support is not configured", () => {
    render(<CommunityPage support={config({})} />);
    expect(screen.queryByText("Ủng hộ Yugen UI")).toBeNull();
    expect(screen.queryByRole("link", { name: "Mở trang ủng hộ" })).toBeNull();
  });
});
