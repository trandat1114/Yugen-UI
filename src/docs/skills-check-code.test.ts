/**
 * The code checker that ships with the agent skill (skills/yugen-ui/scripts/check-code.mjs, #498): it reports the
 * mistakes the skill warns about, and stays quiet on every example of the docs.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { checkSource } from "../../skills/yugen-ui/scripts/check-code.mjs";
import { loadAllComponentDocs } from "./registry";
import { exampleToApp } from "./stackblitz";

const rules = (source: string) => checkSource(source).map((problem) => problem.rule);

describe("check-code", () => {
  it("passes idiomatic Yugen UI code", () => {
    const source = `import { Delete20Regular } from "@fluentui/react-icons";
import { Button, Dialog, DialogActions, DialogSurface, DialogTitle, Field, Input } from "yugen-ui";

export function Example() {
  return (
    <Dialog>
      <DialogSurface>
        <DialogTitle>Delete file?</DialogTitle>
        <Field label="Reason"><Input /></Field>
        <DialogActions>
          <Button appearance="danger" size="small" shape="rounded" icon={<Delete20Regular />} aria-label="Delete" />
        </DialogActions>
      </DialogSurface>
    </Dialog>
  );
}`;
    expect(checkSource(source)).toEqual([]);
  });

  it("reports Tailwind palette, scales and dark: overrides", () => {
    const source = `<div className="rounded-lg border border-gray-200 bg-white text-sm shadow-md dark:bg-zinc-900 hover:bg-blue-500/50" />`;
    expect(rules(source).filter((rule) => rule === "palette-color")).toHaveLength(4);
    expect(rules(source).filter((rule) => rule === "tailwind-scale")).toHaveLength(3);
    expect(rules(source)).toContain("dark-variant");
  });

  it("allows Yugen tokens that look like palette names", () => {
    expect(checkSource(`<span className="bg-teal-bg text-teal-fg rounded-xlarge shadow-8 text-large-title" />`)).toEqual([]);
  });

  it("reports shadcn/ui props and names", () => {
    const source = `import { Button, DropdownMenu } from "yugen-ui";
<Button variant="destructive" size="sm">Delete</Button>
<DropdownMenu />`;
    expect(rules(source)).toEqual(expect.arrayContaining(["unknown-export", "shadcn-prop", "shadcn-prop"]));
    expect(rules(`<AlertDialog><AvatarFallback /></AlertDialog>`)).toEqual(["unknown-component", "unknown-component"]);
  });

  it("reports mixed install modes, a dialog without a title and an unlabeled icon button", () => {
    expect(rules(`import { Button } from "yugen-ui";\nimport { Input } from "@/components/ui";`)).toContain("mixed-modes");
    expect(rules(`<DialogSurface><p>Body</p></DialogSurface>`)).toContain("dialog-title");
    expect(rules(`<Button icon={<Add20Regular />} />`)).toEqual(["icon-button-label"]);
    expect(rules(`<Button icon={<Add20Regular />}>Add</Button>`)).toEqual([]);
  });

  it("finds nothing in the docs examples", async () => {
    const found: string[] = [];
    for (const doc of await loadAllComponentDocs("en")) {
      for (const example of [doc.hero, ...doc.examples]) {
        for (const problem of checkSource(exampleToApp(example.code, example.setup))) {
          found.push(`${doc.slug} › ${example.title}: ${problem.rule} ${problem.message}`);
        }
      }
    }
    expect(found).toEqual([]);
  }, 60_000);

  it("finds nothing in the templates", () => {
    const dir = path.resolve(import.meta.dirname, "template-library");
    const found = fs
      .readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".tsx"))
      .flatMap((entry) => {
        const file = path.join(entry.parentPath, entry.name);
        return checkSource(fs.readFileSync(file, "utf8")).map((p) => `${path.relative(dir, file)}:${p.line} ${p.rule}`);
      });
    expect(found).toEqual([]);
  });
});
