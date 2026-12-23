# Seasonal themes

*Tiếng Việt: [xem bên dưới](#tiếng-việt).*

Design notes for the seasonal theme packs on the docs home page: [#517](https://github.com/trandat1114/Yugen-UI/issues/517)
(epic), [#518](https://github.com/trandat1114/Yugen-UI/issues/518) (Winter and Tết packs),
[#519](https://github.com/trandat1114/Yugen-UI/issues/519) (manifest and fallback) and
[#520](https://github.com/trandat1114/Yugen-UI/issues/520) (Halloween and Mid-Autumn packs).

| Pack | Hero effect | Hero scene | Object pictures | Community banner | Support picture | 404 picture |
| --- | --- | --- | --- | --- | --- | --- |
| `winter` | snow | `winter-christmas` | `winter-christmas-tree`, `winter-christmas-gifts` | `winter-christmas-community` | `winter-christmas-support` | `winter-christmas-notfound` |
| `tet` | mai blossoms | `tet-nam-bo` | `tet-lucky-envelopes`, `tet-mai-sprig` | `tet-nam-bo-community` | `tet-nam-bo-support` | `tet-nam-bo-notfound` |
| `halloween` | slow fog | `halloween` | `halloween-pumpkins`, `halloween-moon-bats` | `halloween-community` | `halloween-support` | `halloween-notfound` |
| `mid-autumn` | star lanterns | `mid-autumn` | `mid-autumn-lanterns`, `mid-autumn-moon-cloud` | `mid-autumn-community` | `mid-autumn-support` | `mid-autumn-notfound` |

Every pack can also run with no effect.

## How a theme reaches the page

1. A maintainer edits a theme in the private analytics dashboard (yugen-analytics-api #45): colors, window and time zone,
   languages, effect and artwork. The dashboard checks contrast before it lets the theme be published.
2. The collector serves the published themes at `GET /seasonal/manifest` (schema 1, cached for 60 s).
3. `src/docs/seasonal/runtime.ts` loads after the first paint, validates the manifest (`manifest.ts`), keeps the last
   good copy in `localStorage` for up to 7 days and sets `data-seasonal-theme` on `<html>`. `index.html` applies that copy
   before the first paint so repeat visits do not flash.
4. `SeasonalSlots.tsx` renders the hero effect and the seasonal section only while a theme is active. Both are lazy
   chunks; a visitor on Sakura downloads neither. The SVG art of each pack is a further chunk of its own
   (`art/load.ts`), so a Tết visitor never downloads the Halloween art.
5. `SiteSlots.tsx` adds the same theme to the rest of the site while it is active. One more lazy chunk
   (`SiteArt.tsx`); nothing renders on Sakura.
   - Home hero: the pack's crest takes the place of the sakura behind 幽玄 and the pack's mark fills the seal (the 桜
     seal and the sakura hide while a theme is on; `hero.css`).
   - Page headers: the pack's object picture (screens 1280 px and wider, in the header's own padding so it never covers
     text). The community page shows the pack's banner as a band above its title instead (`communityArtAsset`, a 3:1
     painting cut to a 4:1 band); `PageHeader` keeps the room for it before the first paint.
   - Support page: the pack's sharing picture in place of the coffee cup (`supportArtAsset` in `packs.ts`) and the
     pack's marks on the GitHub Sponsors panel in place of the sakura blossoms.
   - Footer: the pack's divider on the footer rule.
   - Mouse cursors (`cursor.ts`): the arrow and the hand in the theme's colors with the pack's mark. The page still
     decides which one shows (`default` and `auto` outside text get the arrow, `pointer` the hand); text, resize, grab,
     not-allowed and the rest stay native. Mouse only, Sakura brand only, off in high contrast and forced colors.
   - Click effect (`burst.ts`): six of the pack's marks spring out where the primary button goes down and fade in about
     600 ms. Off with reduced motion, in high contrast and forced colors, and on fields that take input.
   - Favicon (`favicon.ts`): the site icon with the pack's mark on a badge; the original returns when the theme ends.
   - 404 page: the pack's lost-path picture above the 404 code (`notFoundArtAsset`). Scrollbar: the theme's brand color (Sakura brand only).
   - The dashboard can turn the cursors and the click effect off per theme: `decor: { cursor, clickBurst }` in the
     manifest, both on when missing (#537).
   - Readers can turn all of it off in the appearance menu ("Seasonal decorations", #533). The choice is kept in
     localStorage (`SEASONAL_OFF_KEY`), the `index.html` bootstrap honours it before first paint, and switching back on
     needs no reload. The dashboard preview ignores it.
6. Colors follow the theme across the whole site, but only while the reader keeps the Sakura brand: the manifest's
   `brand` replaces the brand ramp, and the page background takes the palette's `surface` in light mode and a touch of
   its `accent` in dark mode (`seasonalShellCss` in `runtime.ts`, repeated in the `index.html` bootstrap so the first
   paint already has them). A reader's own brand choice wins over both.

### What the seasonal section says

The home section shows the greeting and the artwork. Nothing else is written there by default: no label, no text about
how the theme is built, no links. A visitor does not need to know that the colors share tokens or that snow is a CSS
layer (Design.md §6.7: internal rules stay out of the home page). The dashboard can set a title and one line of text
per language when an occasion calls for it.

The docs build needs `VITE_SEASONAL_THEME_URL` (repository variable `SEASONAL_THEME_URL`). Without it the site stays on
Sakura and makes no request. `VITE_SEASONAL_PREVIEW_ORIGINS` lists the dashboard origins that may drive
`?seasonal-preview=1` in a frame.

### Rollback without redeploying the docs

- In the dashboard: **Back to Sakura** (publishes an empty manifest) or **Restore** an earlier release. Open pages pick it
  up on their next manifest request; cached copies are replaced on the next visit.
- For one page load: add `?seasonal=off` to the URL.
- Last resort: remove the `SEASONAL_THEME_URL` variable and redeploy the docs.

## Artwork

Two kinds of artwork, each with its own job:

- **Raster scenes** (`public/seasonal/*.webp`): one hero scene, two object pictures, one community banner, one
  support picture and one 404 picture per pack.
  The manifest picks which ones the home section shows (`PACK_ALLOWLIST` in `manifest.ts`, `SEASONAL_ASSETS` in
  `packs.ts`). Page headers show the pack's other object picture (`pageArtAsset` in `packs.ts`), so the two never
  repeat. The support page shows the pack's sharing picture (`supportArtAsset`), the community page its banner
  (`communityArtAsset`). The hero scenes are corner frames on white, so a band cropped from them loses its subject.
- **SVG art** (`src/docs/seasonal/art/`): flat pieces for details: the crest and seal on the home hero, the divider above
  the greeting and on the footer rule, the blossoms and lanterns in the hero effect, the marks on the support panel, and
  tile patterns. They are fixed decoration of each pack, not manifest options. Each `art/<pack>.tsx` exports `DECOR`:
  the divider, the sprite for effects that need one, the 48 x 48 crest and the marks (the first one fills the seal).
  `usePackDecor(pack)` loads it; the page renders without it until it arrives.

### SVG assets

Sizes are the rendered markup at the default size, as `svg-preview.html` reports them.

| Pack | Component | viewBox | Size | Used in |
| --- | --- | --- | --- | --- |
| winter | `Wreath` | 48 x 48 | 2220 B | hero crest |
| winter | `SnowflakeFern` | 24 x 24 | 647 B | hero seal, support panel |
| winter | `Bauble` | 24 x 24 | 852 B | support panel |
| winter | `WinterStar` | 24 x 24 | 492 B | support panel |
| winter | `SnowflakePlate` | 24 x 24 | 650 B | support panel |
| winter | `SnowflakeDot` | 24 x 24 | 409 B | available |
| winter | `PineBranch` | 48 x 24 | 1027 B | available |
| winter | `GarlandDivider` | 120 x 24 | 871 B | home greeting, footer rule |
| winter | `GiftWrapTile` | 24 x 24 tile | 528 B | available; CSS `.yg-pattern-giftwrap` |
| tet | `MaiBranch` | 48 x 48 | 2795 B | hero crest |
| tet | `MaiBlossom` | 24 x 24 | 1201 B | hero effect, hero seal, support panel |
| tet | `LuckyEnvelope` | 24 x 24 | 594 B | support panel |
| tet | `Firework` | 24 x 24 | 649 B | support panel |
| tet | `MaiBud` | 24 x 24 | 1318 B | support panel |
| tet | `MaiSprig` | 48 x 24 | 2002 B | available |
| tet | `TetDivider` | 120 x 24 | 1164 B | home greeting, footer rule |
| tet | `TetTile` | 24 x 24 tile | 658 B | available; CSS `.yg-pattern-tet` |
| halloween | `MoonPumpkin` | 48 x 48 | 1922 B | hero crest |
| halloween | `Bat` | 24 x 24 | 397 B | hero seal, support panel |
| halloween | `Ghost` | 24 x 24 | 900 B | support panel |
| halloween | `Candy` | 24 x 24 | 609 B | support panel |
| halloween | `Pumpkin` | 24 x 24 | 1098 B | support panel |
| halloween | `CrescentMoon` | 24 x 24 | 541 B | available |
| halloween | `SpiderWeb` | 24 x 24 | 853 B | available |
| halloween | `HalloweenDivider` | 120 x 24 | 1491 B | home greeting, footer rule |
| mid-autumn | `MoonFestival` | 48 x 48 | 1971 B | hero crest |
| mid-autumn | `StarLantern` | 24 x 24 | 1033 B | hero effect, hero seal, support panel |
| mid-autumn | `Mooncake` | 24 x 24 | 1104 B | support panel |
| mid-autumn | `CarpLantern` | 24 x 24 | 942 B | support panel |
| mid-autumn | `FullMoon` | 24 x 24 | 596 B | support panel |
| mid-autumn | `MoonRabbit` | 24 x 24 | 646 B | available |
| mid-autumn | `PaperCloud` | 40 x 24 | 629 B | available |
| mid-autumn | `MidAutumnDivider` | 120 x 24 | 672 B | home greeting, footer rule |

Rules the pieces follow:

- Flat shapes and lines, no gradients, shadows, text or religious symbols. Mai always has five petals and a red center;
  the lucky envelope has no lettering. Halloween stays friendly: a smiling pumpkin, a bat, a moon, no skulls or blood.
- Colors come from the theme palette through CSS variables: `--seasonal-ink`, `--seasonal-accent`,
  `--seasonal-accent-alt`, each falling back to `currentColor`. No hex values in the components. The section and the hero
  effect map the manifest palette to these variables and lift them in dark mode (`seasonal.css`, `effects.css`).
- Inline React components, because an `<img src="*.svg">` cannot read CSS variables. Every `<svg>` is
  `aria-hidden="true"` and `focusable="false"`.
- At most 2 kB of markup per piece (3 kB for a 48 x 48 crest) and 12 kB per pack (checked in `art/art.test.tsx`). Each
  pack is its own lazy chunk.
- High contrast and forced colors hide them. The pieces themselves do not move; the hero effect that uses them stops
  under reduced motion, Save-Data and when the hero is off screen.
- `patterns.css` holds the two tiles as encoded SVG masks. The `#000` inside does not show: the visible color is the
  element's `background-color`, the palette accent by default.

### Adding an SVG piece

1. Draw it in `art/<pack>.tsx` on a round viewBox (24 x 24 for marks, 48 x 48 for crests, 120 x 24 for dividers),
   coordinates rounded to one or two decimals. Use `Svg`, `ROUND` and the color roles from `art/svg.tsx`; write shapes with rotational symmetry
   as one precomputed path.
2. Add it to the pack's `*_ART` export so the test and the preview pick it up, and to `DECOR` if the page should show it.
3. Run `npx vite-node design/seasonal-themes/svg-preview.tsx` and check `svg-preview.html` at 24, 64 and 160 px, light
   and dark.
4. Only if the dashboard should choose it, add its key to `PACK_ALLOWLIST` here and to `src/seasonal-schema.ts` in
   yugen-analytics-api.

### Adding a pack

An entry in `SEASONAL_PACKS` and `PACK_ALLOWLIST` (`manifest.ts`), its greeting in `packs.ts`, an
`art/<pack>.tsx` with `*_ART` and `DECOR` plus a line in `LOADERS` (`art/load.ts`) and, if it has one, its effect in
`SeasonalHeroEffect.tsx` and `effects.css`; its pictures under `public/seasonal/`; the same pack in the analytics
schema. The bootstrap in `index.html` lists the pack names too.

### License and sources

- The SVG pieces were drawn by hand for this repository and are covered by its license (MIT).
- The raster scenes in `public/seasonal/` were made by the maintainer for #517 and #520 and are covered by the same
  license. The community banners (#538) are full-bleed 3:1 paintings the maintainer generated with ChatGPT in the same
  paper-cut style; the band shows them with `object-fit: cover`, so the top and bottom edges of each painting are
  plain sky and ground. The support (#543) and 404 (#546) pictures were made the same way, on a transparent background. The files
  here are WebP exports (720 and 1280 px for scenes, 800 and 1600 px for banners, 320 and 640 px for support and 404 pictures,
  640 px for objects); the source PNGs are not kept in the repository.

---

## Tiếng Việt

*Bản tiếng Việt của nội dung phía trên.*

Ghi chú thiết kế cho các pack theme theo mùa trên trang chủ docs: [#517](https://github.com/trandat1114/Yugen-UI/issues/517)
(epic), [#518](https://github.com/trandat1114/Yugen-UI/issues/518) (pack Mùa đông và Tết),
[#519](https://github.com/trandat1114/Yugen-UI/issues/519) (manifest và fallback) và
[#520](https://github.com/trandat1114/Yugen-UI/issues/520) (pack Halloween và Trung thu). Hiệu ứng và hình của từng pack:
xem bảng ở phần tiếng Anh. Pack nào cũng chạy được khi tắt hiệu ứng.

### Theme đi tới trang như thế nào

1. Maintainer chỉnh theme trong dashboard analytics riêng (yugen-analytics-api #45): màu, khung giờ và múi giờ, ngôn ngữ,
   hiệu ứng, hình. Dashboard kiểm tra độ tương phản trước khi cho xuất bản.
2. Collector trả các theme đã xuất bản ở `GET /seasonal/manifest` (schema 1, cache 60 giây).
3. `src/docs/seasonal/runtime.ts` nạp sau first paint, kiểm tra manifest (`manifest.ts`), giữ bản hợp lệ gần nhất trong
   `localStorage` tối đa 7 ngày và đặt `data-seasonal-theme` lên `<html>`. `index.html` áp bản đó trước first paint để lần
   ghé sau không bị nháy.
4. `SeasonalSlots.tsx` chỉ render hiệu ứng hero và section theo mùa khi có theme đang chạy. Cả hai là chunk lazy; người
   xem Sakura không tải gì thêm. SVG của mỗi pack lại là một chunk riêng (`art/load.ts`), người xem Tết không tải hình
   Halloween.
5. `SiteSlots.tsx` đưa cùng theme đó sang phần còn lại của site khi theme đang chạy. Thêm một chunk lazy
   (`SiteArt.tsx`); khi ở Sakura không render gì.
   - Hero trang chủ: hình chính của pack thay hoa anh đào sau 幽玄, dấu của pack nằm trong ô ấn (ấn 桜 và hoa anh đào ẩn
     khi có theme; `hero.css`).
   - Đầu trang: hình vật thể của pack (màn hình từ 1280 px, nằm trong phần đệm của header nên không đè chữ). Trang cộng
     đồng thay bằng banner của pack thành một dải phía trên tiêu đề (`communityArtAsset`, tranh 3:1 cắt thành dải
     4:1); `PageHeader` giữ sẵn chỗ từ lần vẽ đầu.
   - Trang ủng hộ: hình "sẻ chia" của pack thay tách cà phê (`supportArtAsset` trong `packs.ts`), các dấu của pack thay
     hoa anh đào trên khung GitHub Sponsors.
   - Footer: divider của pack trên đường kẻ footer.
   - Con trỏ chuột (`cursor.ts`): mũi tên và bàn tay theo màu theme, kèm dấu của pack. Trang vẫn quyết định hiện loại
     nào (`default` và `auto` ngoài chữ thành mũi tên, `pointer` thành bàn tay); con trỏ chữ, kéo giãn, kéo, cấm và các
     loại khác giữ nguyên của hệ thống. Chỉ với chuột, chỉ với brand Sakura, tắt ở high contrast và forced colors.
   - Hiệu ứng khi bấm (`burst.ts`): sáu dấu của pack bung ra tại chỗ bấm chuột chính rồi mờ dần trong khoảng 600 ms.
     Tắt khi giảm chuyển động, ở high contrast và forced colors, và khi bấm vào ô nhập liệu.
   - Favicon (`favicon.ts`): icon của site kèm dấu của pack trên một huy hiệu nhỏ; hết theme thì trả icon gốc.
   - Trang 404: hình "lạc đường" của pack phía trên số 404 (`notFoundArtAsset`). Thanh cuộn: màu brand của theme (chỉ với brand Sakura).
   - Dashboard tắt được con trỏ và hiệu ứng khi bấm cho từng theme: `decor: { cursor, clickBurst }` trong manifest,
     thiếu thì cả hai đều bật (#537).
   - Người đọc tắt được tất cả trong menu Giao diện ("Trang trí theo mùa", #533). Lựa chọn lưu trong localStorage
     (`SEASONAL_OFF_KEY`), bootstrap trong `index.html` tôn trọng nó trước lần vẽ đầu, bật lại không cần tải lại trang.
     Khung preview của dashboard không bị ảnh hưởng.
6. Màu đi theo theme trên toàn site, nhưng chỉ khi người đọc giữ brand Sakura: `brand` trong manifest thay dải màu brand,
   nền trang lấy `surface` của palette ở chế độ sáng và một chút `accent` ở chế độ tối (`seasonalShellCss` trong
   `runtime.ts`, lặp lại trong đoạn bootstrap của `index.html` để lần vẽ đầu đã có). Brand người đọc tự chọn luôn được
   ưu tiên.

#### Section theo mùa nói gì

Section ở trang chủ chỉ có lời chúc và hình. Mặc định không có chữ nào khác: không nhãn, không câu giải thích theme làm
thế nào, không link. Người xem không cần biết màu dùng chung token hay tuyết là một lớp CSS (Design.md §6.7: quy tắc nội
bộ không đưa lên trang chủ). Khi một dịp cần, dashboard có thể đặt tiêu đề và một dòng chữ cho từng ngôn ngữ.

Bản build docs cần `VITE_SEASONAL_THEME_URL` (biến repo `SEASONAL_THEME_URL`). Không có biến này, site giữ Sakura và
không gửi request nào. `VITE_SEASONAL_PREVIEW_ORIGINS` liệt kê origin của dashboard được điều khiển
`?seasonal-preview=1` trong khung.

#### Quay lại Sakura không cần deploy lại docs

- Trong dashboard: **Back to Sakura** (xuất bản manifest rỗng) hoặc **Restore** một bản trước. Trang đang mở nhận ở lần
  gọi manifest tiếp theo; bản cache được thay ở lần ghé sau.
- Cho một lần tải trang: thêm `?seasonal=off` vào URL.
- Cách cuối: xoá biến `SEASONAL_THEME_URL` rồi deploy lại docs.

### Hình

Hai loại hình, mỗi loại một việc:

- **Tranh raster** (`public/seasonal/*.webp`): mỗi pack một cảnh hero, hai hình vật thể, một banner cộng đồng, một
  hình trang ủng hộ và một hình trang 404.
  Manifest chọn theme hiện hình nào ở section trang chủ (`PACK_ALLOWLIST` trong `manifest.ts`, `SEASONAL_ASSETS` trong
  `packs.ts`). Đầu các trang khác dùng hình vật thể còn lại của pack (`pageArtAsset` trong `packs.ts`) để hai chỗ không
  lặp nhau. Trang ủng hộ dùng hình "sẻ chia" riêng (`supportArtAsset`), trang cộng đồng dùng banner riêng
  (`communityArtAsset`). Cảnh hero là khung góc trên nền trắng, cắt thành dải sẽ mất chủ thể.
- **SVG** (`src/docs/seasonal/art/`): chi tiết phẳng: hình chính và ô ấn ở hero trang chủ, divider phía trên lời chúc và
  trên đường kẻ footer, hoa mai và đèn ông sao trong hiệu ứng hero, các dấu trên khung ủng hộ, pattern dạng tile. Đây là
  trang trí cố định của từng pack, không phải tuỳ chọn trong manifest. Mỗi `art/<pack>.tsx` export `DECOR`: divider,
  sprite cho hiệu ứng cần nó, hình chính 48 x 48 và các dấu (dấu đầu tiên nằm trong ô ấn). `usePackDecor(pack)` nạp phần
  này; trang vẫn hiện, chưa có trang trí, cho tới khi chunk về.

Danh sách asset SVG và kích thước: xem bảng ở phần tiếng Anh (kích thước là markup khi render ở cỡ mặc định).

Quy tắc:

- Hình phẳng, nét gọn, không gradient, không bóng, không chữ, không biểu tượng tôn giáo. Mai luôn 5 cánh, nhụy đỏ; bao
  lì xì không có chữ. Halloween giữ vẻ thân thiện: bí ngô cười, dơi, trăng; không đầu lâu, không máu.
- Màu lấy từ palette của theme qua biến CSS `--seasonal-ink`, `--seasonal-accent`, `--seasonal-accent-alt`, mặc định
  `currentColor`. Component không chứa mã hex. Section và hiệu ứng hero chuyển palette của manifest sang các biến này và
  nâng độ sáng ở dark mode (`seasonal.css`, `effects.css`).
- Viết thành component React inline vì `<img src="*.svg">` không đọc được biến CSS. Mọi `<svg>` đều `aria-hidden="true"`
  và `focusable="false"`.
- Tối đa 2 kB markup mỗi hình (3 kB cho hình chính 48 x 48), 12 kB mỗi pack (kiểm tra trong `art/art.test.tsx`). Mỗi pack
  là một chunk lazy riêng.
- High contrast và forced colors ẩn chúng. Bản thân hình không chuyển động; hiệu ứng hero dùng chúng dừng khi bật
  reduced motion, Save-Data hoặc khi hero ra khỏi màn hình.
- `patterns.css` chứa hai tile dưới dạng mask SVG đã encode. Màu `#000` bên trong không hiện: màu nhìn thấy là
  `background-color` của phần tử, mặc định là màu accent của palette.

#### Thêm một hình SVG

1. Vẽ trong `art/<pack>.tsx` trên viewBox chẵn (24 x 24 cho dấu, 48 x 48 cho hình chính, 120 x 24 cho divider), toạ độ
   làm tròn 1–2 chữ số thập phân. Dùng `Svg`, `ROUND` và các vai trò màu trong `art/svg.tsx`; hình đối xứng xoay viết
   thành một path tính sẵn.
2. Thêm vào export `*_ART` của pack để test và trang preview nhận, và vào `DECOR` nếu trang cần hiện hình đó.
3. Chạy `npx vite-node design/seasonal-themes/svg-preview.tsx` rồi xem `svg-preview.html` ở 24, 64 và 160 px, sáng và tối.
4. Chỉ khi dashboard cần chọn hình đó: thêm key vào `PACK_ALLOWLIST` ở đây và vào `src/seasonal-schema.ts` bên
   yugen-analytics-api.

#### Thêm một pack

Một mục trong `SEASONAL_PACKS` và `PACK_ALLOWLIST` (`manifest.ts`), lời chúc trong `packs.ts`, một file
`art/<pack>.tsx` có `*_ART` và `DECOR` cùng một dòng trong `LOADERS` (`art/load.ts`), hiệu ứng (nếu có) trong
`SeasonalHeroEffect.tsx` và `effects.css`; hình trong `public/seasonal/`; cùng pack đó trong schema bên analytics. Đoạn
bootstrap trong `index.html` cũng liệt kê tên pack.

#### License và nguồn

- Các hình SVG được vẽ tay cho repo này và theo license của repo (MIT).
- Tranh raster trong `public/seasonal/` do maintainer tự làm cho #517 và #520, theo cùng license. File trong repo là bản
  xuất WebP (cảnh 720 và 1280 px, banner 800 và 1600 px, hình trang ủng hộ và trang 404 cùng 320 và 640 px, vật thể 640 px); ảnh PNG gốc không giữ trong repo. Banner cộng
  đồng (#538) là tranh 3:1 tràn nền, maintainer tạo bằng ChatGPT theo cùng phong cách giấy cắt; dải hiển thị bằng
  `object-fit: cover` nên mép trên và dưới của tranh chỉ là trời và đất. Hình trang ủng hộ (#543) và trang 404 (#546) làm cùng cách, nền trong suốt.
