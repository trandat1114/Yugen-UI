import fs from "node:fs";
import path from "node:path";
import { parseArgs, type ParseArgsConfig } from "node:util";
import { add } from "./commands/add.js";
import { create } from "./commands/create.js";
import { css } from "./commands/css.js";
import { watchCss } from "./commands/css-watch.js";
import { diff } from "./commands/diff.js";
import { doctor } from "./commands/doctor.js";
import { docs } from "./commands/docs.js";
import { info } from "./commands/info.js";
import { init } from "./commands/init.js";
import { list } from "./commands/list.js";
import { migrate } from "./commands/migrate.js";
import { remove } from "./commands/remove.js";
import { theme } from "./commands/theme.js";
import { update } from "./commands/update.js";
import { DOCS_URL } from "./lib/constants.js";
import { CancelledError, CliError } from "./lib/errors.js";
import { makeCtx, p, pc } from "./lib/ui.js";

export { CliError } from "./lib/errors.js";
export type { YugenConfig } from "./lib/config.js";

const { version } = JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8")) as { version: string };

type Options = NonNullable<ParseArgsConfig["options"]>;

const COMMON = {
  help: { type: "boolean", short: "h" },
  yes: { type: "boolean", short: "y" },
  cwd: { type: "string" },
} satisfies Options;

interface Command {
  usage: string;
  summary: string;
  options: Options;
  /** Dòng mô tả từng option trong --help. */
  help: string[];
}

const COMMANDS: Record<string, Command> = {
  create: {
    usage: "yugen create [dir] [options]",
    summary: "Create a new app from a template",
    options: {
      ...COMMON,
      template: { type: "string", short: "t" },
      lang: { type: "string" },
      pm: { type: "string" },
      force: { type: "boolean" },
      ref: { type: "string" },
      "no-install": { type: "boolean" },
      "no-git": { type: "boolean" },
    },
    help: [
      "-t, --template <name>   starter | saas | blog | dashboard | ai-chat | glass | landing | admin | next-starter | docs | store",
      "    --ref <branch|tag>  Templates from this branch or tag of the repo instead of the bundled copy",
      "    --lang <code>       en | vi: language of the app's text (templates that have both; default en)",
      "    --pm <name>         npm | pnpm | yarn | bun (default: the one running the CLI)",
      "    --force             Write into a non-empty directory",
      "    --no-install        Skip installing dependencies",
      "    --no-git            Skip git init",
    ],
  },
  init: {
    usage: "yugen init [options]",
    summary: "Set up Yugen UI in the current project",
    options: {
      ...COMMON,
      mode: { type: "string" },
      css: { type: "string" },
      registry: { type: "string" },
      overwrite: { type: "boolean" },
      "no-install": { type: "boolean" },
      "no-provider": { type: "boolean" },
    },
    help: [
      "    --mode <mode>       package (npm install yugen-ui) | source (copy the source into your project)",
      '    --css <file>        Main CSS file (the one with @import "tailwindcss")',
      "    --registry <url>    Registry URL or local directory (source mode)",
      "    --overwrite         Replace theme / component files that differ from the registry",
      "    --no-install        Print the install command instead of running it",
      "    --no-provider       Do not wrap the app in YugenProvider (print how to instead)",
    ],
  },
  add: {
    usage: "yugen add <components...> [options]",
    summary: "Copy component source, or a block (block-login), into your project",
    options: {
      ...COMMON,
      all: { type: "boolean" },
      overwrite: { type: "boolean" },
      "dry-run": { type: "boolean" },
      registry: { type: "string" },
      "no-install": { type: "boolean" },
    },
    help: [
      "    --all               Add every component",
      "    --overwrite         Replace files that differ from the registry",
      "    --dry-run           Show what would change without writing",
      "    --registry <url>    Registry URL or local directory",
      "    --no-install        Print the install command instead of running it",
    ],
  },
  diff: {
    usage: "yugen diff [components...] [options]",
    summary: "Compare copied source with the registry",
    options: { ...COMMON, registry: { type: "string" } },
    help: ["    (no components)     Every Yugen component found in the project", "    --registry <url>    Registry URL or local directory"],
  },
  update: {
    usage: "yugen update [components...] [options]",
    summary: "Apply registry changes to copied source",
    options: { ...COMMON, "dry-run": { type: "boolean" }, registry: { type: "string" }, "no-install": { type: "boolean" } },
    help: [
      "    (no components)     Every Yugen component found in the project",
      "    --dry-run           Show the diff without writing",
      "    --registry <url>    Registry URL or local directory",
      "    --no-install        Print the install command for new dependencies instead of running it",
    ],
  },
  remove: {
    usage: "yugen remove <components...> [options]",
    summary: "Delete copied component files that nothing else imports",
    options: { ...COMMON, "dry-run": { type: "boolean" }, registry: { type: "string" } },
    help: ["    --dry-run           List what would be deleted", "    --registry <url>    Registry URL or local directory"],
  },
  migrate: {
    usage: "yugen migrate [paths...] [options]",
    summary: "Rewrite app code that uses APIs deprecated in 0.x and removed in 1.0",
    options: { ...COMMON, "dry-run": { type: "boolean" } },
    help: [
      "    (no paths)          The app code: src, app and pages (copied components are left to `yugen update`)",
      "    --dry-run           Print the diff and the places to finish by hand, write nothing",
    ],
  },
  css: {
    usage: "yugen css [options]",
    summary: "Write yugen-ui.css: the CSS of the yugen-ui components your code imports",
    options: {
      ...COMMON,
      src: { type: "string", multiple: true },
      out: { type: "string" },
      check: { type: "boolean" },
      precompile: { type: "boolean" },
      watch: { type: "boolean" },
    },
    help: [
      "    --src <dir>         Folder to read imports from, can be repeated (default: the whole project)",
      "    --out <file>        File to write (default: yugen-ui.css next to your main CSS file)",
      "    --check             Write nothing, exit with 1 when the file is out of date (CI, prebuild)",
      "    --watch             Keep running and update the file when app imports change",
      "    --precompile        Plain compiled CSS for apps without Tailwind, using the project's own",
      "                        tailwindcss, @tailwindcss/node and @tailwindcss/oxide (dev dependencies)",
    ],
  },
  theme: {
    usage: "yugen theme --brand <hex> [options]",
    summary: "Generate a brand colour ramp into yugen-brand.css",
    options: {
      ...COMMON,
      brand: { type: "string" },
      name: { type: "string" },
      vibrancy: { type: "string" },
      torsion: { type: "string" },
      css: { type: "string" },
      "dry-run": { type: "boolean" },
    },
    help: [
      "    --brand <hex>       Key colour (brand80), e.g. #0f6cbd",
      "    --name <brand>      Brand name for data-brand / <YugenProvider brand> (default custom)",
      "    --vibrancy <50-150> Chroma, percent (default 100)",
      "    --torsion <-30-30>  Hue twist across the ramp, degrees (default 0)",
      "    --css <file>        Main CSS file (default: from yugen.json or detected)",
      "    --dry-run           Print the CSS without writing",
    ],
  },
  list: {
    usage: "yugen list [query] [options]",
    summary: "List the components in the registry",
    options: { ...COMMON, json: { type: "boolean" }, blocks: { type: "boolean" }, registry: { type: "string" } },
    help: [
      "    --blocks            List the blocks of the Blocks page instead",
      "    --json              Print JSON",
      "    --registry <url>    Registry URL or local directory",
    ],
  },
  doctor: {
    usage: "yugen doctor [options]",
    summary: "Check the project setup",
    options: { ...COMMON },
    help: [],
  },
  info: {
    usage: "yugen info [options]",
    summary: "Print the install mode, versions, CSS entry and provider of this project (read-only)",
    options: { ...COMMON, json: { type: "boolean" } },
    help: ["    --json              Print JSON (for agents and scripts)"],
  },
  docs: {
    usage: "yugen docs <component> [options]",
    summary: "Print the Markdown reference of a component from the docs site",
    options: { ...COMMON, json: { type: "boolean" } },
    help: ["    --json              Print JSON: name, slug, url, lead and markdown"],
  },
};

const COMMON_HELP = [
  "    --cwd <dir>         Run in another directory",
  "-y, --yes               Accept the defaults, never prompt",
  "-h, --help              Show this help",
];

function mainHelp() {
  const width = Math.max(...Object.keys(COMMANDS).map((c) => c.length));
  return [
    `${pc.bold("yugen")} ${pc.dim(`v${version}`)} — the Yugen UI CLI`,
    "",
    "Usage: yugen <command> [options]",
    "       npx @yugen-ui/cli@latest <command> [options]   (without installing)",
    "",
    "Commands:",
    ...Object.entries(COMMANDS).map(([name, c]) => `  ${name.padEnd(width)}   ${c.summary}`),
    "",
    "Run `yugen <command> --help` for its options.",
    `Docs: ${DOCS_URL}`,
  ].join("\n");
}

const commandHelp = (c: Command) =>
  [`Usage: ${c.usage}`, "", c.summary, "", "Options:", ...[...c.help, ...COMMON_HELP].map((l) => `  ${l}`)].join("\n");

const banner = () => p.intro(`${pc.bgMagenta(pc.black(" yugen "))} ${pc.dim(`v${version}`)}`);

/** Chạy CLI với argv (không gồm node và tên script); trả về exit code. */
export async function run(argv: string[]): Promise<number> {
  const [name, ...rest] = argv;
  if (!name || name === "-h" || name === "--help" || name === "help") {
    console.log(mainHelp());
    return 0;
  }
  if (name === "-v" || name === "--version") {
    console.log(version);
    return 0;
  }
  const command = COMMANDS[name];
  if (!command) {
    console.error(`Unknown command "${name}".\n\n${mainHelp()}`);
    return 1;
  }

  let values: Record<string, string | string[] | boolean | undefined>;
  let positionals: string[];
  try {
    ({ values, positionals } = parseArgs({ args: rest, options: command.options, allowPositionals: true, strict: true }) as {
      values: Record<string, string | string[] | boolean | undefined>;
      positionals: string[];
    });
  } catch (e) {
    console.error(`${(e as Error).message}\n\n${commandHelp(command)}`);
    return 1;
  }
  if (values.help) {
    console.log(commandHelp(command));
    return 0;
  }

  const str = (k: string) => values[k] as string | undefined;
  const bool = (k: string) => values[k] === true;
  const cwd = path.resolve(str("cwd") ?? process.cwd());
  const ctx = makeCtx(bool("yes"));

  try {
    switch (name) {
      case "create":
        banner();
        await create(
          {
            cwd,
            dir: positionals[0],
            template: str("template"),
            lang: str("lang"),
            pm: str("pm"),
            force: bool("force"),
            ref: str("ref"),
            install: !bool("no-install"),
            git: !bool("no-git"),
          },
          ctx,
        );
        return 0;
      case "init":
        banner();
        await init(
          {
            cwd,
            mode: str("mode"),
            css: str("css"),
            registry: str("registry"),
            overwrite: bool("overwrite"),
            install: !bool("no-install"),
            provider: !bool("no-provider"),
          },
          ctx,
        );
        p.outro(`Yugen UI is ready. Next: ${pc.cyan("yugen add button")}`);
        return 0;
      case "add":
        banner();
        await add(
          {
            cwd,
            names: positionals,
            all: bool("all"),
            overwrite: bool("overwrite"),
            dryRun: bool("dry-run"),
            registry: str("registry"),
            install: !bool("no-install"),
          },
          ctx,
        );
        p.outro("Done");
        return 0;
      case "diff":
        banner();
        await diff({ cwd, names: positionals, registry: str("registry") });
        p.outro("Done");
        return 0;
      case "update":
        banner();
        await update({ cwd, names: positionals, dryRun: bool("dry-run"), registry: str("registry"), install: !bool("no-install") }, ctx);
        p.outro("Done");
        return 0;
      case "remove":
        banner();
        await remove({ cwd, names: positionals, dryRun: bool("dry-run"), registry: str("registry") }, ctx);
        p.outro("Done");
        return 0;
      case "migrate":
        banner();
        await migrate({ cwd, paths: positionals, dryRun: bool("dry-run") }, ctx);
        p.outro("Done");
        return 0;
      case "css": {
        banner();
        const options = {
          cwd,
          src: values.src as string[] | undefined,
          out: str("out"),
          check: bool("check"),
          precompile: bool("precompile") || undefined,
        };
        if (bool("watch")) {
          const controller = new AbortController();
          const stop = () => controller.abort();
          process.once("SIGINT", stop);
          process.once("SIGTERM", stop);
          try {
            await watchCss({ ...options, signal: controller.signal });
          } finally {
            process.removeListener("SIGINT", stop);
            process.removeListener("SIGTERM", stop);
          }
          return 0;
        }
        const result = await css(options);
        p.outro(result.ok ? "Done" : pc.red("Out of date"));
        return result.ok ? 0 : 1;
      }
      case "theme": {
        banner();
        const brand = str("brand");
        if (!brand) throw new CliError("Pass the key colour with --brand.", "Example: yugen theme --brand #0f6cbd --name acme");
        const num = (k: string) => (str(k) === undefined ? undefined : Number(str(k)));
        theme({ cwd, brand, name: str("name"), vibrancy: num("vibrancy"), torsion: num("torsion"), css: str("css"), dryRun: bool("dry-run") });
        p.outro("Done");
        return 0;
      }
      case "list":
        await list({ cwd, query: positionals[0], json: bool("json"), blocks: bool("blocks"), registry: str("registry") });
        return 0;
      case "doctor":
        banner();
        return await doctor({ cwd });
      case "info":
        info({ cwd, json: bool("json") });
        return 0;
      case "docs":
        if (!positionals[0]) throw new CliError("Name a component: yugen docs <component>", "For example: yugen docs data-grid");
        await docs({ name: positionals[0], json: bool("json") });
        return 0;
    }
    return 1;
  } catch (e) {
    if (e instanceof CancelledError) return 130;
    if (e instanceof CliError) {
      p.log.error(e.hint ? `${e.message}\n${pc.dim(e.hint)}` : e.message);
      return 1;
    }
    throw e;
  }
}
