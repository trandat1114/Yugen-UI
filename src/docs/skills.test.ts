/**
 * The agent skill (skills/yugen-ui, #494) names real things: its frontmatter follows the Agent Skills format, every
 * component in a "Correct" example is exported, every theme class exists, and every relative link resolves.
 * "Incorrect" examples are skipped on purpose: they show shadcn/ui and Tailwind names that Yugen does not have.
 */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import * as ui from "@/components/ui";
import * as dates from "@/components/ui/dates";
import * as hookForm from "@/components/ui/HookForm/HookForm";
import { CHECK_CODE, CLI_DOCS, CLI_INFO, SKILLS_ADD } from "./concepts/_snippets";
import { GITHUB_REGISTRY } from "./install";

const root = path.resolve(import.meta.dirname, "../..");
const skillDir = path.join(root, "skills", "yugen-ui");
const read = (file: string) => fs.readFileSync(path.join(skillDir, file), "utf8").replace(/\r\n/g, "\n");
const files = ["SKILL.md", ...fs.readdirSync(path.join(skillDir, "rules")).map((file) => `rules/${file}`)];

/** Fenced code blocks, flagged when the line before them starts with "Incorrect". */
function codeBlocks(markdown: string) {
  return [...markdown.matchAll(/```\w*\n([\s\S]*?)```/g)].map((match) => ({
    fenced: match[0],
    code: match[1],
    incorrect: /^Incorrect\b/.test(markdown.slice(0, match.index).trimEnd().split("\n").pop() ?? ""),
  }));
}
const correctBlocks = (markdown: string) => codeBlocks(markdown).filter((block) => !block.incorrect).map((block) => block.code);

const exported = new Set([...Object.keys(ui), ...Object.keys(dates), ...Object.keys(hookForm)]);
const css = fs.readFileSync(path.join(root, "src", "index.css"), "utf8");
const tokens = (prefix: string) => new Set([...css.matchAll(new RegExp(`^\\s*--${prefix}-([a-z0-9-]+):`, "gm"))].map((m) => m[1]));
const colors = tokens("color");
const textSizes = tokens("text");
const radii = tokens("radius");
const shadows = tokens("shadow");

describe("agent skill", () => {
  it("has Agent Skills frontmatter", () => {
    const frontmatter = /^---\n([\s\S]*?)\n---\n/.exec(read("SKILL.md"))?.[1] ?? "";
    const field = (name: string) => new RegExp(`^${name}: (.+)$`, "m").exec(frontmatter)?.[1];
    expect(field("name")).toBe("yugen-ui");
    expect(path.basename(skillDir)).toBe(field("name"));
    const description = field("description") ?? "";
    expect(description.length).toBeGreaterThan(50);
    expect(description.length).toBeLessThanOrEqual(1024);
  });

  it("keeps SKILL.md short enough to load at once", () => {
    expect(read("SKILL.md").split("\n").length).toBeLessThan(500);
  });

  it.each(files)("%s: components in correct examples are exported", (file) => {
    const missing = new Set<string>();
    for (const block of correctBlocks(read(file))) {
      // Names imported from React, react-hook-form or the app itself are not Yugen exports.
      const foreign = new Set<string>();
      for (const [, defaultName, named, source] of block.matchAll(/import\s+(?:(\w+)|\{([^}]+)\})\s+from\s+"([^"]+)"/g)) {
        if (/^(yugen-ui|@\/components\/ui)/.test(source)) continue;
        for (const name of [defaultName, ...(named ?? "").split(",")]) if (name) foreign.add(name.trim().replace(/^type\s+/, ""));
      }
      for (const [, tag] of block.matchAll(/<([A-Z][A-Za-z0-9]*)[\s/>]/g)) {
        if (foreign.has(tag)) continue;
        // Fluent icons (Delete20Regular), React fragments and app components defined in the example are not Yugen exports.
        if (/\d+(Regular|Filled)$/.test(tag) || new RegExp(`function ${tag}\\b`).test(block)) continue;
        if (!exported.has(tag)) missing.add(tag);
      }
    }
    expect([...missing]).toEqual([]);
  });

  it.each(files)("%s: theme classes exist", (file) => {
    const text = read(file);
    const checked = codeBlocks(text)
      .filter((block) => block.incorrect)
      .reduce((acc, block) => acc.replace(block.fenced, ""), text);
    const unknown = new Set<string>();
    for (const [, utility, value] of checked.matchAll(/(?<![\w-])(bg|text|border|rounded|shadow)-((?:background|foreground|stroke|brand|danger|success|warning|link|cranberry|marigold|teal|lavender|forest|steel|caption|body|subtitle|title|large-title|display|none|small|medium|large|xlarge|2xlarge|3xlarge|4xlarge|circular|\d)[a-z0-9-]*)/g)) {
      // `bg-background-*` in prose names a family, not a class.
      if (value.endsWith("-")) continue;
      const ok =
        (utility === "bg" && colors.has(value)) ||
        (utility === "text" && (colors.has(value) || textSizes.has(value))) ||
        (utility === "border" && colors.has(value)) ||
        (utility === "rounded" && radii.has(value)) ||
        (utility === "shadow" && shadows.has(value));
      if (!ok) unknown.add(`${utility}-${value}`);
    }
    expect([...unknown]).toEqual([]);
  });

  it("has evals with unique ids and checkable expectations", () => {
    const { skill_name, evals } = JSON.parse(read("evals/evals.json")) as {
      skill_name: string;
      evals: { id: number; prompt: string; expected_output: string; expectations: string[] }[];
    };
    expect(skill_name).toBe("yugen-ui");
    expect(evals.length).toBeGreaterThanOrEqual(10);
    expect(new Set(evals.map((e) => e.id)).size).toBe(evals.length);
    for (const e of evals) {
      expect(e.prompt.length).toBeGreaterThan(30);
      expect(e.expectations.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("the commands on /concepts/ai point to this skill and to real CLI commands", () => {
    expect(SKILLS_ADD).toBe(`skills add ${GITHUB_REGISTRY}`);
    // The checker path is the one `npx skills add` uses for Claude Code; the file itself is the one in this repo.
    const checker = CHECK_CODE.split(" ")[1].replace(/^\.claude\//, "");
    expect(fs.existsSync(path.join(root, checker))).toBe(true);
    const cli = fs.readFileSync(path.join(root, "packages", "cli", "src", "api.ts"), "utf8");
    for (const command of [CLI_INFO, CLI_DOCS].map((c) => c.split(" ")[1])) expect(cli).toMatch(new RegExp(`^  ${command}: \\{`, "m"));
  });

  it("links resolve", () => {
    const broken: string[] = [];
    for (const file of files) {
      for (const [, target] of read(file).matchAll(/\]\(((?!https?:)[^)#]+)\)/g)) {
        if (!fs.existsSync(path.join(skillDir, path.dirname(file), target))) broken.push(`${file} → ${target}`);
      }
    }
    expect(broken).toEqual([]);
  });
});
