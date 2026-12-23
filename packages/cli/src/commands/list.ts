import path from "node:path";
import { loadConfig, type YugenConfig } from "../lib/config.js";
import { exists } from "../lib/fs.js";
import { isBlock, isComponent, itemName } from "../lib/registry.js";
import { blocksDir } from "../lib/transform.js";
import { pc } from "../lib/ui.js";
import { registryFor } from "./add.js";

export interface ListOptions {
  cwd: string;
  query?: string;
  json?: boolean;
  /** Blocks (#163) instead of components. */
  blocks?: boolean;
  registry?: string;
}

/** In thẳng ra stdout (không khung clack) để dễ pipe: `yugen list --json | jq`. */
export async function list(opts: ListOptions) {
  let config: YugenConfig | null = null;
  try {
    config = loadConfig(opts.cwd);
  } catch {
    // yugen.json hỏng không cản việc xem danh sách.
  }
  const index = await registryFor(opts.cwd, opts.registry, config, { notice: !opts.json }).index();
  const q = opts.query?.toLowerCase();
  const items = index.items
    .filter(opts.blocks ? isBlock : isComponent)
    .filter((i) => !q || i.name.includes(q) || (i.title ?? "").toLowerCase().includes(q));
  const paths = config?.mode === "source" ? config.paths : undefined;
  const installed = (item: (typeof items)[number]) =>
    opts.blocks
      ? !!paths && exists(path.join(opts.cwd, blocksDir(paths), `${item.name.replace(/^block-/, "")}.tsx`))
      : !!paths?.ui && !!item.title && exists(path.join(opts.cwd, paths.ui, item.title));

  if (opts.json) {
    const rows = items.map((i) => ({
      name: i.name,
      title: i.title,
      installed: installed(i),
      ...(opts.blocks ? { categories: i.categories ?? [], description: i.description } : {}),
      dependencies: i.dependencies ?? [],
      registryDependencies: (i.registryDependencies ?? []).map(itemName),
    }));
    console.log(JSON.stringify(rows, null, 2));
    return rows;
  }
  if (!items.length) {
    console.log(`No ${opts.blocks ? "blocks" : "components"} match "${opts.query}".`);
    return [];
  }
  const width = Math.max(...items.map((i) => i.name.length));
  for (const i of items) console.log(`${installed(i) ? pc.green("✓") : " "} ${i.name.padEnd(width)}  ${pc.dim(i.title ?? "")}`);
  const noun = opts.blocks ? "block" : "component";
  console.log(pc.dim(`\n${items.length} ${noun}${items.length === 1 ? "" : "s"} · yugen add <name>`));
  return items;
}
