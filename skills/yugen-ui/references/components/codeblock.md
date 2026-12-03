# CodeBlock

CodeBlock shows code with lightweight built-in syntax highlighting (no Prism / Shiki), line numbers, highlighted lines, diffs, wrapping and a copy button.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/codeblock

Supports tsx, ts, jsx, js, css, html, bash, json and md. The header shows the file name and a language label. maxHeight collapses long blocks behind a Show more / Show less button. appearance is auto (follows the theme) or dark. Always dir="ltr". Comes with CodeTabs (several files) and PackageManagerTabs (npm / pnpm / yarn / bun; remembers the choice and keeps every block in sync).

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { CodeBlock, CodeTabs, PackageManagerTabs } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { CodeBlock, CodeTabs, PackageManagerTabs } from "@/components/ui";
```

## Do

- Set filename when the code belongs to a specific file, so readers know where to paste it.
- Use highlightLines to point at the exact lines being explained.
- Use diff when explaining a change to existing code instead of printing the whole file again.

## Don't

- Don't use CodeBlock for short code inside a sentence. Use inline <code>.
- Don't set maxHeight so low that readers have to expand every block.
- Don't expect IDE-level highlighting. The tokenizer is deliberately small.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | — | Code content. |
| `language` | `"tsx" \| "ts" \| "jsx" \| "js" \| "css" \| "html" \| "bash" \| "json" \| "md" \| "text"` | `"tsx"` | Syntax highlighter. |
| `title / filename` | `ReactNode / string` | — | Shows the header with the language label, a wrap button and a copy button. |
| `showLineNumbers` | `boolean` | `false` | Line number column. |
| `highlightLines` | `string \| number[]` | — | Highlighted lines: "2,4-6". |
| `diff` | `boolean` | `false` | Lines starting with + / - are colored. |
| `wrap / defaultWrap / onWrapChange` | `boolean` | `false` | Wraps lines instead of scrolling horizontally. |
| `maxHeight` | `number \| string` | — | Collapses when taller; Show more / Show less button. |
| `appearance` | `"auto" \| "dark"` | `"auto"` | Follows the theme, or always dark (left unchanged in high contrast). |
| `size / copyable / bare` | `"small" \| "medium" / boolean / boolean` | `"medium" / true / false` | Text size; copy button; no frame, for nesting in another surface. |
| `CodeTabs.files` | `{ name, code, language?, highlightLines? }[]` | — | List of files; value / defaultValue / onValueChange select a file. |
| `PackageManagerTabs.packages` | `string \| string[]` | — | Packages to install, or the command when command="dlx". |
| `PackageManagerTabs.dev / command / managers` | `boolean / "install" \| "dlx" / PackageManager[]` | — | devDependency; npx / pnpm dlx / yarn dlx / bunx; limits the list. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### CodeBlock

```tsx
const SAVE_BAR_SOURCE = [
  'import { Button } from "@/components/ui";',
  "",
  "export function SaveBar({ onSave }: { onSave: () => void }) {",
  "  // The main action uses the primary appearance",
  "  return (",
  '    <Button appearance="primary" onClick={onSave}>',
  "      Save changes",
  "    </Button>",
  "  );",
  "}",
].join("\n");

function CodeBlockHeroDemo() {
  return (
    <CodeBlock
      className="w-full"
      filename="SaveBar.tsx"
      language="tsx"
      showLineNumbers
      highlightLines="6-8"
      code={SAVE_BAR_SOURCE}
    />
  );
}
```

### Diff

+ / - lines are colored green / red and keep their sign; Copy takes the version after the change.

```tsx
const DIFF_SOURCE = [
  " <Button",
  '-  appearance="outline"',
  '+  appearance="primary"',
  "+  icon={<Save20Regular />}",
  " >",
  "   Save",
  " </Button>",
].join("\n");

function DiffDemo() {
  return <CodeBlock className="w-full" title="Switch to a primary button" language="tsx" diff code={DIFF_SOURCE} />;
}
```

### Collapsing long blocks

maxHeight cuts the block off and adds a Show more / Show less button (aria-expanded).

```tsx
const TOKENS_SOURCE = [
  '[data-brand="sakura"] {',
  "  --brand-10: #240c16;",
  "  --brand-20: #391324;",
  "  --brand-30: #4c1930;",
  "  --brand-40: #61213f;",
  "  --brand-50: #79274d;",
  "  --brand-60: #912d5c;",
  "  --brand-70: #a72f69;",
  "  --brand-80: #c2347a;",
  "  --brand-90: #e24a92;",
  "  --brand-100: #fa65a8;",
  "  --brand-110: #fb7cb2;",
  "  --brand-120: #fd8ebc;",
  "}",
].join("\n");

function CollapseDemo() {
  return (
    <CodeBlock className="w-full" filename="tokens.css" language="css" showLineNumbers maxHeight={160} code={TOKENS_SOURCE} />
  );
}
```

### CodeTabs

Several files in one block; the language is guessed from the file extension. appearance="dark" always has a dark background.

```tsx
const PROJECT_FILES = [
  {
    name: "App.tsx",
    code: [
      'import { YugenProvider, Button } from "@/components/ui";',
      "",
      "export default function App() {",
      "  return (",
      '    <YugenProvider applyToDocument theme="dark">',
      '      <Button appearance="primary">Hello</Button>',
      "    </YugenProvider>",
      "  );",
      "}",
    ].join("\n"),
  },
  {
    name: "index.css",
    code: ['@import "tailwindcss";', '@import "./styles/tokens.css";', "", "body {", "  background: var(--colorShellBackground);", "}"].join("\n"),
  },
  {
    name: "package.json",
    code: ["{", '  "name": "sakura-app",', '  "private": true,', '  "dependencies": { "react": "^18.3.1" }', "}"].join("\n"),
  },
];

function CodeTabsDemo() {
  return <CodeTabs className="w-full" appearance="dark" files={PROJECT_FILES} />;
}
```

### PackageManagerTabs

Pick a package manager in one block: every other block on the page follows, and the choice is remembered for next time.

```tsx
<div className="flex w-full flex-col gap-2">
  <PackageManagerTabs packages={["@fluentui/react-icons", "class-variance-authority"]} />
  <PackageManagerTabs packages="tailwindcss @tailwindcss/vite" dev />
</div>
```
