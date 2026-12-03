/**
 * Generates the component reference of the Yugen UI agent skill (#495) from the docs registry, in English:
 *   skills/yugen-ui/references/components.md          index by category, one line per component
 *   skills/yugen-ui/references/components/<slug>.md   import lines, description, when to use, props, examples
 *   skills/yugen-ui/references/exports.json           runtime exports of each public entry (for scripts/check-code.mjs)
 *
 *   npm run skills             write the files
 *   npm run skills -- --check  fail when the committed files differ (CI)
 */
import fs from "node:fs";
import path from "node:path";
import typeNames from "virtual:yugen-type-exports";
import pkg from "../package.json";
import { CATEGORIES_EN } from "../src/docs/i18n/en/concepts";
import { COMPONENTS_EN } from "../src/docs/i18n/en/components";
import { loadAllComponentDocs, loadComponentDocEn, translateComponentDoc } from "../src/docs/registry";
import { toYugen } from "../src/docs/stackblitz";
import { CATEGORIES, type ComponentDoc, type Example } from "../src/docs/types";

const check = process.argv.includes("--check");
const root = path.resolve(import.meta.dirname, "..");
const outDir = "skills/yugen-ui/references";
const docsUrl = pkg.homepage.replace(/\/?$/, "/");

const docs: ComponentDoc[] = [];
for (const doc of await loadAllComponentDocs("en")) {
  const en = await loadComponentDocEn(doc.slug);
  if (!en) throw new Error(`${doc.slug}: no English text in src/docs/registry/en; the skill is English only.`);
  docs.push(translateComponentDoc(doc, en));
}

const lead = (doc: ComponentDoc) => {
  const text = COMPONENTS_EN[doc.slug]?.lead;
  if (!text) throw new Error(`${doc.slug}: no English lead in src/docs/i18n/en/components.ts`);
  return text;
};
const name = (doc: ComponentDoc) => COMPONENTS_EN[doc.slug]?.name ?? doc.name;
const isLabs = (doc: ComponentDoc) => doc.category === "Yugen Labs";

/** Table cells: one line, `\` and `|` escaped. */
const cell = (value: string | undefined) =>
  (value ?? "").replace(/\s*\n\s*/g, " ").replace(/\\/g, "\\\\").replace(/\|/g, "\\|").trim() || "—";
const fence = (code: string) => {
  const ticks = "`".repeat(Math.max(3, ...[...code.matchAll(/`+/g)].map((m) => m[0].length + 1)));
  return `${ticks}tsx\n${code.trim()}\n${ticks}`;
};

function example(example: Example, heading: string) {
  const parts = [`### ${heading}`];
  if (example.description) parts.push(example.description.trim());
  if (example.setup) parts.push("Shared setup used by the example:", fence(example.setup));
  parts.push(fence(example.code));
  return parts.join("\n\n");
}

function componentPage(doc: ComponentDoc) {
  const lines = [
    `# ${name(doc)}`,
    "",
    lead(doc),
    "",
    `- Category: ${CATEGORIES_EN[doc.category]}`,
    `- Status: ${isLabs(doc) ? "Yugen Labs (experimental: the API can change in a minor release)" : "stable"}`,
    `- Docs: ${docsUrl}components/${doc.slug}`,
    "",
    doc.description.trim(),
    "",
    "## Import",
    "",
    "Package mode (`npm i yugen-ui`):",
    "",
    fence(toYugen(doc.importCode)),
    "",
    "Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):",
    "",
    fence(doc.importCode),
  ];
  if (doc.dos.length) lines.push("", "## Do", "", ...doc.dos.map((item) => `- ${item.trim()}`));
  if (doc.donts.length) lines.push("", "## Don't", "", ...doc.donts.map((item) => `- ${item.trim()}`));
  if (doc.props.length) {
    lines.push("", "## Props", "", "| Prop | Type | Default | Description |", "| --- | --- | --- | --- |");
    for (const prop of doc.props) lines.push(`| \`${cell(prop.name)}\` | \`${cell(prop.type)}\` | ${prop.defaultValue ? `\`${cell(prop.defaultValue)}\`` : "—"} | ${cell(prop.description)} |`);
  }
  lines.push("", "## Examples", "", "Examples use source-mode imports; in package mode import the same names from `yugen-ui`.", "");
  // The hero has no English title or description (the page shows it without them): heading = component name, code only.
  const hero = { ...doc.hero, description: undefined };
  lines.push([example(hero, name(doc)), ...doc.examples.map((item) => example(item, item.title))].join("\n\n"));
  return `${lines.join("\n")}\n`;
}

function indexPage() {
  const lines = [
    "# Yugen UI components",
    "",
    `Generated from the docs registry by \`npm run skills\`. ${docs.length} components; open \`components/<slug>.md\` for props and examples.`,
    "",
    "Labs components are experimental: their API can change in a minor release.",
  ];
  for (const category of CATEGORIES) {
    const items = docs.filter((doc) => doc.category === category);
    if (!items.length) continue;
    lines.push("", `## ${CATEGORIES_EN[category]}`, "");
    for (const doc of items) lines.push(`- [${name(doc)}](components/${doc.slug}.md): ${lead(doc)}`);
  }
  return `${lines.join("\n")}\n`;
}

/**
 * Exports of each public entry, for the code checker (skills/yugen-ui/scripts/check-code.mjs, #498): runtime names per
 * entry, and under "types" the type / interface names of every component module (they have no runtime value).
 */
async function exportsJson() {
  const entries: Record<string, Record<string, unknown>> = {
    "yugen-ui": await import("../src/lib"),
    "yugen-ui/form": await import("../src/components/ui/HookForm/HookForm"),
    "yugen-ui/dates": await import("../src/components/ui/dates"),
    "yugen-ui/hooks": await import("../src/components/ui/hooks/Hooks"),
  };
  const names: Record<string, string[]> = Object.fromEntries(
    Object.entries(entries).map(([entry, module]) => [entry, Object.keys(module).sort()]),
  );
  names.types = [...new Set(typeNames)].sort();
  return `${JSON.stringify(names, null, 2)}\n`;
}

const outputs = new Map<string, string>([
  [`${outDir}/components.md`, indexPage()],
  [`${outDir}/exports.json`, await exportsJson()],
]);
for (const doc of docs) outputs.set(`${outDir}/components/${doc.slug}.md`, componentPage(doc));

const generatedDir = path.join(root, outDir, "components");
const committed = fs.existsSync(generatedDir)
  ? fs.readdirSync(generatedDir).map((file) => `${outDir}/components/${file}`)
  : [];

if (check) {
  const stale = committed.filter((file) => !outputs.has(file));
  const changed = [...outputs].filter(([file, content]) => {
    const abs = path.join(root, file);
    return !fs.existsSync(abs) || fs.readFileSync(abs, "utf8").replace(/\r\n/g, "\n") !== content;
  });
  for (const file of stale) console.error(`✗ ${file} is no longer generated`);
  for (const [file] of changed) console.error(`✗ ${file} is missing or out of date`);
  if (stale.length || changed.length) {
    console.error(`Run \`npm run skills\` and commit ${outDir}/.`);
    process.exit(1);
  }
  console.log(`skills: OK, ${docs.length} components`);
} else {
  fs.rmSync(generatedDir, { recursive: true, force: true });
  for (const [file, content] of outputs) {
    const abs = path.join(root, file);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content);
  }
  console.log(`skills: ${docs.length} components → ${outDir}/`);
}
