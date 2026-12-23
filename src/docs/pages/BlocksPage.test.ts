import { describe, expect, it } from "vitest";
import { appSource, BLOCK_CATEGORIES, blockSlug, META_VI, type BlockModule } from "./BlocksPage";

// Mỗi block trong src/docs/block-library có tên và mô tả tiếng Việt (trang Blocks bản /vi/); `meta` trong file là tiếng Anh.
const files = Object.keys(import.meta.glob("../block-library/*.tsx")).map((p) => p.replace(/^.*\/(.+)\.tsx$/, "$1"));

describe("Blocks", () => {
  const modules = import.meta.glob<BlockModule>("../block-library/*.tsx", { eager: true });

  it("every block has a category and its own slug (registry item block-<slug>)", () => {
    for (const [path, mod] of Object.entries(modules)) expect(BLOCK_CATEGORIES, path).toContain(mod.meta.category);
    const slugs = Object.keys(modules).map(blockSlug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(blockSlug("../block-library/01-login.tsx")).toBe("login");
  });

  it("shows the code as it lands in an app on the package", () => {
    const source = [
      'import { Button, Card } from "@/components/ui";',
      'import { Calendar } from "@/components/ui/dates";',
      "",
      'export const meta = { title: "A", description: "B", order: 1, category: "app" };',
      "",
      "export default function A() {}",
      "",
    ].join("\n");
    expect(appSource(source)).toBe(
      'import { Button, Card } from "yugen-ui";\nimport { Calendar } from "yugen-ui/dates";\n\nexport default function A() {}\n',
    );
    const multiLine = 'import { Card } from "@/components/ui";\r\n\r\nexport const meta = {\r\n  title: "A",\r\n  order: 2,\r\n};\r\n\r\ntype R = 1;\r\n';
    expect(appSource(multiLine)).toBe('import { Card } from "yugen-ui";\r\n\r\ntype R = 1;\r\n');
  });
});

describe("Blocks bản tiếng Việt", () => {
  it("mọi block có tên và mô tả tiếng Việt", () => {
    expect(Object.keys(META_VI).sort()).toEqual(files.sort());
    for (const [file, { title, description }] of Object.entries(META_VI)) {
      expect(title.trim(), file).not.toBe("");
      expect(description.trim(), file).not.toBe("");
    }
  });
});
