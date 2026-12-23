import path from "node:path";
import { CliError } from "./errors.js";
import type { RegistryFile } from "./registry.js";

/** Thư mục đặt mã nguồn, tương đối với dự án ("src/components/ui", "src/lib"). */
export interface Placement {
  ui: string;
  lib: string;
  /** Blocks (#163); default: "blocks" next to ui ("src/components/blocks"). */
  blocks?: string;
}

export const blocksDir = (paths: Placement) => paths.blocks ?? path.posix.join(path.posix.dirname(paths.ui), "blocks");

export interface TransformOptions {
  paths: Placement;
  /** Alias import ("@/components/ui", "@/lib"); không có → import tương đối. */
  aliases?: Placement;
  /** Giữ "use client" (Next.js App Router). */
  rsc: boolean;
}

/**
 * registry/yugen/ui/Button/Button.tsx → src/components/ui/Button/Button.tsx, registry/yugen/blocks/login.tsx →
 * src/components/blocks/login.tsx; file khác (theme) → null.
 */
export function targetPath(file: RegistryFile, paths: Placement): string | null {
  const m = file.path.match(/^registry\/yugen\/(ui|lib|blocks)\/(.+)$/);
  if (!m) return null;
  // Registry đọc qua mạng: một đường dẫn có "..", gốc tuyệt đối hay "\\" có thể ghi ra ngoài thư mục đích (#381).
  const rest = m[2];
  if (rest.includes("\\") || rest.startsWith("/") || /^[a-z]:/i.test(rest) || rest.split("/").some((part) => part === ".." || part === "."))
    throw new CliError(`Registry file "${file.path}" points outside the ${m[1]} directory.`, "The registry may be corrupted; nothing was written.");
  return path.posix.join(m[1] === "blocks" ? blocksDir(paths) : paths[m[1] as "ui" | "lib"], rest);
}

export const stripUseClient = (code: string) => code.replace(/^(["'])use client\1;?[ \t]*\r?\n(?:[ \t]*\r?\n)?/, "");

/** `@/lib/…`, `@/components/ui/…` (đường dẫn trong repo Yugen UI) → alias của dự án hoặc đường dẫn tương đối từ `target`. */
export function rewriteImports(code: string, target: string, { paths, aliases }: Pick<TransformOptions, "paths" | "aliases">) {
  return code.replace(/(["'])@\/(lib|components\/ui)\/([^"']+)\1/g, (_m, q: string, kind: string, rest: string) => {
    const key: keyof Placement = kind === "lib" ? "lib" : "ui";
    if (aliases) return `${q}${aliases[key]}/${rest}${q}`;
    const rel = path.posix.relative(path.posix.dirname(target), path.posix.join(paths[key], rest));
    return `${q}${rel.startsWith(".") ? rel : `./${rel}`}${q}`;
  });
}

export function transformFile(content: string, target: string, opts: TransformOptions) {
  return rewriteImports(opts.rsc ? content : stripUseClient(content), target, opts);
}

const IMPORT_LIST = /^import\s*\{([^}]*)\}\s*from\s*(["'])([^"']+)\2;?[ \t]*\r?\n/gm;

/**
 * A block for an app on the yugen-ui package: each import of a component file becomes an import of its package entry
 * (`packageImports` of the block item), one import per entry, where the first of them was.
 */
export function toPackageImports(code: string, packageImports: Record<string, string>) {
  const byEntry = new Map<string, string[]>();
  const first = new Map<string, number>();
  let out = "";
  let last = 0;
  for (const m of code.matchAll(IMPORT_LIST)) {
    const entry = Object.hasOwn(packageImports, m[3]) ? packageImports[m[3]] : undefined;
    if (!entry) continue;
    out += code.slice(last, m.index);
    last = m.index + m[0].length;
    if (!first.has(entry)) first.set(entry, out.length);
    const specs = m[1].split(",").map((s) => s.trim()).filter(Boolean);
    byEntry.set(entry, [...(byEntry.get(entry) ?? []), ...specs]);
  }
  out += code.slice(last);
  // From the end, so earlier offsets stay valid; at the same offset, the later entry first so the earlier one ends up above it.
  for (const [entry, at] of [...first].reverse().sort((a, b) => b[1] - a[1]))
    out = `${out.slice(0, at)}import { ${[...new Set(byEntry.get(entry))].join(", ")} } from "${entry}";\n${out.slice(at)}`;
  return out;
}
