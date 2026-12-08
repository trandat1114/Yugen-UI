import fs from "node:fs";
import path from "node:path";
import { loadConfig, type YugenConfig } from "../lib/config.js";
import { PACKAGE } from "../lib/constants.js";
import { unifiedDiff } from "../lib/diff.js";
import { CliError } from "../lib/errors.js";
import { exists, readText, toPosix, walk } from "../lib/fs.js";
import { migrateSource, type MigrateContext } from "../lib/migrate.js";
import { appCodeFiles } from "../lib/project.js";
import { confirm, fileList, p, pc, type Ctx } from "../lib/ui.js";
import { colorDiffLine } from "./diff.js";

export interface MigrateOptions {
  cwd: string;
  /** Files or folders; empty: the app code (src, app, pages). */
  paths: string[];
  dryRun?: boolean;
}

export interface MigrateFile {
  file: string;
  before: string;
  after: string;
  changes: Record<string, number>;
  todos: { line: number; message: string }[];
}

const CODE = /\.[cm]?[jt]sx?$/;

/** Which module specifiers are Yugen: the package, and in source mode the alias of the copied components. */
export function migrateContext(config: YugenConfig | null): MigrateContext {
  const alias = config?.aliases?.ui ?? "@/components/ui";
  return {
    isYugen: (m) => m === PACKAGE || m.startsWith(`${PACKAGE}/`) || m === alias || m.startsWith(`${alias}/`),
    isRoot: (m) => m === PACKAGE || m === alias,
  };
}

function filesOf(cwd: string, paths: string[], skip: string | null) {
  const list = paths.length
    ? paths.flatMap((target) => {
        const abs = path.resolve(cwd, target);
        if (!exists(abs)) throw new CliError(`Not found: ${target}`);
        return fs.statSync(abs).isDirectory() ? walk(abs, CODE, 12) : [abs];
      })
    : appCodeFiles(cwd);
  const skipAbs = skip ? path.resolve(cwd, skip) : null;
  return list.filter((file) => {
    if (!CODE.test(file) || file.endsWith(".d.ts") || file.includes(`${path.sep}node_modules${path.sep}`)) return false;
    // Copied components are updated from the registry (`yugen update`), not rewritten here.
    return !skipAbs || path.relative(skipAbs, file).startsWith("..");
  });
}

/** Plan for every file: what would change, without writing. */
export function planMigration(opts: Pick<MigrateOptions, "cwd" | "paths">): MigrateFile[] {
  let config: YugenConfig | null = null;
  try {
    config = loadConfig(opts.cwd);
  } catch {
    // A broken yugen.json does not block a migration; the default alias is used.
  }
  const ctx = migrateContext(config);
  return filesOf(opts.cwd, opts.paths, config?.mode === "source" ? (config.paths?.ui ?? null) : null).flatMap((abs) => {
    const before = readText(abs);
    const result = migrateSource(before, abs, ctx);
    if (result.code === before && !result.todos.length) return [];
    return [{ file: toPosix(path.relative(opts.cwd, abs)), before, after: result.code, changes: result.changes, todos: result.todos }];
  });
}

/**
 * `yugen migrate [paths…]` (#164): rewrites app code that uses APIs 0.x deprecated and 1.0 removes. Shows the diff,
 * asks, then writes. `--dry-run` only prints the diff. What it cannot rewrite gets a `// TODO(yugen 1.0)` comment.
 */
export async function migrate(opts: MigrateOptions, ctx: Ctx): Promise<MigrateFile[]> {
  const plan = planMigration(opts);
  if (!plan.length) {
    p.log.success("Nothing to migrate: no deprecated Yugen UI API found.");
    return [];
  }
  for (const f of plan) {
    const d = unifiedDiff(f.before, f.after, { from: f.file, to: f.file });
    if (d.lines.length) console.log(d.lines.map(colorDiffLine).join("\n"));
  }
  const totals: Record<string, number> = {};
  for (const f of plan) for (const [id, n] of Object.entries(f.changes)) totals[id] = (totals[id] ?? 0) + n;
  const todos = plan.flatMap((f) => f.todos.map((t) => `${f.file}:${t.line}  ${t.message}`));
  p.log.info(
    `${plan.length} file(s): ${Object.entries(totals)
      .map(([id, n]) => `${id} ×${n}`)
      .join(", ") || "comments only"}`,
  );
  if (todos.length) p.log.warn(`${todos.length} place(s) to finish by hand (marked TODO(yugen 1.0)):\n${todos.map((t) => `  ${t}`).join("\n")}`);
  if (opts.dryRun) {
    p.log.info(pc.dim("Dry run: nothing written."));
    return plan;
  }
  if (!(await confirm(ctx, `Write ${plan.length} file(s)?`, true))) {
    p.log.info("Nothing written.");
    return [];
  }
  for (const f of plan) fs.writeFileSync(path.join(opts.cwd, f.file), f.after);
  p.log.success(`Updated\n${fileList(plan.map((f) => f.file))}`);
  return plan;
}
