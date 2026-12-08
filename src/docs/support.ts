/**
 * Support page (#183). The page goes live when a real payment link or VietQR is configured: /support and /vi/support
 * are routed, prerendered and in the sitemap, and the footer links to them. While both are empty, /support is a 404
 * and nothing links to it. The page may also send a post-donation acknowledgement to the private supporter API;
 * that form records no payment credentials and does not process a payment. Fill in only real accounts (no guessed URLs);
 * also add `.github/FUNDING.yml` for the repository's Sponsor button.
 *
 *   links: [{ label: "GitHub Sponsors", href: "https://github.com/sponsors/<user>" }]
 */
export interface SupportLink {
  /** Platform name, shown as is in both languages (Buy Me a Coffee, Ko-fi, GitHub Sponsors…). */
  label: string;
  /** https URL of the payment site. The docs never host a payment form; the acknowledgement form is separate. */
  href: string;
  /** One short line under the label, e.g. "Monthly or one-time". */
  note?: { en: string; vi: string };
}

export interface Supporter {
  name: string;
  href?: string;
  /** Public GitHub handle, when the supporter chose GitHub recognition. */
  githubHandle?: string;
  /** A GitHub-hosted avatar URL, when available from the public feed. */
  avatarUrl?: string;
}

export interface SupportQr {
  /** Path relative to the public directory, without the deployment base path. */
  src: string;
  alt: { en: string; vi: string };
  message?: { en: string; vi: string };
}

export const SUPPORT: {
  links: SupportLink[];
  qr?: SupportQr;
  /** The maintainer's own words. Falls back to a neutral line when null. */
  message: { en: string; vi: string } | null;
  /** Short neutral note under the lead, e.g. a payment route that just opened or one that is limited. */
  notice?: { en: string; vi: string } | null;
  supporters: Supporter[];
} = {
  links: [
    {
      label: "GitHub Sponsors",
      href: "https://github.com/sponsors/trandat1114",
      note: {
        en: "International support is acknowledged automatically from GitHub Sponsors events.",
        vi: "Ủng hộ quốc tế được tự động ghi nhận từ sự kiện GitHub Sponsors.",
      },
    },
  ],
  qr: {
    src: "support/vietqr.png",
    alt: {
      en: "VietQR code for supporting Yugen UI",
      vi: "Mã VietQR để ủng hộ Yugen UI",
    },
  },
  message: {
    en: "If Yugen UI makes your work a little easier, a coffee is a kind way to say thanks.",
    vi: "Nếu Yugen UI giúp bạn làm việc nhẹ hơn, một ly cà phê là lời cảm ơn chân thành.",
  },
  notice: {
    en: "You can now support Yugen UI through GitHub Sponsors from any country. VietQR is still available for VND.",
    vi: "Giờ bạn có thể ủng hộ Yugen UI qua GitHub Sponsors từ mọi quốc gia. VietQR vẫn dùng cho ủng hộ bằng VND.",
  },
  supporters: [],
};

export const supportEnabled = (support = SUPPORT) =>
  support.links.some((l) => /^https:\/\//.test(l.href)) || Boolean(support.qr?.src);
