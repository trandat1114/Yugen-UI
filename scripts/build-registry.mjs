#!/usr/bin/env node
/**
 * Sinh registry tương thích shadcn CLI vào public/r/ (site docs phục vụ tại <docs>/r/<item>.json):
 *
 *   npx shadcn@latest init https://trandat1114.github.io/Yugen-UI/r/init.json      # một lần / dự án
 *   npx shadcn@latest add https://trandat1114.github.io/Yugen-UI/r/button.json
 *
 *   public/r/registry.json   — danh mục (định dạng https://ui.shadcn.com/schema/registry.json, không kèm nội dung file)
 *   public/r/<item>.json     — từng item (https://ui.shadcn.com/schema/registry-item.json, kèm nội dung file)
 *     init / init-next       — registry:style (extends none) → components.json + theme + cn + YugenProvider, không kéo style shadcn
 *     theme                  — registry:file  → src/styles/yugen.css + tự chèn @import vào file CSS chính (Vite, TanStack Start)
 *     theme-next             — registry:file  → app/yugen.css cạnh app/globals.css (Next.js App Router, React Router)
 *     cn                     — registry:lib   → lib/cn.ts
 *     <component>            — registry:ui    → components/ui/<Name>/*.tsx (giữ nguyên thư mục để import tương đối chạy)
 *     block-<slug>           — registry:block → components/blocks/<slug>.tsx (src/docs/block-library, #163)
 *     all                    — mọi component một lần
 *
 * Component KHÔNG phụ thuộc theme: đường dẫn @import khác nhau giữa Vite và Next.js nên theme đi cùng init (một lần / dự án).
 *
 * Phụ thuộc npm và registryDependencies được suy ra từ import của từng file — thêm component mới không cần sửa script.
 *
 * CLI `yugen add` / `init` (packages/cli) đọc cùng output: tên item, `registry/yugen/{ui,lib,blocks}/…` trong `files[].path`,
 * import `@/lib/…` / `@/components/ui/…`, `meta` của block và item `theme`, `cn`, `yugen-provider`, `all` — đổi những thứ đó thì sửa cả CLI.
 *
 *   node scripts/build-registry.mjs                 # URL mặc định: homepage trong package.json + "r"
 *   REGISTRY_URL=http://localhost:5173/r node scripts/build-registry.mjs
 *
 * GitHub registry (https://ui.shadcn.com/docs/registry/github, #68): `npx shadcn@latest add trandat1114/Yugen-UI/button`.
 * The shadcn CLI reads registry.json and the source files from the repository as they are, so both are committed: src/ has
 * no "use client" and the theme is several files. Items and file paths are the same as in public/r; registryDependencies
 * are <owner>/<repo>/<item>. The output holds the dependency ranges and the version in package.json.
 *
 *   node scripts/build-registry.mjs --github            # writes registry.json and registry/yugen/ (npm run registry:github)
 *   node scripts/build-registry.mjs --github --check    # CI: fails when they are out of date
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "src");
const uiDir = path.join(src, "components", "ui");
const outDir = path.join(root, "public", "r");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));

const baseUrl = (process.env.REGISTRY_URL ?? new URL("r", pkg.homepage.endsWith("/") ? pkg.homepage : `${pkg.homepage}/`).href).replace(
  /\/$/,
  "",
);
const github = process.argv.includes("--github");
const check = process.argv.includes("--check");
if (check && !github) throw new Error("--check needs --github: public/r is not committed.");
/** owner/repo, e.g. trandat1114/Yugen-UI */
const repo = new URL(pkg.repository.url.replace(/^git\+/, "")).pathname.slice(1).replace(/\.git$/, "");
/** How an item refers to another one: its URL, or its GitHub address. */
const itemUrl = (name) => (github ? `${repo}/${name}` : `${baseUrl}/${name}.json`);

const read = (file) => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Z])([A-Z][a-z])/g, "$1-$2").toLowerCase();

/** Không phải dependency cần cài: peer của mọi dự án React. */
const PEERS = new Set(["react", "react-dom"]);
// Optional peers of the package (react-day-picker, #356) are dependencies of the source files that import them.
const optionalPeers = Object.entries(pkg.peerDependencies ?? {}).filter(([name]) => pkg.peerDependenciesMeta?.[name]?.optional);
const deps = { ...pkg.dependencies, ...Object.fromEntries(optionalPeers) };

function npmName(specifier) {
  const parts = specifier.split("/");
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}

const IMPORT_RE = /(?:^|\n)\s*(?:import|export)\s[^;]*?from\s+["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g;

/** Phân tích import của một file → { npm: Set, folders: Set (thư mục component khác), lib: Set (file trong src/lib) }. */
function analyse(file, ownFolder) {
  const code = read(file);
  const npm = new Set();
  const folders = new Set();
  const lib = new Set();
  for (const m of code.matchAll(IMPORT_RE)) {
    const spec = m[1] ?? m[2];
    if (spec.startsWith("@/lib/")) {
      lib.add(spec.slice("@/lib/".length));
    } else if (spec.startsWith("@/components/ui/")) {
      const folder = spec.slice("@/components/ui/".length).split("/")[0];
      if (folder !== ownFolder) folders.add(folder);
    } else if (spec.startsWith(".")) {
      const target = path.resolve(path.dirname(file), spec);
      const rel = path.relative(uiDir, target).split(path.sep);
      if (rel[0] === "..") {
        const fromSrc = path.relative(src, target).split(path.sep);
        if (fromSrc[0] === "lib") lib.add(fromSrc.slice(1).join("/"));
        else throw new Error(`${path.relative(root, file)}: import ngoài components/ui không hỗ trợ: ${spec}`);
      } else if (rel[0] !== ownFolder) folders.add(rel[0]);
    } else if (spec.startsWith("@/")) {
      throw new Error(`${path.relative(root, file)}: alias chưa hỗ trợ trong registry: ${spec}`);
    } else {
      const name = npmName(spec);
      if (PEERS.has(name)) continue;
      if (!deps[name]) throw new Error(`${path.relative(root, file)}: "${name}" không có trong dependencies của package.json`);
      npm.add(name);
    }
  }
  return { npm, folders, lib };
}

const withVersion = (name) => `${name}@${deps[name]}`;
const sorted = (set) => [...set].sort();

// ---------- Theme: src/index.css với file token nội tuyến, bỏ @import "tailwindcss" và @source ----------
function themeCss() {
  const indexPath = path.join(src, "index.css");
  const body = read(indexPath)
    .split("\n")
    .flatMap((line) => {
      const t = line.trim();
      if (/^@import\s+["']tailwindcss["'].*;$/.test(t)) return [];
      if (/^@source\b.*;$/.test(t)) return [];
      const local = t.match(/^@import\s+["'](\.{1,2}\/[^"']+\.css)["']\s*;$/);
      if (local) return [read(path.resolve(path.dirname(indexPath), local[1])).trim(), ""];
      return [line];
    })
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return (
    `/*! ${pkg.name} v${pkg.version} | Tailwind CSS v4 theme | MIT License */\n` +
    `/* Dùng sau @import "tailwindcss"; — ví dụ trong globals.css: @import "./styles/yugen.css"; */\n\n` +
    body +
    "\n"
  );
}

const SCHEMA_ITEM = "https://ui.shadcn.com/schema/registry-item.json";
const items = [];

// Hai biến thể theme: file CSS đặt sao cho @import tương đối luôn đúng. CLI tự thêm "src/" khi dự án có thư mục src,
// nên "app/yugen.css" nằm cạnh app/globals.css lẫn src/app/globals.css.
const THEMES = [
  { name: "theme", target: "styles/yugen.css", importPath: "./styles/yugen.css", layout: "Vite / TanStack Start (src/index.css)" },
  { name: "theme-next", target: "app/yugen.css", importPath: "./yugen.css", layout: "Next.js App Router / React Router (app/globals.css)" },
];
const theme = themeCss();
for (const t of THEMES) {
  items.push({
    name: t.name,
    type: "registry:file",
    title: `Yugen UI theme — ${t.layout}`,
    description:
      "Design tokens (light, dark, high contrast; Sakura, Web and Teams brands), the Tailwind v4 @theme bridge, utilities and keyframes. Imported into your main CSS file automatically.",
    dependencies: [],
    registryDependencies: [],
    files: [{ path: `registry/yugen/${t.target}`, type: "registry:file", target: t.target, content: theme }],
    css: { [`@import "${t.importPath}"`]: {} },
    docs: "The Yugen theme is now imported into your CSS. It replaces Tailwind's default colour, radius, shadow and font-size scales — use Yugen utilities (bg-background-1, rounded-medium, text-body1) instead; spacing uses the numeric scale (p-3, gap-4).",
  });
}

const libFiles = new Map(); // tên file trong src/lib → item name
function libItem(file) {
  if (libFiles.has(file)) return libFiles.get(file);
  const abs = path.join(src, "lib", file.endsWith(".ts") ? file : `${file}.ts`);
  const name = kebab(path.basename(abs, ".ts"));
  libFiles.set(file, name);
  const { npm, lib } = analyse(abs, null);
  items.push({
    name,
    type: "registry:lib",
    title: path.basename(abs),
    description: `Yugen UI helper ${path.basename(abs)}.`,
    dependencies: sorted(npm).map(withVersion),
    // cvx.ts dùng cn.ts (#355).
    registryDependencies: sorted(lib).map((file) => itemUrl(libItem(file))),
    files: [{ path: `registry/yugen/lib/${path.basename(abs)}`, type: "registry:lib", content: read(abs) }],
  });
  return name;
}

const folders = fs
  .readdirSync(uiDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

/** File trong components/ui không gắn "use client": hàm thường cho Server Component (#348). */
const SERVER_SAFE_FILES = new Set(["YugenProvider/document.ts", "AppShell/cookie.ts"]);

const componentNames = [];
/** Adapter cho thư viện form (hook-form cần react-hook-form, #162): không nằm trong `all`, người dùng tự thêm khi cần. */
const NOT_IN_ALL = new Set(["react-hook-form"]);
const withOptionalPeer = new Set();
for (const folder of folders) {
  const dir = path.join(uiDir, folder);
  const files = fs
    .readdirSync(dir)
    .filter((f) => /\.(tsx?|css)$/.test(f) && !/\.(test|spec|stories)\.tsx?$/.test(f))
    .sort();
  if (files.length === 0) continue;

  const npm = new Set();
  const regDeps = new Set();
  for (const file of files) {
    if (!/\.tsx?$/.test(file)) continue;
    const a = analyse(path.join(dir, file), folder);
    a.npm.forEach((n) => npm.add(n));
    a.folders.forEach((f) => regDeps.add(itemUrl(kebab(f))));
    a.lib.forEach((l) => regDeps.add(itemUrl(libItem(l))));
  }

  const name = kebab(folder);
  componentNames.push(name);
  if ([...npm].some((dep) => NOT_IN_ALL.has(dep))) withOptionalPeer.add(name);
  items.push({
    name,
    type: "registry:ui",
    title: folder,
    description: `Yugen UI ${folder} — Fluent 2-inspired, accessible, themeable (light / dark / high contrast, RTL).`,
    dependencies: sorted(npm).map(withVersion),
    registryDependencies: sorted(regDeps),
    files: files.map((file) => {
      const code = read(path.join(dir, file));
      // Như gói npm: mọi file component là client boundary (Next.js App Router); CLI tự bỏ khi rsc = false. Trừ file không
      // React mà Server Component gọi (SERVER_SAFE trong vite.lib.config.ts).
      const clientFile = /\.tsx?$/.test(file) && !SERVER_SAFE_FILES.has(`${folder}/${file}`);
      const content = clientFile && !/^["']use client["']/.test(code) ? `"use client";\n\n${code}` : code;
      return { path: `registry/yugen/ui/${folder}/${file}`, type: "registry:ui", content };
    }),
  });
}

// ---------- Blocks (#163): src/docs/block-library/NN-<slug>.tsx → block-<slug> ----------
// The docs page imports a block as it is; the registry copy drops `meta` (docs only) and replaces the barrel imports
// ("@/components/ui", "@/components/ui/dates") with one import per component file, as in the component items. `meta.packageImports`
// maps each of those files to its package entry, so `yugen add` can write the block for an app on the yugen-ui package.
// No vite here: registry-snapshot.mjs runs this script on `git archive` without node_modules.
const blockDir = path.join(src, "docs", "block-library");
const BLOCK_CATEGORIES = ["marketing", "app", "commerce"];
const BARRELS = [
  { file: path.join(uiDir, "index.ts"), entry: pkg.name },
  { file: path.join(uiDir, "dates.ts"), entry: `${pkg.name}/dates` },
];
const IDENT = String.raw`[A-Za-z_$][\w$]*`;
/** Names a module exports (`type` → types), following `export * from "./x"`. Enough for the component files, not a parser. */
function moduleExports(file, out = { values: new Set(), types: new Set() }, seen = new Set()) {
  if (seen.has(file)) return out;
  seen.add(file);
  const code = read(file);
  for (const m of code.matchAll(new RegExp(String.raw`^export\s+(?:declare\s+)?(?:async\s+)?(?:abstract\s+)?(function\*?|const|let|var|class|enum|type|interface)\s+(${IDENT})`, "gm")))
    (m[1] === "type" || m[1] === "interface" ? out.types : out.values).add(m[2]);
  for (const m of code.matchAll(/^export\s+(type\s+)?\{([^}]*)\}/gm))
    for (const spec of m[2].split(",").map((s) => s.trim()).filter(Boolean)) {
      const type = !!m[1] || spec.startsWith("type ");
      const name = spec.replace(/^type\s+/, "").split(/\s+as\s+/).pop();
      (type ? out.types : out.values).add(name);
    }
  for (const m of code.matchAll(/^export\s+\*\s+from\s+["'](\.[^"']+)["']/gm)) {
    const base = path.resolve(path.dirname(file), m[1]);
    const target = [".tsx", ".ts", "/index.tsx", "/index.ts"].map((ext) => base + ext).find((f) => fs.existsSync(f));
    if (target) moduleExports(target, out, seen);
  }
  return out;
}
/** Barrel → { name → "@/components/ui/Folder/File" }, and each such module → its package entry. */
const barrelNames = new Map();
const packageEntry = new Map([["@/lib/cn", pkg.name]]);
for (const { file, entry } of BARRELS) {
  const names = new Map();
  for (const m of read(file).matchAll(/^export\s+\*\s+from\s+["']\.\/([^"']+)["']/gm)) {
    const module = `@/components/ui/${m[1]}`;
    const abs = [".tsx", ".ts"].map((ext) => path.join(uiDir, m[1]) + ext).find((f) => fs.existsSync(f));
    if (!abs || !m[1].includes("/")) continue; // messages-en / messages-vi: not for blocks
    const { values, types } = moduleExports(abs);
    for (const name of [...values, ...types]) if (!names.has(name)) names.set(name, module);
    packageEntry.set(module, entry);
  }
  barrelNames.set(entry === pkg.name ? "@/components/ui" : "@/components/ui/dates", names);
}

function blockSource(file) {
  const code = read(file);
  const rel = path.relative(root, file);
  const metaMatch = code.match(/^export const meta = \{[^\n]*\};[ \t]*\n\n*|^export const meta = \{\n[\s\S]*?\n\};[ \t]*\n\n*/m);
  if (!metaMatch) throw new Error(`${rel}: no \`export const meta = { … };\``);
  const meta = Object.fromEntries(
    [...metaMatch[0].matchAll(/(\w+):\s*("(?:[^"\\]|\\.)*"|\d+|true|false)/g)].map(([, key, value]) => [key, JSON.parse(value)]),
  );
  if (!BLOCK_CATEGORIES.includes(meta.category)) throw new Error(`${rel}: meta.category must be one of ${BLOCK_CATEGORIES.join(", ")}`);
  const body = code
    .replace(metaMatch[0], "")
    .replace(/^import\s*\{([^}]*)\}\s*from\s*"(@\/components\/ui(?:\/dates)?)";[ \t]*\n/gm, (_m, specs, barrel) => {
      const byModule = new Map();
      for (const spec of specs.split(",").map((s) => s.trim()).filter(Boolean)) {
        const module = barrelNames.get(barrel).get(spec.replace(/^type\s+/, "").split(/\s+as\s+/)[0]);
        if (!module) throw new Error(`${rel}: "${spec}" is not exported by ${barrel}`);
        byModule.set(module, [...(byModule.get(module) ?? []), spec]);
      }
      return [...byModule].map(([module, list]) => `import { ${list.join(", ")} } from "${module}";\n`).join("");
    });
  return { meta, content: /^["']use client["']/.test(body) ? body : `"use client";\n\n${body}` };
}

const blockNames = [];
for (const file of fs.readdirSync(blockDir).filter((f) => /^\d+-[\w-]+\.tsx$/.test(f)).sort()) {
  const slug = file.replace(/^\d+-/, "").replace(/\.tsx$/, "");
  const { meta, content } = blockSource(path.join(blockDir, file));
  const npm = new Set();
  const regDeps = new Set();
  const packageImports = {};
  for (const m of content.matchAll(IMPORT_RE)) {
    const spec = m[1] ?? m[2];
    if (spec.startsWith("@/components/ui/")) {
      if (!packageEntry.has(spec)) throw new Error(`src/docs/block-library/${file}: ${spec} is not in the yugen-ui entry points`);
      packageImports[spec] = packageEntry.get(spec);
      regDeps.add(itemUrl(kebab(spec.split("/")[3])));
    } else if (spec === "@/lib/cn") {
      packageImports[spec] = packageEntry.get(spec);
      regDeps.add(itemUrl(libItem("cn")));
    } else if (spec.startsWith("@/") || spec.startsWith(".")) {
      throw new Error(`src/docs/block-library/${file}: blocks import only components, cn and npm packages: ${spec}`);
    } else if (!PEERS.has(npmName(spec))) {
      const name = npmName(spec);
      const range = deps[name] ?? pkg.devDependencies?.[name];
      if (!range) throw new Error(`src/docs/block-library/${file}: "${name}" is not in package.json`);
      npm.add(`${name}@${range}`);
    }
  }
  const name = `block-${slug}`;
  blockNames.push(name);
  items.push({
    name,
    type: "registry:block",
    title: meta.title,
    description: meta.description,
    categories: [meta.category],
    dependencies: sorted(npm),
    registryDependencies: sorted(regDeps),
    files: [{ path: `registry/yugen/blocks/${slug}.tsx`, type: "registry:component", target: `components/blocks/${slug}.tsx`, content }],
    meta: {
      packageImports: Object.fromEntries(Object.entries(packageImports).sort(([a], [b]) => a.localeCompare(b))),
      // yugen-ui/dates needs its optional peer in an app on the package; source mode gets it from the Calendar item.
      packageDependencies: Object.values(packageImports).includes(`${pkg.name}/dates`) ? [`react-day-picker@${pkg.peerDependencies["react-day-picker"]}`] : [],
    },
  });
}

items.push({
  name: "all",
  type: "registry:item",
  title: "All Yugen UI components",
  description: "Every Yugen UI component and the cn() helper. Run init first for the theme.",
  dependencies: [],
  registryDependencies: componentNames.filter((name) => !withOptionalPeer.has(name)).map(itemUrl),
  files: [],
});

// ---------- init: `npx shadcn@latest init <url>/r/init.json` — tạo components.json nếu thiếu, không cài style mặc định của shadcn ----------
for (const [name, themeName, framework] of [
  ["init", "theme", "Vite, TanStack Start"],
  ["init-next", "theme-next", "Next.js App Router, React Router"],
]) {
  items.push({
    name,
    type: "registry:style",
    extends: "none",
    title: `Yugen UI — init (${framework})`,
    description: `Set up Yugen UI in a ${framework} project: theme, cn() and YugenProvider, without the default shadcn/ui style.`,
    dependencies: [],
    registryDependencies: [itemUrl(themeName), itemUrl(libItem("cn")), itemUrl("yugen-provider")],
    files: [],
    docs: `Yugen UI is ready. Wrap your app once — <YugenProvider applyToDocument><Toaster />…</YugenProvider> from "@/components/ui/YugenProvider/YugenProvider" — then add components: npx shadcn@latest add ${itemUrl("button")}`,
  });
}

// ---------- Ghi file ----------
const index = {
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "yugen",
  homepage: pkg.homepage,
  items: items.map(({ files, ...rest }) => ({ ...rest, files: files.map(({ content: _content, ...f }) => f) })),
};
const json = (value) => `${JSON.stringify(value, null, 2)}\n`;
if (github) writeGitHub();
else writePublic();

function writePublic() {
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });
  for (const item of items) fs.writeFileSync(path.join(outDir, `${item.name}.json`), json({ $schema: SCHEMA_ITEM, ...item }));
  fs.writeFileSync(path.join(outDir, "registry.json"), json(index));

  const bytes = items.reduce((n, i) => n + fs.statSync(path.join(outDir, `${i.name}.json`)).size, 0);
  console.log(`registry: ${items.length} item (${componentNames.length} component, ${blockNames.length} block) → public/r/ · ${(bytes / 1024).toFixed(0)} kB · ${baseUrl}`);
}

function writeGitHub() {
  const filesDir = path.join(root, "registry");
  const outputs = new Map([["registry.json", json(index)]]);
  for (const file of items.flatMap((item) => item.files)) outputs.set(file.path, file.content);

  if (check) {
    const committed = fs.existsSync(filesDir)
      ? fs
          .readdirSync(filesDir, { recursive: true, withFileTypes: true })
          .filter((entry) => entry.isFile())
          .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"))
      : [];
    const stale = committed.filter((file) => !outputs.has(file));
    const changed = [...outputs].filter(([file, content]) => {
      const abs = path.join(root, file);
      return !fs.existsSync(abs) || read(abs) !== content;
    });
    for (const file of stale) console.error(`✗ ${file} is no longer generated`);
    for (const [file] of changed) console.error(`✗ ${file} is missing or out of date`);
    if (stale.length || changed.length) {
      console.error("Run `npm run registry:github` and commit registry.json and registry/.");
      process.exit(1);
    }
    console.log(`registry (GitHub): OK, ${items.length} items, ${outputs.size - 1} files`);
    return;
  }

  fs.rmSync(filesDir, { recursive: true, force: true });
  for (const [file, content] of outputs) {
    const abs = path.join(root, file);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content);
  }
  console.log(`registry (GitHub): ${items.length} items, ${outputs.size - 1} files → registry.json, registry/ · ${repo}`);
}
