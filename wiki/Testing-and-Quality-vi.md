# Testing and Quality · Kiểm thử & CI

*English: [Testing-and-Quality](Testing-and-Quality).*

## Lệnh

| Lệnh | Kiểm tra gì |
|---|---|
| `npm run typecheck` | TypeScript 7 strict, trình biên dịch native (app + config) |
| `npm run lint:classes` | Class Tailwind ở dạng canonical (`-- --fix` để tự sửa). Kết quả cache trong `node_modules/.cache/` theo CSS trong `src`, bản Tailwind và script: ~1 s khi có cache, ~25 s khi chưa |
| `npm test` | Vitest: logic, bàn phím, SSR / hydration (~470 test) |
| `npm run test:e2e` | Playwright: axe trên mọi trang docs (sáng / tối, + tương phản cao / RTL), kéo-thả, chạm |
| `npm run test:visual` | So ảnh chụp với bản chuẩn (chỉ ảnh Linux được commit; CI chạy trên PR đổi giao diện) |
| `npm run test:engines` | Tương tác trên Firefox, Safari desktop và iPhone (WebKit) |
| `npm run check:examples` | Mọi ví dụ docs typecheck được khi chép ra dùng với `yugen-ui` |
| `npm run check:props` | Bảng props trên docs khớp type thật (hỏi type checker của TypeScript 7 qua `typescript/unstable/sync`) |
| `npm run check:release` | `package.json` = `src/docs/news` = `CHANGELOG.md` |
| `npm run size` | Ngân sách dung lượng (gzip) — sau `npm run build:lib` |
| `node scripts/sync-templates.mjs --check` | Template khớp block |
| `node scripts/build-registry.mjs --github --check` | `registry.json` và `registry/` khớp `src` và `package.json` |

## CI (`.github/workflows/ci.yml`)

Push / PR chỉ đổi tài liệu để đọc (README, wiki, CONTRIBUTING, PR / issue template…) không chạy CI, Browser engines và
Docs (`paths-ignore`). `CHANGELOG.md`, `ROADMAP.md` và Markdown trong `src/` / `templates/` vẫn chạy CI vì có check đọc
chúng. Thêm file docs mới vào danh sách trong cả ba workflow. Nếu sau này bật required status checks, check của workflow
bị bỏ qua sẽ treo ở "Expected": khi đó chuyển sang lọc trong job thay vì `paths-ignore`.

| Job | Chạy |
|---|---|
| Build · Node 24 / 26 | typecheck, lint:classes, các check:*, sync-templates, build lib + docs, pack, size |
| Unit tests (React 19) | `npm test` |
| E2E · shard 1/4 … 4/4 | `test:e2e --shard=n/4` song song (blob report; `test-results-n` khi lỗi) |
| E2E (Playwright + axe) | gộp blob report thành một báo cáo HTML (`playwright-report`); đỏ nếu một shard đỏ — tên check cố định |

Workflow riêng **Browser engines** (`engines.yml`): `npm run test:engines` hằng tuần (thứ Hai), trên PR vào `main`, trên PR
vào `next` có đổi `e2e/` / `playwright.config.ts` / chính workflow, và khi gọi tay. Bản chạy theo lịch hỏng thì mở issue "E2E on Firefox / WebKit is failing" (hoặc bình luận nếu đang mở), xanh
lại thì tự đóng. Khác biệt giữa engine ghi ở trang docs Trình duyệt & nền tảng › Kiểm thử trên từng engine.

## Sửa CI đỏ — các ca hay gặp

| Triệu chứng | Nguyên nhân thường gặp | Cách sửa |
|---|---|---|
| React 19: `Type '…' is not assignable to type 'Ref<…>'` | ref callback trả về giá trị (`ref={(el) => list.push(el)}`) | viết thân hàm `{ list.push(el); }` |
| React 19: `Expected 1 arguments` ở `useRef` | `useRef<T>()` không có giá trị đầu | `useRef<T \| undefined>(undefined)` |
| `sync-templates --check` lệch | đổi block hoặc version mà chưa sinh lại | `node scripts/sync-templates.mjs` |
| `build-registry --github --check` lệch | đổi component, theme, dependency runtime (kể cả Dependabot) hoặc version mà chưa sinh lại | `npm run registry:github` |
| `skills -- --check` lệch | đổi trang docs (chữ, ví dụ hoặc props) hoặc export công khai mà chưa sinh lại tài liệu của skill | `npm run skills` |
| `check:release` lỗi | thiếu tin trong `src/docs/news` / CHANGELOG | thêm `<version>.vi.md` và `.en.md`, mục CHANGELOG |
| `check:examples` lỗi | ví dụ dùng biến chỉ có trong file docs | thêm `setup: declarationsOf(RAW, [...])` |
| axe: `aria-allowed-attr` | thuộc tính ARIA không hợp lệ với role (vd. `aria-orientation` trên `<ol>`) | đổi sang `data-*` hoặc đúng role |
| Visual khác biệt | đổi giao diện có chủ đích | Workflow **Visual regression** trên nhánh, tick `update` (ghi lại mọi ảnh) → tải `visual-screenshots` → chép vào `e2e/__screenshots__/` → commit. Ảnh diff: artifact `visual-test-results` |
| size-limit vượt | thêm dependency / component lớn | tối ưu, hoặc nâng `limit` trong `.size-limit.cjs` kèm lý do trong PR |

## Bản Node.js trong CI

Build và CLI chạy trên mọi bản Node.js đã phát hành và chưa EOL (LTS + Current); các job chạy một bản dùng Active LTS
mới nhất. `node scripts/node-versions.mjs` so workflow với [lịch phát hành](https://github.com/nodejs/Release) (exit 1 nếu
lệch, `--write` để sửa); workflow `node-versions.yml` chạy hằng tuần và mở PR vào `next`. `engines` của CLI không tự đổi:
nâng là bản minor của CLI.
