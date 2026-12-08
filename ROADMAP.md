# Yugen UI Roadmap

<!-- Sinh từ src/docs/roadmap.ts bằng `npm run roadmap`. Đừng sửa tay. -->

*Tiếng Việt: [xem bên dưới](#tiếng-việt).*

Plans for each release, updated 2026-12-08. Each release is a GitHub milestone; priority, size and
dependencies are in the [GitHub Project](https://github.com/users/trandat1114/projects/6). `[x]` done, `[~]` in progress, `[ ]` planned.

Want to pick something up? Comment on the issue before you start. The same roadmap is on the
[community page](https://trandat1114.github.io/Yugen-UI/community).

## Next

### 1.0.0 · major

Stable API. No fixed date: ships when the readiness checklist is done.

- [ ] API review, deprecations removed, decision on upper-case spacing (#65)
- [x] SEO: path URLs, prerendered pages, sitemap (#63)
- [x] Codemods 0.x → 1.0 (yugen migrate) for the renamed props and moved imports (#164)
- [ ] Block library 2.0 (marketing, app, commerce), installable with the CLI (#163)
- [ ] Yugen's own calendar grid and splitter (#356)
- [ ] Performance audit: bundle, CSS, runtime and build (#342)
- [ ] Supply chain security for the three npm packages (#384)
- [ ] Docs search by domain: AI, voice, Article, Blog (#445)

## Later

### Backlog

Not scheduled yet.

- [x] Install from GitHub with the shadcn CLI (instead of an @yugen entry in the registry index) (#68)
- [ ] Under consideration: Figma kit, Sakura icon set

## Released

Details on What's new (`/news`) and in `CHANGELOG.md`.

- **0.17.6** (2026-12-08): Resizable layouts keep their saved proportions
- **0.17.5** (2026-12-02): YugenProvider type-checks with TypeScript 5
- **0.17.4** (2026-11-27): Sidebar collapse button that stays put
- **0.17.3** (2026-11-26): Fix production analytics beacon paths
- **0.17.2** (2026-11-26): Production analytics beacon fix
- **0.17.1** (2026-11-26): GitHub Sponsors support flow
- **0.17.0** (2026-11-26): Native form controls, Form, an optional date stack and more charts
- **0.16.0** (2026-11-09): Performance: lighter imports, smaller CSS and fewer re-renders
- **0.15.0** (2026-11-04): New form controls, NavigationMenu, status pages and app-wide defaults
- **0.14.0** (2026-11-03): AppShell, Sortable and a Contributors page
- **0.13.0** (2026-10-28): Refraction for glass, cherry blossom season in the Glass template
- **0.12.0** (2026-10-27): Glass, six new templates and a column picker for DataGrid
- **0.11.1** (2026-10-26): Skeleton's wave animation runs smoothly again
- **0.11.0** (2026-10-25): Replaceable UI strings, English docs and new templates
- **0.10.0** (2026-10-23): Numeric spacing, Theme Designer and a Motion page
- **0.9.0** (2026-10-23): React 19 and a minimal starter
- **0.8.3** (2026-10-22): Create-project commands work in PowerShell
- **0.8.2** (2026-10-22): The @yugen-ui/cli command line tool
- **0.8.1** (2026-10-22): Tidier docs on phones
- **0.8.0** (2026-10-21): Templates, one-command shadcn init and SEO
- **0.7.0** (2026-10-21): Quote, Autocomplete and a clearer SearchBox
- **0.6.0** (2026-10-21): DataGrid, an AI kit, a shadcn registry and automated tests
- **0.5.0** (2026-10-20): Yugen Labs, the npm package and community
- **0.4.0** (2026-10-20): Concepts, RTL and high contrast
- **0.3.0** (2026-10-20): Yugen UI is born: Sakura 桜
- **0.2.0** (2026-10-20): A design language based on Fluent 2
- **0.1.0** (2026-10-20): Groundwork

---

## Tiếng Việt

Kế hoạch theo từng bản phát hành, cập nhật 2026-12-08. Mỗi bản là một milestone trên GitHub; ưu tiên, độ lớn và
phụ thuộc nằm ở [GitHub Project](https://github.com/users/trandat1114/projects/6). `[x]` đã xong, `[~]` đang làm, `[ ]` dự kiến.

Muốn nhận một mục? Bình luận vào issue trước khi bắt tay làm. Trang [Cộng đồng](https://trandat1114.github.io/Yugen-UI/vi/community) có cùng lộ trình.

### Tiếp theo

#### 1.0.0 · major

API ổn định. Chưa định ngày: phát hành khi danh sách điều kiện hoàn tất.

- [ ] Rà soát API, gỡ deprecation, quyết định về class spacing viết hoa (#65)
- [x] SEO: URL theo đường dẫn, prerender từng trang, sitemap (#63)
- [x] Codemod 0.x → 1.0 (yugen migrate) cho các tên và đường import đã đổi (#164)
- [ ] Thư viện block 2.0 (marketing, ứng dụng, thương mại), cài bằng CLI (#163)
- [ ] Lưới lịch và splitter của riêng Yugen (#356)
- [ ] Rà soát hiệu năng: bundle, CSS, runtime và build (#342)
- [ ] Bảo mật chuỗi cung ứng cho cả ba gói npm (#384)
- [ ] Tìm kiếm trong docs theo nhóm: AI, voice, Article, Blog (#445)

### Sau đó

#### Backlog

Chưa xếp lịch.

- [x] Cài từ GitHub bằng shadcn CLI (thay cho mục @yugen trong danh mục registry) (#68)
- [ ] Đang cân nhắc: bộ Figma, gói icon Sakura

### Đã phát hành

Chi tiết ở trang Có gì mới (`/news`) và `CHANGELOG.md`.

- **0.17.6** (2026-12-08): Bố cục Resizable giữ đúng tỷ lệ đã lưu
- **0.17.5** (2026-12-02): YugenProvider qua được kiểm tra kiểu với TypeScript 5
- **0.17.4** (2026-11-27): Nút thu gọn sidebar đứng yên khi bấm
- **0.17.3** (2026-11-26): Sửa path beacon analytics production
- **0.17.2** (2026-11-26): Sửa beacon analytics production
- **0.17.1** (2026-11-26): Luồng ủng hộ qua GitHub Sponsors
- **0.17.0** (2026-11-26): Control form native, Form, bộ ngày tháng tuỳ chọn và thêm biểu đồ
- **0.16.0** (2026-11-09): Hiệu năng: import nhẹ hơn, CSS gọn hơn và ít render lại hơn
- **0.15.0** (2026-11-04): Form control mới, NavigationMenu, trang trạng thái và prop mặc định cho cả ứng dụng
- **0.14.0** (2026-11-03): AppShell, Sortable, trang Người đóng góp
- **0.13.0** (2026-10-28): Khúc xạ cho glass, mùa hoa anh đào trong template Glass
- **0.12.0** (2026-10-27): Glass, sáu template mới và chọn cột trong DataGrid
- **0.11.1** (2026-10-26): Hiệu ứng wave của Skeleton chạy mượt trở lại
- **0.11.0** (2026-10-25): Chuỗi giao diện thay được, docs tiếng Anh và template mới
- **0.10.0** (2026-10-23): Spacing theo thang số, Theme Designer và trang Motion
- **0.9.0** (2026-10-23): React 19 và starter tối giản
- **0.8.3** (2026-10-22): Lệnh tạo dự án chạy được trên PowerShell
- **0.8.2** (2026-10-22): CLI @yugen-ui/cli
- **0.8.1** (2026-10-22): Docs gọn hơn trên điện thoại
- **0.8.0** (2026-10-21): Templates, shadcn init một lệnh & SEO
- **0.7.0** (2026-10-21): Quote, Autocomplete & SearchBox dễ nhìn hơn
- **0.6.0** (2026-10-21): DataGrid, bộ AI, registry shadcn & kiểm thử tự động
- **0.5.0** (2026-10-20): Yugen Labs, gói npm & cộng đồng
- **0.4.0** (2026-10-20): Khái niệm, RTL & tương phản cao
- **0.3.0** (2026-10-20): Yugen UI ra đời — Sakura 桜
- **0.2.0** (2026-10-20): Ngôn ngữ thiết kế theo Fluent 2
- **0.1.0** (2026-10-20): Nền móng
