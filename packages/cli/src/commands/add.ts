import path from "node:path";
import { loadConfig, type SourceConfig, type YugenConfig } from "../lib/config.js";
import { DEFAULT_REGISTRY, PACKAGE } from "../lib/constants.js";
import { CliError } from "../lib/errors.js";
import { exists, readText, sameText, writeText } from "../lib/fs.js";
import { loadIntegrity, type RegistryIntegrity } from "../lib/integrity.js";
import { addArgs, commandLine, exec } from "../lib/pm.js";
import { allDeps, detectPackageManager, readPkg, readTsconfigAlias } from "../lib/project.js";
import {
  Registry,
  type RegistryIndex,
  depName,
  findItem,
  isBlock,
  isComponent,
  npmDependencies,
  resolveRegistry,
  resolveTree,
  suggest,
} from "../lib/registry.js";
import { findGenerated } from "../lib/leanCss.js";
import { stripUseClient, targetPath, toPackageImports, transformFile } from "../lib/transform.js";
import { fileList, multiselect, p, pc, type Ctx } from "../lib/ui.js";
import { css } from "./css.js";

export interface AddOptions {
  cwd: string;
  names: string[];
  all?: boolean;
  overwrite?: boolean;
  dryRun?: boolean;
  /** false: chỉ in lệnh cài npm dependencies. */
  install?: boolean;
  registry?: string;
}

/**
 * Registry mặc định: bản cố định theo phiên bản `<docs>/r/<version>/`, kiểm tra sha256 đóng gói cùng CLI (#381).
 * `--registry` hoặc `registry` trong yugen.json: dùng nguyên như vậy, không kiểm tra (báo một dòng).
 */
export function registryFor(
  cwd: string,
  flag: string | undefined,
  config: YugenConfig | null,
  { notice = true, integrity = loadIntegrity() }: { notice?: boolean; integrity?: RegistryIntegrity | null } = {},
) {
  const custom = flag ?? config?.registry;
  if (custom) {
    if (notice) p.log.info(pc.dim(`Registry ${custom}: items are not checked against the checksums shipped with @yugen-ui/cli.`));
    return new Registry(resolveRegistry(custom, cwd));
  }
  // Bản dev chưa có dist/registry-integrity.json: registry mới nhất, không kiểm tra.
  return integrity ? new Registry(`${DEFAULT_REGISTRY}/${integrity.version}`, integrity) : new Registry(DEFAULT_REGISTRY);
}

const pascal = (s: string) => s.replace(/(^|[-_\s]+)(\w)/g, (_m, _sep, c: string) => c.toUpperCase());

/** "block-login", "block/login": a block of the docs Blocks page (#163), copied in package mode too. */
const isBlockName = (s: string) => /^blocks?[-/]/i.test(s);

function unknown(index: RegistryIndex, input: string) {
  const close = suggest(index, input);
  return new CliError(
    `Unknown ${isBlockName(input) ? "block" : "component"} "${input}".`,
    close.length ? `Did you mean ${close.join(", ")}? See \`yugen list\`${isBlockName(input) ? " --blocks" : ""}.` : "See `yugen list`.",
  );
}

export async function add(opts: AddOptions, ctx: Ctx) {
  const config = loadConfig(opts.cwd);
  if (!config) throw new CliError("yugen.json not found.", "Run `yugen init` first.");

  if (config.mode === "package") {
    const blocks = opts.names.filter(isBlockName);
    const components = opts.names.filter((n) => !isBlockName(n));
    if (components.length || !blocks.length) {
      const names = components.length ? components.map(pascal) : ["Button"];
      p.note(`import { ${names.join(", ")} } from "${PACKAGE}";`, `Components ship with the ${PACKAGE} package`);
    }
    const blockFolders = blocks.length ? await addPackageBlocks(blocks, opts, config) : [];
    // App dùng yugen-ui.css (`yugen css`): thêm CSS của các component vừa yêu cầu, cùng mọi import mới trong mã.
    if (opts.names.length && !opts.dryRun && findGenerated(opts.cwd).length) {
      try {
        await css({ cwd: opts.cwd, extra: [...components, ...blockFolders] });
      } catch (e) {
        if (!(e instanceof CliError)) throw e;
        p.log.warn(`Could not update the CSS: ${e.message}${e.hint ? `\n${pc.dim(e.hint)}` : ""}`);
      }
    }
    if (components.length || !blocks.length)
      p.log.info(`Want to own and edit the source instead? Run ${pc.cyan("yugen init --mode source")}.`);
    return;
  }

  const registry = registryFor(opts.cwd, opts.registry, config);
  const index = await registry.index();
  let names: string[];
  if (opts.all) names = ["all"];
  else if (opts.names.length) {
    names = opts.names.map((input) => {
      const item = findItem(index, input);
      if (item) return item.name;
      throw unknown(index, input);
    });
  } else {
    if (!ctx.interactive) throw new CliError("Name at least one component.", "Example: yugen add button dialog — see `yugen list`.");
    const choices = index.items.filter(isComponent).map((i) => ({ value: i.name, label: i.title ?? i.name }));
    names = await multiselect(ctx, "Which components do you want to add?", choices);
  }

  await installItems(names, { ...opts, config: config as SourceConfig, registry });
}

/**
 * Package mode: a block is still a file of the app, written with imports from yugen-ui (`meta.packageImports`) into
 * src/components/blocks (components/blocks without src). Returns the component folders it uses, for `yugen css`.
 */
async function addPackageBlocks(inputs: string[], opts: AddOptions, config: YugenConfig): Promise<string[]> {
  const registry = registryFor(opts.cwd, opts.registry, config);
  const index = await registry.index();
  const items = await Promise.all(
    inputs.map((input) => {
      const found = findItem(index, input);
      if (!found || !isBlock(found)) throw unknown(index, input);
      return registry.item(found.name);
    }),
  );
  const root = readTsconfigAlias(opts.cwd)?.dir ?? (exists(path.join(opts.cwd, "src")) ? "src" : ".");
  const dir = path.posix.join(root, "components/blocks");
  const files = new Map<string, string>();
  for (const item of items)
    for (const file of item.files) {
      const target = targetPath(file, { ui: path.posix.join(root, "components/ui"), lib: path.posix.join(root, "lib"), blocks: dir });
      if (!target) continue;
      const code = toPackageImports(file.content ?? "", item.meta?.packageImports ?? {});
      files.set(target, config.rsc ? code : stripUseClient(code));
    }
  const dependencies = npmDependencies(items.map((i) => ({ ...i, dependencies: [...(i.dependencies ?? []), ...(i.meta?.packageDependencies ?? [])] })));
  const result = await writeAndInstall(files, dependencies, opts);
  if (!opts.dryRun && result.created.length + result.updated.length)
    p.log.info("Each block file exports its component as default. The file is yours to edit.");
  return [...new Set(items.flatMap((i) => Object.keys(i.meta?.packageImports ?? {}).map((m) => m.split("/")[3]).filter(Boolean)))];
}

export interface InstallOptions {
  cwd: string;
  config: SourceConfig;
  registry: Registry;
  overwrite?: boolean;
  dryRun?: boolean;
  install?: boolean;
}

export interface InstallResult {
  created: string[];
  updated: string[];
  unchanged: string[];
  skipped: string[];
  dependencies: string[];
}

/** Tải item + phụ thuộc, chép file (đổi import theo dự án), cài npm dependencies còn thiếu. Dùng chung cho `add` và `init`. */
export async function installItems(names: string[], o: InstallOptions): Promise<InstallResult> {
  const spin = p.spinner();
  spin.start(`Resolving ${names.join(", ")}`);
  let items;
  try {
    items = await resolveTree(o.registry, names);
  } catch (e) {
    spin.error("Could not resolve the components");
    throw e;
  }
  spin.stop(`Resolved ${items.length} registry item${items.length === 1 ? "" : "s"}`);

  const files = new Map<string, string>();
  for (const item of items)
    for (const file of item.files) {
      const target = targetPath(file, o.config.paths);
      if (target) files.set(target, transformFile(file.content ?? "", target, o.config));
    }
  return writeAndInstall(files, npmDependencies(items), o);
}

/** Ghi `files` (giữ file đã sửa tay trừ khi --overwrite), cài npm dependencies còn thiếu; --dry-run chỉ báo. */
async function writeAndInstall(
  files: Map<string, string>,
  dependencies: string[],
  o: Pick<InstallOptions, "cwd" | "overwrite" | "dryRun" | "install">,
): Promise<InstallResult> {
  const result: InstallResult = { created: [], updated: [], unchanged: [], skipped: [], dependencies: [] };
  for (const [target, content] of files) {
    const abs = path.join(o.cwd, target);
    if (!exists(abs)) result.created.push(target);
    else if (sameText(readText(abs), content)) result.unchanged.push(target);
    else (o.overwrite ? result.updated : result.skipped).push(target);
  }
  const have = allDeps(readPkg(o.cwd) ?? {});
  result.dependencies = dependencies.filter((spec) => !have[depName(spec)]);
  const pm = detectPackageManager(o.cwd);
  const installCmd = commandLine(pm, addArgs(pm, result.dependencies));

  if (o.dryRun) {
    const writes = [...result.created, ...result.updated];
    p.log.info(`Would write ${writes.length} file${writes.length === 1 ? "" : "s"}${writes.length ? `\n${fileList(writes)}` : ""}`);
    if (result.skipped.length) p.log.warn(`Would skip ${result.skipped.length} changed file(s)\n${fileList(result.skipped)}`);
    if (result.dependencies.length) p.log.info(`Would run: ${installCmd}`);
    return result;
  }

  for (const target of [...result.created, ...result.updated]) writeText(path.join(o.cwd, target), files.get(target)!);
  const written = result.created.length + result.updated.length;
  if (written) p.log.success(`Wrote ${written} file${written === 1 ? "" : "s"}\n${fileList([...result.created, ...result.updated])}`);
  else p.log.info("All files are up to date.");
  if (result.skipped.length)
    p.log.warn(
      `Skipped ${result.skipped.length} file(s) that differ from the registry (edited locally?) — re-run with --overwrite to replace them\n${fileList(result.skipped)}`,
    );

  if (result.dependencies.length) {
    if (o.install === false) p.log.info(`Install the dependencies: ${pc.cyan(installCmd)}`);
    else {
      p.log.step(`Installing ${result.dependencies.map(depName).join(", ")}`);
      await exec(pm, addArgs(pm, result.dependencies), o.cwd);
    }
  }
  return result;
}
