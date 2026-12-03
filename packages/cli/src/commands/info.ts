import fs from "node:fs";
import path from "node:path";
import { loadConfig, type YugenConfig } from "../lib/config.js";
import { CONFIG_FILE, DOCS_URL, PACKAGE } from "../lib/constants.js";
import { cssImports } from "../lib/css.js";
import { exists, readText, toPosix } from "../lib/fs.js";
import {
  allDeps,
  detectFramework,
  detectPackageManager,
  findCssFile,
  findProviderUsage,
  installedVersion,
  readPkg,
  type Framework,
  type PackageManager,
} from "../lib/project.js";
import { pc } from "../lib/ui.js";

export interface InfoOptions {
  cwd: string;
  json?: boolean;
}

/** What `yugen info` knows about a project (#497). Read-only and offline: package.json, yugen.json, node_modules, files. */
export interface ProjectInfo {
  /** package: npm package; source: copied files; both: the two mixed in one project; null: no Yugen UI found. */
  mode: "package" | "source" | "both" | null;
  config: { file: string; error?: string } | null;
  framework: Framework | null;
  packageManager: PackageManager | null;
  /** Installed versions (node_modules), else the range declared in package.json, else null. */
  versions: { "yugen-ui": string | null; react: string | null; tailwindcss: string | null; typescript: string | null };
  css: { file: string | null; theme: boolean };
  /** File that renders <YugenProvider>, or null. */
  provider: string | null;
  /** Source mode: folders of copied components (Button, Dialog…) and where they are. */
  source: { dir: string; alias: string | null; components: string[] } | null;
  docs: { site: string; llms: string };
}

/** Yugen's own layout: <ui>/<Name>/<Name>.tsx (shadcn's lowercase files are not counted). */
function sourceComponents(dir: string) {
  if (!exists(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^[A-Z]/.test(entry.name) && exists(path.join(dir, entry.name, `${entry.name}.tsx`)))
    .map((entry) => entry.name)
    .sort();
}

const THEME_SPEC = /^(?:yugen-ui\/(?:theme|theme-core|styles)\.css|.*(?:^|\/)yugen(?:-ui)?\.css)$/;

export function projectInfo(cwd: string): ProjectInfo {
  const pkg = readPkg(cwd);
  const deps = pkg ? allDeps(pkg) : {};
  const version = (name: string) => installedVersion(cwd, name) ?? deps[name] ?? null;

  let config: YugenConfig | null = null;
  let configError: string | undefined;
  try {
    config = loadConfig(cwd);
  } catch (error) {
    configError = error instanceof Error ? error.message : String(error);
  }

  const uiDir = config?.paths?.ui ?? (exists(path.join(cwd, "src/components/ui")) ? "src/components/ui" : null);
  const components = uiDir ? sourceComponents(path.join(cwd, uiDir)) : [];
  const packageInstalled = PACKAGE in deps;
  const mode =
    packageInstalled && components.length
      ? "both"
      : (config?.mode ?? (packageInstalled ? "package" : components.length ? "source" : null));

  const framework = config?.framework ?? (pkg ? detectFramework(pkg) : null);
  const cssFile = config?.css ?? (framework ? findCssFile(cwd, framework) : null);
  const cssText = cssFile && exists(path.join(cwd, cssFile)) ? readText(path.join(cwd, cssFile)) : "";
  const provider = findProviderUsage(cwd, uiDir ?? undefined);

  return {
    mode,
    // loadConfig also infers a config from components.json or package.json; only report the file when it exists.
    config: exists(path.join(cwd, CONFIG_FILE)) ? { file: CONFIG_FILE, ...(configError ? { error: configError } : {}) } : null,
    framework,
    packageManager: pkg ? detectPackageManager(cwd) : null,
    versions: { "yugen-ui": version(PACKAGE), react: version("react"), tailwindcss: version("tailwindcss"), typescript: version("typescript") },
    css: { file: cssFile, theme: cssImports(cssText).some((spec) => THEME_SPEC.test(spec)) },
    provider: provider ? toPosix(path.relative(cwd, provider)) : null,
    source: uiDir && (components.length || config?.mode === "source") ? { dir: uiDir, alias: config?.aliases?.ui ?? null, components } : null,
    docs: { site: DOCS_URL, llms: `${DOCS_URL}llms.txt` },
  };
}

/** Prints straight to stdout (no clack frame) so agents and scripts can read it: `yugen info --json`. */
export function info(opts: InfoOptions) {
  const result = projectInfo(opts.cwd);
  if (opts.json) {
    console.log(JSON.stringify(result, null, 2));
    return result;
  }
  const none = pc.dim("—");
  const rows: [string, string][] = [
    ["mode", result.mode ?? pc.yellow("no Yugen UI found")],
    ["yugen-ui", result.versions["yugen-ui"] ?? none],
    ["react", result.versions.react ?? none],
    ["tailwindcss", result.versions.tailwindcss ?? none],
    ["framework", result.framework ?? none],
    ["css", result.css.file ? `${result.css.file}${result.css.theme ? "" : pc.yellow(" (no Yugen theme import)")}` : none],
    ["provider", result.provider ?? pc.yellow("YugenProvider not found")],
    ["config", result.config ? `${result.config.file}${result.config.error ? pc.red(` (${result.config.error})`) : ""}` : none],
  ];
  if (result.source) rows.push(["components", `${result.source.dir}: ${result.source.components.join(", ") || none}`]);
  rows.push(["docs", result.docs.llms]);
  const width = Math.max(...rows.map(([key]) => key.length));
  for (const [key, value] of rows) console.log(`${pc.dim(key.padEnd(width))}  ${value}`);
  if (result.mode === "both") console.log(pc.yellow("\nBoth the yugen-ui package and copied components are present: use one install mode."));
  return result;
}
