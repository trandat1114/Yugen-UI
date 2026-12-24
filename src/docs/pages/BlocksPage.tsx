import * as React from "react";
import { ArrowDownload16Regular, Code16Regular, Eye16Regular } from "@fluentui/react-icons";
import { SearchBox, ToggleGroup, ToggleGroupItem } from "@/components/ui";
import { cn } from "@/lib/cn";
import { useIsomorphicLayoutEffect } from "@/components/ui/_internal/useIsomorphicLayoutEffect";
import { PageHeader } from "../blocks";
import { CodeBlock, CopyButton } from "../CodeBlock";
import { useLocale } from "../i18n";
import { GITHUB_REGISTRY } from "../install";

export interface BlockMeta {
  title: string;
  description: string;
  /** Thứ tự hiển thị (nhỏ trước). */
  order: number;
  /** Nhóm lọc trên trang Blocks và `categories` của item registry (scripts/build-registry.mjs). */
  category: BlockCategory;
  /** Block rộng (nhiều thẻ con): chiếm 2 cột khi lưới có từ 2 cột. */
  wide?: boolean;
  /** Chiều cao tối thiểu của khung xem trước (CSS), cho menu thả xuống của block (site header) không bị thẻ cắt. */
  minHeight?: string;
}

export const BLOCK_CATEGORIES = ["marketing", "app", "commerce"] as const;
export type BlockCategory = (typeof BLOCK_CATEGORIES)[number];

export type BlockModule = { default: React.ComponentType; meta: BlockMeta };

// Tên và mô tả tiếng Việt theo file (trang /vi/). Block viết bằng tiếng Anh: `meta` trong file là bản tiếng Anh.
export const META_VI: Record<string, Pick<BlockMeta, "title" | "description">> = {
  "01-login": { title: "Đăng nhập", description: "Form đăng nhập với email, mật khẩu và SSO" },
  "02-stats": { title: "Thống kê", description: "Thẻ KPI kèm xu hướng và biểu đồ cột mini" },
  "03-payout": { title: "Ngưỡng thanh toán", description: "Cấu hình số tiền tối thiểu với Slider và ghi chú" },
  "04-team": { title: "Thành viên nhóm", description: "Mời thành viên và phân quyền bằng Menu" },
  "05-preferences": { title: "Tuỳ chọn", description: "Cài đặt tài khoản với Select, Switch và Toast" },
  "06-transactions": { title: "Giao dịch gần đây", description: "Danh sách List với icon, mô tả và số tiền" },
  "07-savings": { title: "Mục tiêu tiết kiệm", description: "Theo dõi tiến độ bằng ProgressBar" },
  "08-booking": { title: "Đặt lịch hẹn", description: "Calendar kết hợp ToggleGroup chọn khung giờ" },
  "09-feedback": { title: "Gửi phản hồi", description: "Form với RadioGroup, Textarea và validation" },
  "10-empty-inbox": { title: "Hộp thư trống", description: "Tabs lọc kèm trạng thái Empty có hành động" },
  "11-analytics": { title: "Bảng phân tích", description: "KPI, xu hướng, xếp hạng và tỉ trọng — một bộ lọc thời gian cho mọi thẻ" },
  "12-ai-assistant": { title: "Trợ lý AI", description: "MessageScroller, ChatComposer và Trace hiển thị từng bước agent đang làm" },
  "13-newsletter": { title: "Đăng ký bản tin", description: "Field gắn nhãn và gợi ý cho ô email, Switch và toast xác nhận" },
  "14-quantity": { title: "Chọn số lượng", description: "ButtonGroup tăng / giảm có nhãn, giới hạn min / max và aria-live" },
  "15-welcome-dialog": { title: "Hộp thoại chào mừng", description: "Dialog giữ focus bên trong, đóng bằng Esc và trả focus về nút mở" },
  "16-project-progress": { title: "Tiến độ dự án", description: "Slider điều khiển ProgressBar; màu success khi hoàn thành" },
  "17-online-team": { title: "Đang trực tuyến", description: "Persona có trạng thái hiện diện và AvatarGroup gọn khi đông người" },
  "18-site-header": { title: "Header của site", description: "NavigationMenu có menu sản phẩm; Drawer khi header hẹp hơn 42rem" },
  "19-hero-centered": { title: "Hero căn giữa", description: "Badge, tiêu đề, đoạn dẫn và hai nút kêu gọi trên nền gradient brand nhẹ" },
  "20-hero-split": { title: "Hero chia đôi", description: "Tiêu đề và danh sách cạnh hình sản phẩm vẽ bằng Card; xếp chồng khi màn hình hẹp" },
  "21-hero-sign-up": { title: "Hero kèm đăng ký", description: "Tiêu đề với Field email và nút trên một hàng, AvatarGroup làm bằng chứng xã hội" },
  "22-logo-cloud": { title: "Dải logo", description: "Một hàng tên khách hàng tự xuống dòng; thay bằng file logo của bạn" },
  "23-features-grid": { title: "Lưới tính năng", description: "Tiêu đề, đoạn dẫn và sáu tính năng có icon: một, hai hoặc ba cột theo bề ngang" },
  "24-features-split": { title: "Tính năng chia đôi", description: "Ba tính năng dạng nút cạnh một hình đổi theo tính năng bạn chọn" },
  "25-features-bento": { title: "Tính năng dạng bento", description: "BentoGrid gồm các ô tính năng nhiều cỡ, kèm Stat cho con số chính" },
  "26-pricing-tiers": { title: "Bảng giá", description: "Ba gói với ToggleGroup tháng / năm, gói phổ biến được làm nổi bật" },
  "27-pricing-compare": { title: "So sánh gói", description: "Table tính năng theo gói, có nhóm và caption; cuộn ngang trên màn hình nhỏ" },
  "28-testimonials": { title: "Cảm nhận khách hàng", description: "Ba Quote kèm Avatar, tên và chức danh, trong thẻ xếp chồng khi màn hình hẹp" },
  "29-faq": { title: "Câu hỏi thường gặp", description: "Câu hỏi trong Accordion, mở một câu mỗi lần, cạnh tiêu đề và link liên hệ" },
  "30-cta-banner": { title: "Kêu gọi hành động", description: "Banner màu brand với tiêu đề và hai nút, nằm cạnh nhau khi đủ chỗ" },
  "31-footer-columns": { title: "Footer nhiều cột", description: "Thương hiệu và khẩu hiệu, bốn cột link, hàng cuối có bản quyền và link pháp lý" },
  "32-footer-simple": { title: "Footer gọn", description: "Một hàng gồm thương hiệu, vài link và bản quyền; xuống dòng khi màn hình hẹp" },
  "33-sign-up": { title: "Đăng ký", description: "Form tạo tài khoản có thước đo độ mạnh mật khẩu và ô đồng ý điều khoản" },
  "34-reset-password": { title: "Đặt lại mật khẩu", description: "Form email, chuyển sang lời xác nhận khi đã gửi link" },
  "35-verify-code": { title: "Xác minh mã", description: "InputOTP sáu số, tự gửi khi nhập số cuối, có link gửi lại mã" },
  "36-settings-sections": { title: "Các mục cài đặt", description: "Trang cài đặt chia thành từng mục có tiêu đề, cuối cùng là vùng nguy hiểm" },
  "37-data-table": { title: "Bảng dữ liệu", description: "Danh sách khách hàng có tìm kiếm, lọc trạng thái, chọn hàng và phân trang" },
  "38-empty-projects": { title: "Chưa có dự án", description: "Trạng thái trống lần đầu, có hai hành động và vài mẫu để bắt đầu" },
  "39-onboarding-checklist": { title: "Danh sách làm quen", description: "Các bước thiết lập kèm thanh tiến độ; nút ở mỗi bước đánh dấu đã xong" },
  "40-profile": { title: "Hồ sơ", description: "Thẻ hồ sơ có ảnh bìa, nút theo dõi, số liệu và tab" },
  "41-product-grid": { title: "Lưới sản phẩm", description: "Thẻ sản phẩm có menu sắp xếp, điểm đánh giá, nhãn giảm giá và nút yêu thích" },
  "42-product-detail": { title: "Chi tiết sản phẩm", description: "Ảnh sản phẩm, ô chọn màu, dung tích kèm giá, số lượng và ghi chú giao hàng" },
  "43-cart": { title: "Giỏ hàng", description: "Các món hàng có nút tăng giảm, thước miễn phí vận chuyển, mã giảm giá và tạm tính" },
  "44-checkout": { title: "Thanh toán", description: "Form liên hệ và địa chỉ, cách giao hàng và bảng tóm tắt đơn tự cộng tổng tiền" },
};

const fileOf = (path: string) => path.replace(/^.*\/(.+)\.tsx$/, "$1");
/** "../block-library/01-login.tsx" → "login": the registry item is block-login (scripts/build-registry.mjs). */
export const blockSlug = (path: string) => fileOf(path).replace(/^\d+-/, "");

const CATEGORY_LABEL: Record<BlockCategory, { en: string; vi: string }> = {
  marketing: { en: "Marketing", vi: "Marketing" },
  app: { en: "Application", vi: "Ứng dụng" },
  commerce: { en: "Commerce", vi: "Thương mại" },
};

/** The file as `yugen add` writes it in an app on the yugen-ui package: no `meta`, imports from the package. */
export const appSource = (source: string) =>
  source
    .replace(/^export const meta = \{[^\n]*\};[ \t]*\r?\n(?:\r?\n)*|^export const meta = \{\r?\n[\s\S]*?\r?\n\};[ \t]*\r?\n(?:\r?\n)*/m, "")
    .replace(/(["'])@\/components\/ui\/dates\1/g, '"yugen-ui/dates"')
    .replace(/(["'])@\/components\/ui\1/g, '"yugen-ui"')
    .replace(/(["'])@\/lib\/cn\1/g, '"yugen-ui"');

export type Block = { path: string; meta: BlockMeta; Component: React.ComponentType; source: string };

export const toBlocks = (modules: Record<string, BlockModule>, sources: Record<string, string>): Block[] =>
  Object.entries(modules)
    .map(([path, mod]) => ({ path, meta: mod.meta, Component: mod.default, source: appSource(sources[path] ?? "") }))
    .filter((b) => b.meta)
    .sort((a, b) => a.meta.order - b.meta.order);

// Component thật + mã nguồn thô của CHÍNH file đó → code copy luôn khớp với preview.
const BLOCKS = toBlocks(
  import.meta.glob<BlockModule>("../block-library/*.tsx", { eager: true }),
  import.meta.glob<string>("../block-library/*.tsx", { eager: true, query: "?raw", import: "default" }),
);

// Trang /vi/: cùng các file qua `?lang=vi` (chữ tiếng Việt theo từ điển block-library/vi/, plugin yugenDemoLang) — một chunk
// nạp lười (blocksVi.ts), trang tiếng Anh không tải. Nạp lỗi → hiện bản tiếng Anh.
let blocksVi: Block[] | "error" | undefined;
let blocksViPromise: Promise<void> | undefined;

/** Nạp trước block tiếng Việt (preloadRoute, trước lần render đầu của /vi/blocks). */
export function preloadBlocksVi(): Promise<void> {
  blocksViPromise ??= import("./blocksVi").then(
    (m) => void (blocksVi = m.blocks),
    () => void (blocksVi = "error"),
  );
  return blocksViPromise;
}

/**
 * Block theo ngôn ngữ trang; tiếng Việt chưa nạp xong → treo (Suspense của trang). `lang`: ngôn ngữ preview khi khác trang
 * (bản tiếng Anh thay cho bản tiếng Việt nạp lỗi).
 */
function useBlocks(): { blocks: Block[]; lang?: string } {
  const { locale } = useLocale();
  if (locale !== "vi") return { blocks: BLOCKS };
  if (blocksVi === "error") return { blocks: BLOCKS, lang: "en" };
  if (blocksVi) return { blocks: blocksVi };
  throw preloadBlocksVi();
}

const MODES = [
  { mode: "preview", icon: <Eye16Regular />, en: "Preview", vi: "Xem trước" },
  { mode: "code", icon: <Code16Regular />, en: "Code", vi: "Mã" },
  { mode: "install", icon: <ArrowDownload16Regular />, en: "Install", vi: "Cài đặt" },
] as const;

function InstallPanel({ slug }: { slug: string }) {
  const { locale } = useLocale();
  const en = locale === "en";
  const name = `block-${slug}`;
  return (
    <div className="flex flex-col gap-3 p-4">
      <div className="flex flex-col gap-1.5">
        <h3 className="text-caption1 font-semibold text-foreground-2">Yugen CLI</h3>
        <CodeBlock code={`npx @yugen-ui/cli@latest add ${name}`} />
      </div>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-caption1 font-semibold text-foreground-2">shadcn CLI</h3>
        <CodeBlock code={`npx shadcn@latest add ${GITHUB_REGISTRY}/${name}`} />
      </div>
      <p className="text-caption1 text-foreground-3">
        {en ? (
          <>
            Writes <code className="font-mono">components/blocks/{slug}.tsx</code>. In an app on the yugen-ui package it imports from
            the package; with copied source the components it uses are copied too.
          </>
        ) : (
          <>
            Ghi file <code className="font-mono">components/blocks/{slug}.tsx</code>. App dùng gói yugen-ui thì import từ gói; app chép
            mã nguồn thì các component nó dùng được chép kèm.
          </>
        )}
      </p>
    </div>
  );
}

function BlockCard({ path, meta, Component, source, lang, hidden }: Block & { lang?: string; hidden?: boolean }) {
  const [mode, setMode] = React.useState<(typeof MODES)[number]["mode"]>("preview");
  const { locale } = useLocale();
  const vi = locale === "vi" ? META_VI[fileOf(path)] : undefined;
  const { title, description } = vi ?? meta;
  const slug = blockSlug(path);

  return (
    <article
      id={slug}
      data-block={slug}
      hidden={hidden}
      className={cn(
        "flex min-w-0 scroll-mt-24 flex-col self-start overflow-hidden rounded-3xlarge border border-stroke-2 bg-background-1 shadow-2 [contain-intrinsic-size:auto_none_auto_28rem] [content-visibility:auto] has-[.fixed]:[content-visibility:visible]",
        meta.wide && "lg:col-span-2",
        hidden && "hidden",
      )}
    >
      <header className="flex items-center justify-between gap-3 border-b border-stroke-2 px-4 py-2">
        <div className="min-w-0">
          <h2 className="truncate text-subtitle2 font-semibold">{title}</h2>
          <p className="truncate text-caption1 text-foreground-3">{description}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <div className="inline-flex rounded-medium bg-background-3 p-0.5" role="tablist" aria-label={locale === "en" ? "View" : "Chế độ xem"}>
            {MODES.map((m) => (
              <button
                key={m.mode}
                type="button"
                role="tab"
                aria-selected={mode === m.mode}
                onClick={() => setMode(m.mode)}
                aria-label={m[locale === "en" ? "en" : "vi"]}
                title={m[locale === "en" ? "en" : "vi"]}
                className={cn(
                  "inline-flex size-6 items-center justify-center rounded-small transition-colors duration-faster",
                  mode === m.mode ? "bg-background-1 text-foreground-1 shadow-2" : "text-foreground-3 hover:text-foreground-1",
                )}
              >
                {m.icon}
              </button>
            ))}
          </div>
          <CopyButton text={source} />
        </div>
      </header>
      {mode === "preview" ? (
        <div lang={lang} className="flex justify-center bg-background-3 p-5" style={{ minHeight: meta.minHeight }}>
          <div className="w-full">
            <Component />
          </div>
        </div>
      ) : mode === "code" ? (
        <CodeBlock code={source} bare className="max-h-140 overflow-auto" />
      ) : (
        <InstallPanel slug={slug} />
      )}
    </article>
  );
}

/** Bước lưới của chế độ masonry (px): mỗi block chiếm số hàng vừa chiều cao của nó. */
const ROW = 4;
const GAP = 20;

/**
 * Masonry bằng CSS grid: đo chiều cao từng block (ResizeObserver) rồi đặt `grid-row-end: span n`, auto-placement xếp
 * block kế tiếp vào chỗ trống cao nhất — thứ tự đọc vẫn theo hàng. Trước khi đo (prerender) là lưới thường.
 * Block ngoài màn hình có `content-visibility: auto` (#308): đo ra chỗ giữ chỗ 28rem, rồi ResizeObserver đặt lại span khi
 * trình duyệt vẽ thật (trước khi block vào khung nhìn, nên không thấy nhảy).
 */
function useMasonry(ref: React.RefObject<HTMLDivElement | null>) {
  useIsomorphicLayoutEffect(() => {
    const grid = ref.current;
    if (!grid || typeof ResizeObserver === "undefined") return;
    const items = [...grid.children] as HTMLElement[];
    const place = (item: HTMLElement) => {
      item.style.gridRowEnd = `span ${Math.ceil((item.getBoundingClientRect().height + GAP) / ROW)}`;
    };
    items.forEach(place);
    grid.dataset.masonry = "";
    const observer = new ResizeObserver((entries) => entries.forEach((e) => place(e.target as HTMLElement)));
    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      delete grid.dataset.masonry;
      items.forEach((item) => item.style.removeProperty("grid-row-end"));
    };
  }, [ref]);
}

export function BlocksPage() {
  const { locale } = useLocale();
  const { blocks, lang } = useBlocks();
  const en = locale === "en";
  const gridRef = React.useRef<HTMLDivElement>(null);
  useMasonry(gridRef);
  const [category, setCategory] = React.useState<"all" | BlockCategory>("all");
  const [query, setQuery] = React.useState("");
  const words = query.toLocaleLowerCase(locale).split(/\s+/).filter(Boolean);
  const shown = (b: Block) => {
    if (category !== "all" && b.meta.category !== category) return false;
    const { title, description } = (!en && META_VI[fileOf(b.path)]) || b.meta;
    const text = `${title} ${description} ${blockSlug(b.path)}`.toLocaleLowerCase(locale);
    return words.every((w) => text.includes(w));
  };
  const count = blocks.filter(shown).length;
  return (
    <div className="pb-8">
      <PageHeader
        eyebrow="Blocks"
        title="Blocks"
        lead={
          en
            ? "Ready-made sections built from Yugen UI components, for marketing pages, apps and stores. Add one with the CLI or copy its code, then change the content."
            : "Các cụm giao diện ghép sẵn từ component của Yugen UI, cho trang giới thiệu, ứng dụng và cửa hàng. Thêm bằng CLI hoặc copy mã rồi chỉnh nội dung."
        }
      >
        {en ? (
          <>
            Each block is one file. The Code tab shows it as it lands in an app on the yugen-ui package; the Install tab has the command
            that writes it to <code className="font-mono text-caption1">components/blocks/</code>.
          </>
        ) : (
          <>
            Mỗi block là một file. Tab “Mã” hiển thị file đó như trong app dùng gói yugen-ui; tab “Cài đặt” có lệnh ghi nó vào{" "}
            <code className="font-mono text-caption1">components/blocks/</code>.
          </>
        )}
      </PageHeader>
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <ToggleGroup
          type="single"
          value={category}
          onValueChange={(v) => v && setCategory(v as typeof category)}
          aria-label={en ? "Category" : "Nhóm"}
          className="flex-wrap"
        >
          <ToggleGroupItem value="all">
            {en ? "All" : "Tất cả"} <span className="text-foreground-3">{blocks.length}</span>
          </ToggleGroupItem>
          {BLOCK_CATEGORIES.map((c) => (
            <ToggleGroupItem key={c} value={c}>
              {CATEGORY_LABEL[c][en ? "en" : "vi"]}{" "}
              <span className="text-foreground-3">{blocks.filter((b) => b.meta.category === c).length}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <SearchBox
          value={query}
          onValueChange={setQuery}
          aria-label={en ? "Search blocks" : "Tìm block"}
          placeholder={en ? "Search blocks" : "Tìm block"}
          className="w-full sm:w-64"
        />
        <p role="status" className="text-caption1 text-foreground-3">
          {count === blocks.length ? "" : en ? `${count} of ${blocks.length} blocks` : `${count} / ${blocks.length} block`}
        </p>
      </div>
      <div
        ref={gridRef}
        className="grid grid-flow-row-dense gap-5 lg:grid-cols-2 2xl:grid-cols-3 data-masonry:auto-rows-1 data-masonry:gap-y-0"
      >
        {blocks.map((b) => (
          <BlockCard key={b.path} {...b} lang={lang} hidden={!shown(b)} />
        ))}
      </div>
    </div>
  );
}
