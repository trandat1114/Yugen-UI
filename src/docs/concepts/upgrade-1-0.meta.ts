import type { ConceptMeta } from "../types";

export const meta: ConceptMeta = {
  slug: "upgrade-1-0",
  title: "Nâng cấp từ 0.x lên 1.0",
  group: "Chuyển đổi",
  order: 0,
  lead: "Chạy yugen migrate để viết lại phần lớn code, rồi sửa tay những chỗ nó đánh dấu TODO. Trang này liệt kê mọi thay đổi phá vỡ API của 1.0.",
  toc: [
    { id: "before", label: "Trước khi bắt đầu" },
    { id: "run", label: "Chạy codemod" },
    { id: "rewrites", label: "Codemod viết lại gì" },
    { id: "todos", label: "Phần sửa tay" },
    { id: "other", label: "Thay đổi khác ở 1.0" },
    { id: "after", label: "Sau khi nâng cấp" },
  ],
};
