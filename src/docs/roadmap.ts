/**
 * Lộ trình — nguồn duy nhất cho trang Cộng đồng (/community › Lộ trình) và ROADMAP.md (`npm run roadmap`).
 * Mỗi bản phát hành ứng với một milestone trên GitHub; chi tiết, ưu tiên và phụ thuộc nằm ở GitHub Project.
 * Đổi milestone / issue thì sửa ở đây, chạy `npm run roadmap`; roadmap.test.ts báo lỗi nếu ROADMAP.md lệch.
 */
import { homepage } from "../../package.json";
import { NEWS_INDEX } from "./news";
import { SITE } from "./site";

export type RoadmapStatus = "done" | "doing" | "planned";
export type RoadmapStage = "now" | "next" | "later";

export interface RoadmapItem {
  status: RoadmapStatus;
  /** Issue (hoặc PR khi không có issue) trên GitHub. */
  issue?: number;
  vi: string;
  en: string;
}

export interface RoadmapRelease {
  /** Tên milestone trên GitHub ("0.9.0", "cli 0.3.0"); "Backlog" cho việc chưa xếp lịch. */
  milestone: string;
  kind: "patch" | "minor" | "major" | "cli" | "backlog";
  /** YYYY-MM-DD, hạn dự kiến của milestone. */
  due?: string;
  vi: string;
  en: string;
  items: RoadmapItem[];
}

export interface RoadmapDirectionPillar {
  title: string;
  text: string;
}

export interface RoadmapDirectionCopy {
  eyebrow: string;
  title: string;
  description: string;
  pillars: RoadmapDirectionPillar[];
  note: string;
}

export const ROADMAP_UPDATED = "2026-12-23";
export const PROJECT_URL = "https://github.com/users/trandat1114/projects/6";

export const ROADMAP_DIRECTION: Record<"vi" | "en", RoadmapDirectionCopy> = {
  vi: {
    eyebrow: "Định hướng 2027",
    title: "Xây nền tảng giao diện theo nhu cầu cộng đồng",
    description: "Yugen ưu tiên những capability dùng lại được cho nhiều loại sản phẩm, rồi mới chọn ngách để phát triển template và block.",
    pillars: [
      {
        title: "Core & design system",
        text: "React/TypeScript, token, khả năng tiếp cận, responsive, đa ngôn ngữ và hiệu năng.",
      },
      {
        title: "Capability packs",
        text: "Operate, Sell, Create, Learn và Assist; AI có citation, phê duyệt, undo và audit.",
      },
      {
        title: "Ngách cần kiểm chứng",
        text: "Commerce/local operations, workflow AI đáng tin cậy và creator/community là các hướng ưu tiên thử nghiệm.",
      },
      {
        title: "Vòng lặp cộng đồng",
        text: "Registry, docs, examples và dữ liệu sử dụng giúp chọn, giữ hoặc loại bỏ từng hướng.",
      },
    ],
    note: "Đây là hướng chiến lược, chưa phải danh sách issue. Các ngách sẽ được xếp hạng lại bằng dữ liệu cộng đồng trước khi tách thành công việc.",
  },
  en: {
    eyebrow: "2027 direction",
    title: "Build the interface foundation around community needs",
    description: "Yugen will prioritize reusable capabilities for many kinds of products, then choose niches for focused templates and blocks.",
    pillars: [
      {
        title: "Core & design system",
        text: "React/TypeScript, tokens, accessibility, responsive behavior, localization and performance.",
      },
      {
        title: "Capability packs",
        text: "Operate, Sell, Create, Learn and Assist; AI with citations, approval, undo and audit.",
      },
      {
        title: "Niches to validate",
        text: "Commerce/local operations, trustworthy AI workflows and creator/community are priority signals to test.",
      },
      {
        title: "Community loop",
        text: "A registry, docs, examples and usage data will decide which directions stay, grow or stop.",
      },
    ],
    note: "This is a strategic direction, not an issue list. Niches will be ranked with community data before the work is broken down.",
  },
};

export const ROADMAP: Record<RoadmapStage, RoadmapRelease[]> = {
  now: [],
  next: [
    {
      milestone: "1.1.0",
      kind: "minor",
      vi: "Sau 1.0: lưới lịch riêng, phần còn lại của chuỗi cung ứng và build nhanh hơn.",
      en: "After 1.0: an own calendar grid, the rest of the supply chain work and a faster build.",
      items: [
        { status: "planned", issue: 555, vi: "Calendar: lưới ngày dựa trên Intl thay cho react-day-picker", en: "Calendar: own Intl-based date grid instead of react-day-picker" },
        { status: "doing", issue: 384, vi: "Bảo mật chuỗi cung ứng cho cả ba gói npm: điểm Socket và huy hiệu OpenSSF", en: "Supply chain security for the three npm packages: Socket scores and the OpenSSF badge" },
        { status: "planned", issue: 359, vi: "Build: isolated declarations khi sinh d.ts", en: "Build: isolated declarations for the d.ts emit" },
      ],
    },
  ],
  later: [
    {
      milestone: "Backlog",
      kind: "backlog",
      vi: "Chưa xếp lịch.",
      en: "Not scheduled yet.",
      items: [
        { status: "done", issue: 68, vi: "Cài từ GitHub bằng shadcn CLI (thay cho mục @yugen trong danh mục registry)", en: "Install from GitHub with the shadcn CLI (instead of an @yugen entry in the registry index)" },
        { status: "planned", vi: "Đang cân nhắc: bộ Figma, gói icon Sakura", en: "Under consideration: Figma kit, Sakura icon set" },
        { status: "planned", issue: 170, vi: "Tạm dừng: export thân thiện với server component", en: "On hold: server-component friendly exports" },
        { status: "planned", issue: 358, vi: "Đề xuất 2.0: class component ngữ nghĩa trong @layer components, cn không cần tailwind-merge", en: "2.0 proposal: semantic component classes in @layer components, cn without tailwind-merge" },
      ],
    },
  ],
};

export const STAGE_LABEL: Record<RoadmapStage, { vi: string; en: string }> = {
  now: { vi: "Đang làm", en: "Now" },
  next: { vi: "Tiếp theo", en: "Next" },
  later: { vi: "Sau đó", en: "Later" },
};

export const STATUS_LABEL: Record<RoadmapStatus, { vi: string; en: string }> = {
  done: { vi: "Đã xong", en: "Done" },
  doing: { vi: "Đang làm", en: "In progress" },
  planned: { vi: "Dự kiến", en: "Planned" },
};

const KIND_LABEL: Record<RoadmapRelease["kind"], { vi: string; en: string }> = {
  patch: { vi: "bản vá", en: "patch" },
  minor: { vi: "minor", en: "minor" },
  major: { vi: "major", en: "major" },
  cli: { vi: "CLI", en: "CLI" },
  backlog: { vi: "", en: "" },
};

/** "0.8.4 · bản vá", "cli 0.2.0", "Backlog". */
export function releaseTitle(r: RoadmapRelease, lang: "vi" | "en") {
  if (r.kind === "cli" || r.kind === "backlog") return r.milestone;
  return `${r.milestone} · ${KIND_LABEL[r.kind][lang]}`;
}

export const issueUrl = (n: number) => `${SITE.links.repository}/issues/${n}`;

/** Nội dung ROADMAP.md sinh từ ROADMAP + NEWS: tiếng Anh trước, tiếng Việt bên dưới (#276). */
export function roadmapMarkdown() {
  const box: Record<RoadmapStatus, string> = { done: "[x]", doing: "[~]", planned: "[ ]" };
  const released = NEWS_INDEX.NEWS.filter((r) => !r.upcoming);
  const direction = (lang: "vi" | "en", h: string) => [
    "",
    `${h} ${ROADMAP_DIRECTION[lang].title}`,
    "",
    ROADMAP_DIRECTION[lang].description,
    "",
    ...ROADMAP_DIRECTION[lang].pillars.map((pillar) => `- **${pillar.title}** — ${pillar.text}`),
    "",
    `> ${ROADMAP_DIRECTION[lang].note}`,
  ];
  const stages = (lang: "vi" | "en", h: string) => {
    const out: string[] = [];
    for (const stage of ["now", "next", "later"] as const) {
      if (ROADMAP[stage].length === 0) continue;
      out.push("", `${h} ${STAGE_LABEL[stage][lang]}`);
      for (const r of ROADMAP[stage]) {
        const due = r.due ? (lang === "en" ? ` · due ${r.due}` : ` · hạn ${r.due}`) : "";
        out.push("", `${h}# ${releaseTitle(r, lang)}${due}`, "", r[lang], "");
        for (const item of r.items) out.push(`- ${box[item.status]} ${item[lang]}${item.issue ? ` (#${item.issue})` : ""}`);
      }
    }
    return out;
  };
  const lines = [
    "# Yugen UI Roadmap",
    "",
    "<!-- Sinh từ src/docs/roadmap.ts bằng `npm run roadmap`. Đừng sửa tay. -->",
    "",
    "*Tiếng Việt: [xem bên dưới](#tiếng-việt).*",
    "",
    `Plans for each release, updated ${ROADMAP_UPDATED}. Each release is a GitHub milestone; priority, size and`,
    `dependencies are in the [GitHub Project](${PROJECT_URL}). \`[x]\` done, \`[~]\` in progress, \`[ ]\` planned.`,
    "",
    `Want to pick something up? Comment on the issue before you start. The same roadmap is on the`,
    `[community page](${homepage}community).`,
    ...direction("en", "##"),
    ...stages("en", "##"),
    "",
    "## Released",
    "",
    "Details on What's new (`/news`) and in `CHANGELOG.md`.",
    "",
    ...released.map((n) => `- **${n.version}** (${n.date}): ${n.title.en}`),
    "",
    "---",
    "",
    "## Tiếng Việt",
    "",
    `Kế hoạch theo từng bản phát hành, cập nhật ${ROADMAP_UPDATED}. Mỗi bản là một milestone trên GitHub; ưu tiên, độ lớn và`,
    `phụ thuộc nằm ở [GitHub Project](${PROJECT_URL}). \`[x]\` đã xong, \`[~]\` đang làm, \`[ ]\` dự kiến.`,
    "",
    `Muốn nhận một mục? Bình luận vào issue trước khi bắt tay làm. Trang [Cộng đồng](${homepage}vi/community) có cùng lộ trình.`,
    ...direction("vi", "###"),
    ...stages("vi", "###"),
    "",
    "### Đã phát hành",
    "",
    "Chi tiết ở trang Có gì mới (`/news`) và `CHANGELOG.md`.",
    "",
    ...released.map((n) => `- **${n.version}** (${n.date}): ${n.title.vi}`),
  ];
  return `${lines.join("\n")}\n`;
}
