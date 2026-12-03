import type { ConceptMeta } from "../types";

export const meta: ConceptMeta = {
  slug: "ai",
  title: "Dùng với AI",
  group: "Bắt đầu",
  order: 5,
  lead: "Cho agent viết code những gì cần để dùng Yugen UI đúng: một agent skill, llms.txt và thông tin dự án từ CLI.",
  toc: [
    { id: "skill", label: "Agent skill" },
    { id: "llms", label: "llms.txt và trang Markdown" },
    { id: "cli", label: "Thông tin dự án từ CLI" },
    { id: "check", label: "Kiểm tra code đã viết" },
    { id: "mcp", label: "MCP server của shadcn" },
    { id: "templates", label: "Template" },
  ],
};
