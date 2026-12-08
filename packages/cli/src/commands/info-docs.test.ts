import { afterEach, describe, expect, it, vi } from "vitest";
import { CliError } from "../lib/errors.js";
import { installYugen, tmpDir, viteProject, writeFiles, writeRegistry } from "../test/fixtures.js";
import { add } from "./add.js";
import { docs, findEntry, parseLlms } from "./docs.js";
import { info, projectInfo } from "./info.js";
import { init } from "./init.js";

/** `yugen info` and `yugen docs` (#497): project context and component docs for agents. */
const ctx = { interactive: false };

afterEach(() => vi.restoreAllMocks());

describe("yugen info", () => {
  it("package mode: version, CSS with the theme, provider", () => {
    const cwd = installYugen(
      viteProject({
        "src/index.css": '@import "tailwindcss";\n@import "yugen-ui/theme.css";\n',
        "src/main.tsx": 'import { YugenProvider } from "yugen-ui";\nexport const App = () => <YugenProvider applyToDocument />;\n',
      }),
    );
    writeFiles(cwd, { "package.json": JSON.stringify({ dependencies: { "yugen-ui": "^0.15.0", react: "^19.3.1" }, devDependencies: { vite: "^6.0.0", tailwindcss: "^4.1.0" } }) });
    const result = projectInfo(cwd);
    expect(result).toMatchObject({
      mode: "package",
      framework: "vite",
      versions: { "yugen-ui": "0.15.0", react: "^19.3.1", tailwindcss: "^4.1.0" },
      css: { file: "src/index.css", theme: true },
      provider: "src/main.tsx",
      source: null,
      config: null,
    });
    expect(result.docs.llms).toMatch(/\/llms\.txt$/);
  });

  it("source mode: yugen.json, copied components and their alias", async () => {
    const registry = writeRegistry();
    const cwd = viteProject();
    await init({ cwd, mode: "source", registry, install: false }, ctx);
    await add({ cwd, names: ["button"], registry, install: false }, ctx);
    const result = projectInfo(cwd);
    expect(result.mode).toBe("source");
    expect(result.config).toEqual({ file: "yugen.json" });
    expect(result.source).toMatchObject({ dir: "src/components/ui", alias: "@/components/ui" });
    expect(result.source?.components).toContain("Button");
  });

  it("flags both modes, and a project without Yugen UI", () => {
    const both = installYugen(viteProject({ "src/components/ui/Button/Button.tsx": "export const Button = () => null;\n" }));
    writeFiles(both, { "package.json": JSON.stringify({ dependencies: { "yugen-ui": "^0.15.0" } }) });
    expect(projectInfo(both).mode).toBe("both");

    const none = projectInfo(viteProject());
    expect(none).toMatchObject({ mode: null, provider: null, source: null, versions: { "yugen-ui": null } });
    expect(projectInfo(tmpDir())).toMatchObject({ mode: null, framework: null, packageManager: null });
  });

  it("reports a broken yugen.json instead of failing, and prints JSON", () => {
    const cwd = viteProject({ "yugen.json": "{ not json" });
    expect(projectInfo(cwd).config).toMatchObject({ file: "yugen.json", error: expect.any(String) });
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    info({ cwd, json: true });
    expect(JSON.parse(String(log.mock.calls[0][0]))).toMatchObject({ mode: null, config: { file: "yugen.json" } });
  });
});

const SITE = "https://docs.test/Yugen-UI/";
const LLMS = `# Yugen UI

> Summary.

## Guides

- [Quick start](${SITE}concepts/quick-start): install

## Data display

- [DataGrid](${SITE}components/datagrid.md): DataGrid shows rows you can sort and select.
- [Zoom & brush](${SITE}components/chartzoom.md): brush adds an overview strip.

## Inputs

- [DatePicker](${SITE}components/datepicker.md): pick a date.
`;

function fakeFetch(pages: Record<string, string>) {
  return vi.fn(async (url: string | URL | Request) => {
    const body = pages[String(url)];
    return new Response(body ?? "not found", { status: body === undefined ? 404 : 200 });
  }) as unknown as typeof fetch;
}

describe("yugen docs", () => {
  it("parses llms.txt and finds a component by name or slug", () => {
    const entries = parseLlms(LLMS);
    expect(entries.map((e) => e.slug)).toEqual(["datagrid", "chartzoom", "datepicker"]);
    expect(findEntry(entries, "data-grid")?.name).toBe("DataGrid");
    expect(findEntry(entries, "DatePicker")?.slug).toBe("datepicker");
    expect(findEntry(entries, "chartzoom")?.name).toBe("Zoom & brush");
    expect(findEntry(entries, "grid")).toBeNull();
  });

  it("prints the Markdown page, or JSON", async () => {
    const fetchImpl = fakeFetch({ [`${SITE}llms.txt`]: LLMS, [`${SITE}components/datagrid.md`]: "# DataGrid\n\nRows.\n" });
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    await docs({ name: "data-grid", docsUrl: SITE, fetch: fetchImpl });
    expect(log).toHaveBeenLastCalledWith("# DataGrid\n\nRows.");
    await docs({ name: "DataGrid", json: true, docsUrl: SITE, fetch: fetchImpl });
    expect(JSON.parse(String(log.mock.lastCall?.[0]))).toMatchObject({ name: "DataGrid", slug: "datagrid", markdown: "# DataGrid\n\nRows.\n" });
  });

  it("suggests close names, explains a site without llms.txt, and stays on the docs origin", async () => {
    const fetchImpl = fakeFetch({ [`${SITE}llms.txt`]: LLMS });
    await expect(docs({ name: "date", docsUrl: SITE, fetch: fetchImpl })).rejects.toMatchObject({ hint: "Did you mean: DatePicker?" });
    await expect(docs({ name: "button", docsUrl: "https://old.test/", fetch: fetchImpl })).rejects.toThrow("has no llms.txt yet");

    const elsewhere = fakeFetch({ [`${SITE}llms.txt`]: "- [Button](https://evil.test/components/button.md): x\n" });
    await expect(docs({ name: "button", docsUrl: SITE, fetch: elsewhere })).rejects.toBeInstanceOf(CliError);
  });
});
