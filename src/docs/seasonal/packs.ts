import type { SeasonalLocale, SeasonalPack } from "./manifest";

/**
 * What each pack ships with the docs build (#518): copy, link cards and artwork. The manifest picks among these and
 * may override the title and text; it never supplies URLs, markup or styles. Adding a pack = an entry here, its keys in
 * manifest.ts › PACK_ALLOWLIST, its assets under public/seasonal/, and the same pack in the analytics schema.
 */

type Localized = Record<SeasonalLocale, string>;

export interface SeasonalCard {
  title: Localized;
  body: Localized;
  href: string;
}

export interface SeasonalPackContent {
  title: Localized;
  body: Localized;
  cards: readonly SeasonalCard[];
}

/** Hero artwork comes in two widths; object artwork in one. Sizes from public/seasonal/*.webp. */
export const SEASONAL_ASSETS: Record<string, { widths: readonly number[]; ratio: number }> = {
  "winter-christmas": { widths: [720, 1280], ratio: 2 },
  "tet-nam-bo": { widths: [720, 1280], ratio: 2 },
  "winter-christmas-tree": { widths: [640], ratio: 350 / 640 },
  "winter-christmas-gifts": { widths: [640], ratio: 640 / 415 },
  "tet-lucky-envelopes": { widths: [640], ratio: 640 / 531 },
  "tet-mai-sprig": { widths: [640], ratio: 640 / 416 },
  halloween: { widths: [720, 1280], ratio: 2 },
  "halloween-pumpkins": { widths: [640], ratio: 640 / 419 },
  "halloween-moon-bats": { widths: [640], ratio: 640 / 257 },
  "mid-autumn": { widths: [720, 1280], ratio: 2 },
  "mid-autumn-lanterns": { widths: [640], ratio: 553 / 640 },
  "mid-autumn-moon-cloud": { widths: [640], ratio: 640 / 429 },
};

export function seasonalAssetSources(key: string) {
  const asset = SEASONAL_ASSETS[key];
  if (!asset) return null;
  const url = (width: number) => `${import.meta.env.BASE_URL}seasonal/${key}-${width}.webp`;
  return {
    src: url(asset.widths[asset.widths.length - 1]),
    srcSet: asset.widths.length > 1 ? asset.widths.map((width) => `${url(width)} ${width}w`).join(", ") : undefined,
    ratio: asset.ratio,
  };
}

const themeDesigner: SeasonalCard = {
  title: { en: "Theme Designer", vi: "Theme Designer" },
  body: { en: "Build a brand ramp from one color and export the tokens.", vi: "Tạo dải màu brand từ một màu rồi xuất token." },
  href: "/theme-designer",
};

export const SEASONAL_CONTENT: Record<SeasonalPack, SeasonalPackContent> = {
  winter: {
    title: { en: "Happy holidays from Yugen UI", vi: "Yugen UI chúc mùa lễ an lành" },
    body: {
      en: "A winter palette for the season. Components, contrast and keyboard behavior stay as they are.",
      vi: "Bảng màu mùa đông cho dịp lễ. Component, độ tương phản và thao tác bàn phím vẫn giữ nguyên.",
    },
    cards: [
      {
        title: { en: "Color", vi: "Màu" },
        body: { en: "Seasonal colors sit on the same tokens, so contrast is checked the same way.", vi: "Màu theo mùa dùng chung token nên độ tương phản được kiểm tra như mọi khi." },
        href: "/foundations/color",
      },
      {
        title: { en: "Motion", vi: "Chuyển động" },
        body: { en: "Snow is one CSS layer. It stops with reduced motion and in background tabs.", vi: "Tuyết là một lớp CSS, dừng khi bật giảm chuyển động hoặc khi tab bị ẩn." },
        href: "/foundations/motion",
      },
      themeDesigner,
    ],
  },
  tet: {
    title: { en: "Happy Lunar New Year", vi: "Chúc mừng năm mới" },
    body: {
      en: "Mai blossoms and lacquer red for Tết in Southern Vietnam. The rest of the docs work as usual.",
      vi: "Mai vàng và sắc đỏ sơn mài đón Tết phương Nam. Phần còn lại của docs vẫn như thường lệ.",
    },
    cards: [
      {
        title: { en: "Color", vi: "Màu" },
        body: { en: "Red and gold are checked against the background before they are published.", vi: "Đỏ và vàng được kiểm tra độ tương phản với nền trước khi xuất bản." },
        href: "/foundations/color",
      },
      {
        title: { en: "Motion", vi: "Chuyển động" },
        body: { en: "The blossoms open once, then stay still.", vi: "Hoa nở một lần rồi đứng yên." },
        href: "/foundations/motion",
      },
      themeDesigner,
    ],
  },
  halloween: {
    title: { en: "Happy Halloween", vi: "Halloween vui vẻ" },
    body: {
      en: "Dusk purple and pumpkin orange for the end of October. Components, contrast and keyboard behavior stay as they are.",
      vi: "Tím hoàng hôn và cam bí ngô cho cuối tháng Mười. Component, độ tương phản và thao tác bàn phím vẫn giữ nguyên.",
    },
    cards: [
      {
        title: { en: "Color", vi: "Màu" },
        body: { en: "Orange and purple are checked against the background before they are published.", vi: "Cam và tím được kiểm tra độ tương phản với nền trước khi xuất bản." },
        href: "/foundations/color",
      },
      {
        title: { en: "Motion", vi: "Chuyển động" },
        body: { en: "A slow fog drifts in the hero. It stops with reduced motion and in background tabs.", vi: "Sương trôi chậm ở hero, dừng khi bật giảm chuyển động hoặc khi tab bị ẩn." },
        href: "/foundations/motion",
      },
      themeDesigner,
    ],
  },
  "mid-autumn": {
    title: { en: "Happy Mid-Autumn Festival", vi: "Trung thu an vui" },
    body: {
      en: "Moonlight, paper clouds and star lanterns for the full moon of the eighth lunar month. The rest of the docs work as usual.",
      vi: "Ánh trăng, mây giấy và đèn ông sao cho đêm rằm tháng Tám. Phần còn lại của docs vẫn như thường lệ.",
    },
    cards: [
      {
        title: { en: "Color", vi: "Màu" },
        body: { en: "Lantern red and moon gold sit on the same tokens, so contrast is checked the same way.", vi: "Đỏ đèn lồng và vàng trăng dùng chung token nên độ tương phản được kiểm tra như mọi khi." },
        href: "/foundations/color",
      },
      {
        title: { en: "Motion", vi: "Chuyển động" },
        body: { en: "The lanterns rise once, then hang still.", vi: "Đèn lồng hiện lên một lần rồi treo yên." },
        href: "/foundations/motion",
      },
      themeDesigner,
    ],
  },
};
