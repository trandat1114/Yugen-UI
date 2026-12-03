import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CliError } from "../lib/errors.js";
import { viteProject, writeFiles } from "../test/fixtures.js";
import { migrate, planMigration } from "./migrate.js";

/** `yugen migrate` (#164) on a project: which files, dry run, writes, copied components left alone. */
const ctx = { interactive: false };
const read = (cwd: string, file: string) => fs.readFileSync(path.join(cwd, file), "utf8");
const APP = `import { Divider, YugenProvider } from "yugen-ui";
export const App = () => (
  <YugenProvider withToaster>
    <Divider vertical />
  </YugenProvider>
);
`;

afterEach(() => vi.restoreAllMocks());

describe("yugen migrate", () => {
  it("plans the app code only, and nothing for files that are up to date", () => {
    const cwd = viteProject({ "src/App.tsx": APP, "src/Other.tsx": 'import { Button } from "yugen-ui";\nexport const B = () => <Button />;\n' });
    const plan = planMigration({ cwd, paths: [] });
    expect(plan.map((f) => f.file)).toEqual(["src/App.tsx"]);
    expect(plan[0].changes).toMatchObject({ props: 1, "provider-toaster": 1 });
  });

  it("--dry-run writes nothing; a normal run writes and a second run finds nothing", async () => {
    const cwd = viteProject({ "src/App.tsx": APP });
    vi.spyOn(console, "log").mockImplementation(() => {});
    await migrate({ cwd, paths: [], dryRun: true }, ctx);
    expect(read(cwd, "src/App.tsx")).toBe(APP);

    await migrate({ cwd, paths: [] }, ctx);
    expect(read(cwd, "src/App.tsx")).toContain('<Divider orientation="vertical" />');
    expect(read(cwd, "src/App.tsx")).toContain("<Toaster />");
    expect(planMigration({ cwd, paths: [] })).toEqual([]);
  });

  it("source mode: follows the alias and leaves the copied components to `yugen update`", () => {
    const cwd = viteProject({
      "yugen.json": JSON.stringify({
        mode: "source",
        framework: "vite",
        rsc: false,
        css: "src/index.css",
        paths: { ui: "src/components/ui", lib: "src/lib" },
        aliases: { ui: "@/ui", lib: "@/lib" },
      }),
      "src/App.tsx": 'import { Divider } from "@/ui";\nexport const A = () => <Divider vertical />;\n',
      "src/components/ui/Divider/Divider.tsx": 'import { Divider } from "@/ui";\nexport const X = () => <Divider vertical />;\n',
    });
    expect(planMigration({ cwd, paths: [] }).map((f) => f.file)).toEqual(["src/App.tsx"]);
  });

  it("takes explicit files and folders, and rejects a missing path", () => {
    const cwd = viteProject({ "lib/Widget.tsx": 'import { List } from "yugen-ui";\nexport const W = () => <List variant="subtle" />;\n' });
    writeFiles(cwd, { "lib/notes.md": "p-M" });
    expect(planMigration({ cwd, paths: ["lib"] }).map((f) => f.file)).toEqual(["lib/Widget.tsx"]);
    expect(() => planMigration({ cwd, paths: ["nope"] })).toThrow(CliError);
  });
});
