import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { CliError } from "../lib/errors.js";
import { CONFIG_FILE } from "../lib/constants.js";
import { tmpDir, viteProject, writeFiles, writeRegistry } from "../test/fixtures.js";
import { add } from "./add.js";
import { create, loadTemplates, toPackageName } from "./create.js";
import { diff } from "./diff.js";
import { compareVersions, diagnose } from "./doctor.js";
import { init } from "./init.js";
import { list } from "./list.js";

const ctx = { interactive: false };
const read = (cwd: string, file: string) => fs.readFileSync(path.join(cwd, file), "utf8");
const json = (cwd: string, file: string) => JSON.parse(read(cwd, file));
/** templates/ ở gốc repo (bản chưa đổi .gitignore → _gitignore). */
const repoTemplates = fileURLToPath(new URL("../../../../templates", import.meta.url));

describe("create", () => {
  it("copies a template and names the package after the directory", async () => {
    const cwd = tmpDir();
    const { target } = await create({ cwd, dir: "My App", template: "starter", install: false, git: false, templatesDir: repoTemplates }, ctx);
    expect(json(target, "package.json").name).toBe("my-app");
    expect(fs.existsSync(path.join(target, ".gitignore"))).toBe(true);
    expect(read(target, "src/index.css")).toContain('@import "./yugen-ui.css"');
  });

  it("restores _package.json and _gitignore from the bundled copy (#381: no nested manifests in the npm package)", async () => {
    const bundled = tmpDir();
    const dir = (JSON.parse(read(repoTemplates, "templates.json")) as { name: string; dir: string }[]).find((t) => t.name === "starter")!.dir;
    fs.copyFileSync(path.join(repoTemplates, "templates.json"), path.join(bundled, "templates.json"));
    fs.cpSync(path.join(repoTemplates, dir), path.join(bundled, dir), { recursive: true, filter: (src) => !/[\\/](node_modules|dist)$/.test(src) });
    fs.renameSync(path.join(bundled, dir, "package.json"), path.join(bundled, dir, "_package.json"));
    fs.renameSync(path.join(bundled, dir, ".gitignore"), path.join(bundled, dir, "_gitignore"));
    const { target } = await create({ cwd: tmpDir(), dir: "app", template: "starter", install: false, git: false, templatesDir: bundled }, ctx);
    expect(json(target, "package.json").name).toBe("app");
    expect(fs.existsSync(path.join(target, ".gitignore"))).toBe(true);
    expect(fs.existsSync(path.join(target, "_package.json"))).toBe(false);
    expect(fs.existsSync(path.join(target, "_gitignore"))).toBe(false);
  });

  it("next-starter: a Next.js app; --lang works without index.html; doctor finds the theme and the provider", async () => {
    const cwd = tmpDir();
    const base = { cwd, template: "next-starter", install: false, git: false, templatesDir: repoTemplates };
    const { target } = await create({ ...base, dir: "next-app" }, ctx);
    expect(json(target, "package.json")).toMatchObject({ name: "next-app", scripts: { build: "yugen css && next build" } });
    expect(read(target, "src/app/globals.css")).toContain('@import "./yugen-ui.css"');
    const checks = await diagnose({ cwd: target, offline: true });
    expect(checks.find((c) => c.message.startsWith("Theme imported"))?.message).toContain("src/app/globals.css");
    expect(checks.find((c) => c.message.startsWith("YugenProvider found"))?.level).toBe("ok");

    const { target: vi } = await create({ ...base, dir: "next-vi", lang: "vi" }, ctx);
    expect(read(vi, "src/content/index.ts")).toBe('export { default } from "./vi";\n');
    expect(fs.existsSync(path.join(vi, "src/content/en.ts"))).toBe(false);
  });

  it("--lang keeps one language: content/index.ts, the other file removed, <html lang>", async () => {
    const cwd = tmpDir();
    const base = { cwd, template: "starter", install: false, git: false, templatesDir: repoTemplates };
    const { target: vi } = await create({ ...base, dir: "vi", lang: "vi" }, ctx);
    expect(read(vi, "src/content/index.ts")).toContain('from "./vi"');
    expect(fs.existsSync(path.join(vi, "src/content/en.ts"))).toBe(false);
    expect(read(vi, "index.html")).toContain('<html lang="vi"');
    // Meta tĩnh theo ngôn ngữ từ templates.json.
    const meta = (JSON.parse(read(repoTemplates, "templates.json")) as { name: string; meta: Record<string, { title: string; description: string }> }[])
      .find((t) => t.name === "starter")!.meta;
    expect(read(vi, "index.html")).toContain(`<title>${meta.vi.title}</title>`);
    expect(read(vi, "index.html")).toContain(`<meta name="description" content="${meta.vi.description.replace(/&/g, "&amp;")}"`);
    expect(read(vi, "index.html")).toContain(`<meta property="og:title" content="${meta.vi.title}"`);
    // Không truyền --lang (và không tương tác): tiếng Anh.
    const { target: en } = await create({ ...base, dir: "en" }, ctx);
    expect(read(en, "src/content/index.ts")).toContain('from "./en"');
    expect(fs.existsSync(path.join(en, "src/content/vi.ts"))).toBe(false);
    expect(read(en, "index.html")).toContain('<html lang="en"');
    expect(read(en, "index.html")).toContain(`<title>${meta.en.title}</title>`);
    await expect(create({ ...base, dir: "fr", lang: "fr" }, ctx)).rejects.toThrow(/no "fr" text/);
    // Template chưa tách nội dung: chỉ cảnh báo, giữ nguyên file.
    const plain = writeFiles(tmpDir(), {
      "templates.json": JSON.stringify([{ dir: "vite-plain", name: "plain", title: "Plain", hint: "" }]),
      "vite-plain/package.json": JSON.stringify({ name: "vite-plain" }),
      "vite-plain/index.html": '<html lang="vi">',
    });
    const { target: kept } = await create({ ...base, dir: "plain", template: "plain", lang: "en", templatesDir: plain }, ctx);
    expect(read(kept, "index.html")).toBe('<html lang="vi">');
  });

  it("--lang also removes the other language's folder (blog posts in src/content/<lang>/posts)", async () => {
    const cwd = tmpDir();
    const base = { cwd, template: "blog", install: false, git: false, templatesDir: repoTemplates };
    const { target: vi } = await create({ ...base, dir: "vi", lang: "vi" }, ctx);
    expect(read(vi, "src/content/index.ts")).toContain('from "./vi"');
    expect(fs.readdirSync(path.join(vi, "src/content")).sort()).toEqual(["index.ts", "types.ts", "vi", "vi.ts"]);
    expect(fs.readdirSync(path.join(vi, "src/content/vi/posts")).length).toBeGreaterThan(0);
    expect(read(vi, "index.html")).toContain('<html lang="vi"');
    const { target: en } = await create({ ...base, dir: "en" }, ctx);
    expect(fs.readdirSync(path.join(en, "src/content")).sort()).toEqual(["en", "en.ts", "index.ts", "types.ts"]);
    expect(fs.readdirSync(path.join(en, "src/content/en/posts")).length).toBeGreaterThan(0);
    // SaaS: chỉ có file theo ngôn ngữ.
    const { target: saas } = await create({ ...base, dir: "saas", template: "saas", lang: "vi" }, ctx);
    expect(fs.readdirSync(path.join(saas, "src/content")).sort()).toEqual(["index.ts", "types.ts", "vi.ts"]);
  });

  it("refuses a non-empty directory without --force and unknown templates", async () => {
    const cwd = writeFiles(tmpDir(), { "app/keep.txt": "x" });
    const opts = { cwd, dir: "app", template: "saas", install: false, git: false, templatesDir: repoTemplates };
    await expect(create(opts, ctx)).rejects.toThrow(/not empty/);
    await expect(create({ ...opts, force: true }, ctx)).resolves.toBeTruthy();
    expect(read(cwd, "app/keep.txt")).toBe("x");
    await expect(create({ ...opts, dir: "b", template: "nope" }, ctx)).rejects.toThrow(/Unknown template/);
  });

  it("lists every template from the manifest", () => {
    expect(loadTemplates(repoTemplates).map((t) => t.name)).toEqual(["starter", "saas", "blog", "dashboard", "ai-chat", "glass", "landing", "admin", "next-starter", "docs", "store"]);
    expect(toPackageName("  Ứng dụng Đẹp ")).toBe("ung-dung-dep");
    expect(toPackageName(".hidden App")).toBe("hidden-app");
  });
});

describe("init --mode package", () => {
  it("imports yugen-ui.css (yugen css) after tailwindcss and records the mode", async () => {
    const cwd = viteProject();
    await init({ cwd, mode: "package", install: false }, ctx);
    expect(read(cwd, "src/index.css")).toBe('@import "tailwindcss";\n@import "./yugen-ui.css";\n\nbody { margin: 0; }\n');
    // yugen-ui is not installed yet (--no-install): theme.css until `yugen css` runs again.
    expect(read(cwd, "src/yugen-ui.css")).toContain('\n@import "yugen-ui/theme.css";\n');
    expect(json(cwd, "yugen.json")).toEqual({ mode: "package", framework: "vite", rsc: false, css: "src/index.css" });
    await init({ cwd, mode: "package", install: false }, ctx);
    expect(read(cwd, "src/index.css").match(/yugen-ui\.css/g)).toHaveLength(1);
  });

  it("falls back to styles.css without Tailwind v4", async () => {
    const cwd = writeFiles(tmpDir(), {
      "package.json": JSON.stringify({ dependencies: { react: "^19.3.1", vite: "^6.0.0" } }),
      "src/main.tsx": 'import { App } from "./App";\n',
    });
    await init({ cwd, mode: "package", install: false }, ctx);
    expect(read(cwd, "src/main.tsx")).toBe('import "yugen-ui/styles.css";\nimport { App } from "./App";\n');
    await expect(init({ cwd, mode: "source", install: false }, ctx)).rejects.toThrow(/Tailwind CSS v4/);
  });
});

describe("init --mode source + add", () => {
  it("copies the theme, cn and YugenProvider with the project alias", async () => {
    const registry = writeRegistry();
    const cwd = viteProject();
    await init({ cwd, mode: "source", registry, install: false }, ctx);

    const config = json(cwd, "yugen.json");
    expect(config).toMatchObject({
      mode: "source",
      rsc: false,
      css: "src/index.css",
      paths: { ui: "src/components/ui", lib: "src/lib" },
      aliases: { ui: "@/components/ui", lib: "@/lib" },
    });
    expect(read(cwd, "src/yugen.css")).toContain("--yugen");
    expect(read(cwd, "src/index.css")).toMatch(/^@import "tailwindcss";\n@import "\.\/yugen\.css";\n/);
    expect(read(cwd, "src/lib/cn.ts")).toContain("clsx");
    const provider = read(cwd, "src/components/ui/YugenProvider/YugenProvider.tsx");
    expect(provider).not.toContain("use client");
    expect(provider).toContain('from "@/lib/cn"');
    expect(provider).toContain('from "@/components/ui/Spinner/Spinner"');

    const doctor = await diagnose({ cwd, offline: true });
    expect(doctor.filter((c) => c.level === "error")).toEqual([]);
    expect(doctor.find((c) => c.message.startsWith("YugenProvider"))?.level).toBe("warn");
  });

  it("adds components, keeps local edits unless --overwrite", async () => {
    const registry = writeRegistry();
    const cwd = viteProject();
    await init({ cwd, mode: "source", registry, install: false }, ctx);
    await add({ cwd, names: ["Button"], registry, install: false }, ctx);
    const file = "src/components/ui/Button/Button.tsx";
    expect(read(cwd, file)).toContain('import { Spinner } from "../Spinner/Spinner"');

    fs.writeFileSync(path.join(cwd, file), "// edited\n");
    await add({ cwd, names: ["button"], registry, install: false }, ctx);
    expect(read(cwd, file)).toBe("// edited\n");
    await add({ cwd, names: ["button"], registry, install: false, overwrite: true }, ctx);
    expect(read(cwd, file)).toContain("export const Button");

    await expect(add({ cwd, names: ["buton"], registry }, ctx)).rejects.toSatisfy(
      (e) => e instanceof CliError && /button/.test(e.hint ?? ""),
    );
    const rows = (await list({ cwd, registry, json: true })) as { name: string; installed: boolean }[];
    expect(rows.filter((r) => r.installed).map((r) => r.name)).toEqual(["spinner", "button", "yugen-provider"]);
  });

  it("uses relative imports when the project has no alias, and keeps \"use client\" for Next.js", async () => {
    const registry = writeRegistry();
    const cwd = writeFiles(tmpDir(), {
      "package.json": JSON.stringify({ dependencies: { next: "16.0.0", react: "19.0.0", tailwindcss: "^4.1.0" } }),
      "app/globals.css": '@import "tailwindcss";\n',
      "app/layout.tsx": "export default function Layout() {}\n",
    });
    await init({ cwd, mode: "source", registry, install: false }, ctx);
    expect(json(cwd, "yugen.json")).toMatchObject({ framework: "next", rsc: true, css: "app/globals.css", paths: { ui: "components/ui", lib: "lib" } });
    expect(fs.existsSync(path.join(cwd, "app/yugen.css"))).toBe(true);
    const provider = read(cwd, "components/ui/YugenProvider/YugenProvider.tsx");
    expect(provider.startsWith('"use client";')).toBe(true);
    expect(provider).toContain('from "../../../lib/cn"');
    expect(provider).toContain('from "../Spinner/Spinner"');
  });

  it("add does nothing in package mode", async () => {
    const cwd = viteProject();
    await init({ cwd, mode: "package", install: false }, ctx);
    await add({ cwd, names: ["button"] }, ctx);
    expect(fs.existsSync(path.join(cwd, "src/components"))).toBe(false);
  });

  it("adds a block with the components it uses, in source mode", async () => {
    const registry = writeRegistry();
    const cwd = viteProject();
    await init({ cwd, mode: "source", registry, install: false }, ctx);
    await add({ cwd, names: ["block-login"], registry, install: false }, ctx);
    const block = read(cwd, "src/components/blocks/login.tsx");
    expect(block).not.toContain("use client");
    expect(block).toContain('import { Button } from "@/components/ui/Button/Button";');
    expect(fs.existsSync(path.join(cwd, "src/components/ui/Button/Button.tsx"))).toBe(true);

    const rows = (await list({ cwd, registry, json: true, blocks: true })) as { name: string; installed: boolean; categories: string[] }[];
    expect(rows).toMatchObject([{ name: "block-login", installed: true, categories: ["app"] }]);
    await expect(diff({ cwd, names: ["block-login"], registry })).rejects.toThrow(/is a block/);
    await expect(add({ cwd, names: ["block-logn"], registry }, ctx)).rejects.toSatisfy(
      (e) => e instanceof CliError && /Unknown block/.test(e.message) && /block-login/.test(e.hint ?? ""),
    );
  });

  it("writes a block with yugen-ui imports in package mode", async () => {
    const registry = writeRegistry();
    const cwd = viteProject();
    await init({ cwd, mode: "package", install: false }, ctx);
    await add({ cwd, names: ["block/login"], registry, install: false }, ctx);
    const block = read(cwd, "src/components/blocks/login.tsx");
    expect(block).toBe(
      'import { useState } from "react";\nimport { Mail20Regular } from "@fluentui/react-icons";\nimport { Button, Spinner } from "yugen-ui";\n\nexport default function LoginBlock() {\n  return [useState, Mail20Regular, Button, Spinner];\n}\n',
    );
    expect(fs.existsSync(path.join(cwd, "src/components/ui"))).toBe(false);
    await expect(add({ cwd, names: ["block-button"], registry }, ctx)).rejects.toThrow(/Unknown block/);
  });
});

describe("doctor", () => {
  it("reports a missing theme and a theme imported before tailwindcss", async () => {
    const cwd = viteProject();
    expect((await diagnose({ cwd, offline: true })).find((c) => c.message.includes("not imported"))?.level).toBe("error");
    fs.writeFileSync(path.join(cwd, "src/index.css"), '@import "yugen-ui/theme.css";\n@import "tailwindcss";\n');
    expect((await diagnose({ cwd, offline: true })).find((c) => c.message.includes("before"))?.level).toBe("error");
  });

  it("reports React 18 as an error (yugen-ui 0.15 needs React 19)", async () => {
    const cwd = viteProject();
    const pkg = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf8"));
    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ ...pkg, dependencies: { ...pkg.dependencies, react: "^18.3.1" } }));
    const react = (await diagnose({ cwd, offline: true })).find((c) => c.message.startsWith("React"));
    expect(react).toMatchObject({ level: "error", message: expect.stringContaining("React 19") });
  });

  it("treats an app with yugen-ui installed and no yugen.json as package mode", async () => {
    const cwd = tmpDir();
    const { target } = await create({ cwd, dir: "app", template: "starter", install: false, git: false, templatesDir: repoTemplates }, ctx);
    const checks = await diagnose({ cwd: target, offline: true });
    expect(checks.find((c) => c.message.includes(CONFIG_FILE))).toMatchObject({ level: "ok", message: expect.stringMatching(/^Package mode/) });
    await expect(add({ cwd: target, names: ["button"] }, ctx)).resolves.toBeUndefined();
  });

  it("compares versions", () => {
    expect(compareVersions("0.7.2", "0.8.0")).toBeLessThan(0);
    expect(compareVersions("1.0.0", "1.0.0-beta.1")).toBe(0);
    expect(compareVersions("v1.2.10", "1.2.9")).toBeGreaterThan(0);
  });
});
