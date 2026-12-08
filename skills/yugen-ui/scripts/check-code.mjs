#!/usr/bin/env node
/**
 * Static check of React code that uses Yugen UI, for agents and reviewers (#498). It catches the mistakes the skill
 * warns about: Tailwind palette and scale classes that Yugen resets, `dark:` color overrides, shadcn/ui props, names that
 * Yugen does not export, mixed install modes, dialogs without a title and icon-only buttons without a label.
 *
 *   node skills/yugen-ui/scripts/check-code.mjs <file|dir>…   exit 1 when an error is found
 *
 * No dependencies: the list of exports is references/exports.json, generated with the skill.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const EXPORTS = JSON.parse(fs.readFileSync(path.join(here, "..", "references", "exports.json"), "utf8"));
const KNOWN = new Set(Object.values(EXPORTS).flat());

const PALETTE = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose";
const COLOR_UTILS = "bg|text|border|ring|outline|fill|stroke|from|via|to|divide|placeholder|caret|accent|decoration|shadow";
const RULES = [
  {
    id: "palette-color",
    re: new RegExp(`(?<![\\w-])(?:[a-z-]+:)*(?:${COLOR_UTILS})-(?:(?:${PALETTE})-\\d{2,3}|white|black)(?:\\/\\d+)?(?![\\w-])`, "g"),
    message: (m) => `"${m}": Tailwind's palette is not defined in Yugen UI; use a token (bg-background-1, text-foreground-3, border-stroke-2…)`,
  },
  {
    id: "dark-variant",
    re: /(?<![\w-])dark:(?:bg|text|border|ring|fill|stroke)-[\w-]+/g,
    message: (m) => `"${m}": tokens switch with data-theme; drop the dark: color override`,
  },
  {
    id: "tailwind-scale",
    // Bare `rounded` / `shadow` are left out: they are also ordinary words and prop values (shape="rounded").
    re: /(?<![\w-])(?:[a-z-]+:)*(?:text-(?:xs|sm|base|lg|[2-9]?xl)|rounded-(?:sm|md|lg|[23]?xl)|shadow-(?:sm|md|lg|2?xl))(?![\w-])/g,
    message: (m) => `"${m}": Yugen resets this Tailwind scale; use the type ramp (text-body1…), rounded-medium / rounded-large, shadow-4 / shadow-8`,
  },
];

/** Opening tags of `<Name …>` with their attribute text, brace-aware so `icon={<X />}` does not end the tag. */
function openingTags(source, name) {
  const tags = [];
  const re = new RegExp(`<${name}(?=[\\s/>])`, "g");
  for (const match of source.matchAll(re)) {
    let depth = 0;
    let i = match.index + match[0].length;
    for (; i < source.length; i++) {
      const ch = source[i];
      if (ch === "{") depth++;
      else if (ch === "}") depth--;
      else if (ch === ">" && depth === 0) break;
    }
    const attrs = source.slice(match.index + match[0].length, i);
    tags.push({ index: match.index, attrs: attrs.replace(/\/\s*$/, ""), selfClosing: /\/\s*$/.test(attrs) });
  }
  return tags;
}

const lineOf = (source, index) => source.slice(0, index).split("\n").length;

/** Problems in one source file: `{ line, rule, message, level }`. */
export function checkSource(source) {
  const problems = [];
  const add = (index, rule, message, level = "error") => problems.push({ line: lineOf(source, index), rule, message, level });

  // Class names only appear in strings; checking the whole file also covers cn(), cva() and template literals.
  for (const rule of RULES) for (const match of source.matchAll(rule.re)) add(match.index, rule.id, rule.message(match[0]));

  const imports = [...source.matchAll(/import\s+(?:type\s+)?(?:(\w+)\s*,?\s*)?(?:\{([^}]*)\})?\s*from\s*["']([^"']+)["']/g)];
  const yugenSources = imports.map((m) => m[3]).filter((s) => s === "yugen-ui" || s.startsWith("yugen-ui/") || s.startsWith("@/components/ui"));
  if (yugenSources.some((s) => s.startsWith("yugen-ui")) && yugenSources.some((s) => s.startsWith("@/components/ui"))) {
    add(0, "mixed-modes", 'imports from both "yugen-ui" and "@/components/ui": pick one install mode');
  }

  // Names from other modules or defined in the file are not Yugen's.
  const foreign = new Set();
  for (const [, def, named, from] of imports) {
    const yugen = from === "yugen-ui" || from.startsWith("yugen-ui/") || from.startsWith("@/components/ui");
    for (const spec of [def, ...(named ?? "").split(",")].filter((s) => s && s.trim())) {
      // `Link as TextLink`: the imported name must exist; the local name is what the JSX uses.
      const [imported, local = imported] = spec.trim().replace(/^type\s+/, "").split(/\s+as\s+/);
      if (!yugen || KNOWN.has(imported)) foreign.add(local);
      else if (/^[A-Z]/.test(imported)) add(source.indexOf(imported), "unknown-export", `"${imported}" is not exported by Yugen UI; check references/components.md`);
    }
  }
  for (const [, n] of source.matchAll(/(?:function|const|let|var|class)\s+([A-Z]\w*)/g)) foreign.add(n);
  // Destructured names: const [Page, setPage] = …, const { Panel } = …
  for (const [, list] of source.matchAll(/(?:const|let|var)\s*[[{]([^\]}=]*)[\]}]\s*=/g)) {
    for (const n of list.split(",")) if (/^\s*[A-Z]\w*\s*$/.test(n.split(":").pop())) foreign.add(n.split(":").pop().trim());
  }

  // Tags inside strings, template literals and comments (Markdown samples, code shown to users) are not rendered.
  const code = source
    .replace(/`(?:[^`\\]|\\.)*`/g, (s) => s.replace(/[^\n]/g, " "))
    .replace(/"(?:[^"\\\n]|\\.)*"/g, (s) => " ".repeat(s.length))
    .replace(/'(?:[^'\\\n]|\\.)*'/g, (s) => " ".repeat(s.length))
    .replace(/\/\*[\s\S]*?\*\//g, (s) => s.replace(/[^\n]/g, " "))
    .replace(/\/\/.*$/gm, (s) => " ".repeat(s.length));

  // A name used outside its own tags (`heading: Heading`, `.map((Section) => …)`) is bound in the file.
  const boundInFile = (tag) => new RegExp(`(?<![<\\w$/])${tag}\\b`).test(code);

  const seen = new Set();
  // A tag starts after a space, ( { > = ? : , & or |; `useState<Date>`, `Promise<Result>` and `<K extends …>` are generics.
  for (const match of code.matchAll(/(?<![\w$.)\]])<([A-Z][A-Za-z0-9]*)(?=[\s/>])(?!\s+extends\b)/g)) {
    const tag = match[1];
    if (seen.has(tag) || foreign.has(tag) || KNOWN.has(tag) || /\d+(Regular|Filled|Color)$/.test(tag) || boundInFile(tag)) continue;
    seen.add(tag);
    // Without imports (a snippet), only names that look like shadcn/ui parts are reported.
    if (yugenSources.length || /^(DropdownMenu|AlertDialog|DialogHeader|DialogFooter|CardTitle|CardDescription|AvatarImage|AvatarFallback|AccordionTrigger|AccordionContent|FieldLabel|FieldError|Alert)/.test(tag)) {
      add(match.index, "unknown-component", `<${tag}> is not a Yugen UI component; check references/components.md`);
    }
  }

  for (const tag of [...openingTags(source, "Button"), ...openingTags(source, "Badge")]) {
    const variant = /\bvariant=/.exec(tag.attrs);
    if (variant) add(tag.index, "shadcn-prop", 'variant= is shadcn/ui; Yugen uses appearance= (and color= on Badge)');
    const size = /\bsize=["'](sm|lg|icon|default)["']/.exec(tag.attrs);
    if (size) add(tag.index, "shadcn-prop", `size="${size[1]}" is shadcn/ui; Yugen sizes are small | medium | large`);
  }

  for (const tag of openingTags(source, "Button")) {
    const iconOnly = /\bicon=/.test(tag.attrs) && tag.selfClosing;
    if (iconOnly && !/\baria-label(ledby)?=/.test(tag.attrs)) add(tag.index, "icon-button-label", "icon-only Button without aria-label");
  }

  if (/<DialogSurface\b/.test(source) && !/<DialogTitle\b/.test(source)) {
    add(source.indexOf("<DialogSurface"), "dialog-title", "DialogSurface without DialogTitle: every dialog needs a title");
  }

  return problems.sort((a, b) => a.line - b.line);
}

function filesOf(target) {
  const stat = fs.statSync(target);
  if (stat.isFile()) return [target];
  return fs
    .readdirSync(target, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(tsx|jsx)$/.test(entry.name) && !entry.parentPath.includes("node_modules"))
    .map((entry) => path.join(entry.parentPath, entry.name));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const targets = process.argv.slice(2);
  if (!targets.length) {
    console.error("Usage: node check-code.mjs <file|dir>…");
    process.exit(2);
  }
  let errors = 0;
  for (const file of targets.flatMap(filesOf)) {
    for (const problem of checkSource(fs.readFileSync(file, "utf8"))) {
      if (problem.level === "error") errors++;
      console.log(`${file}:${problem.line}  ${problem.rule}  ${problem.message}`);
    }
  }
  console.log(errors ? `✗ ${errors} problem(s)` : "✓ no problems");
  process.exit(errors ? 1 : 0);
}
