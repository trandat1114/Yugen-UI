---
name: yugen-ui
description: Builds, fixes and reviews React UI made with Yugen UI, a Fluent 2 component library on Tailwind CSS v4 (npm package `yugen-ui`, CLI `@yugen-ui/cli`, shadcn registry `@yugen`). Use when a project depends on `yugen-ui` or `@yugen-ui/cli`, has a `yugen.json`, imports from `yugen-ui` or from a `@/components/ui` barrel made by the Yugen CLI, or when the user asks for Yugen UI components, themes or templates. Covers choosing a component, props and composition, theme tokens, forms, toasts, dark and high-contrast themes, localization and RTL.
license: MIT
---

# Yugen UI

A React 19 component library with the Fluent 2 design language, styled with Tailwind CSS v4 and theme tokens. It looks
like shadcn/ui and like Fluent UI React, but its API is its own: never carry props or part names over from either.

## 1. Find out how the project uses Yugen UI

Check before writing any import:

1. `yugen.json` at the project root has `"mode": "package"` or `"mode": "source"`.
2. Without it: `yugen-ui` in `package.json` dependencies means package mode; a `components/ui/` folder with
   `Button/Button.tsx` and an `index.ts` barrel means source mode.
3. `npx @yugen-ui/cli@latest info --json` (CLI 0.10 or later) prints all of it as JSON: mode, versions, CSS entry,
   provider file and copied components. `doctor` checks the setup and says what to fix.

| | Package mode | Source mode |
| --- | --- | --- |
| Components | `import { Button } from "yugen-ui"` | `import { Button } from "@/components/ui"` |
| Forms with react-hook-form | `yugen-ui/form` | `@/components/ui/HookForm/HookForm` |
| Date pickers | `yugen-ui/dates` | `@/components/ui/dates` |
| `cn()` | `yugen-ui` | `@/lib/cn` |
| Add a component | already in the package | `npx @yugen-ui/cli@latest add <name>` |

Use one mode per project; never mix the two import styles. Setup, CSS, the provider and Next.js: [rules/setup.md](rules/setup.md).

## 2. Find the component before writing one

- [references/components.md](references/components.md) lists every component by category with one line each. Open
  `references/components/<slug>.md` for the imports, props, do / don't and examples. These files are generated from the
  docs; trust them over memory.
- `npx @yugen-ui/cli@latest list <query>` searches the registry; `npx @yugen-ui/cli@latest docs <component>` (CLI 0.10
  or later) prints a component's reference page from the docs site.
- In source mode, add components with the CLI (`add`) or `npx shadcn@latest add @yugen/<name>`. Do not write them by hand,
  and update copied files with `npx @yugen-ui/cli@latest diff` / `update`.

| Need | Use |
| --- | --- |
| Pick one of many options, with search | `Combobox` (`options`, `multiselect`, `freeform`) |
| Native dropdown | `Select` with `<option>` children |
| Table with sorting and selection | `DataGrid` (+ `Pagination` for pages); static rows: `Table` |
| Date, range, time | `DatePicker`, `DateRangePicker` from the dates entry; `TimePicker` from the main one |
| Status message in the page | `MessageBar` (`intent`) |
| Short confirmation after an action | `toast({ intent, title, body })` with `<Toaster />` at the root |
| Confirm a destructive action | `Dialog` + `DialogSurface modalType="alert"` |
| Actions in a menu | `Menu` + `MenuTrigger` + `MenuPopover` + `MenuItem` |
| Labelled control with hint and error | `Field` around the control |
| Empty list or no results | `Empty` |
| Loading placeholder | `Skeleton`; busy button: `Button loading` |
| App layout with a sidebar | `AppShell` |

## 3. Principles

1. **Use what exists, then compose.** A settings page is `Card` + `Field` + `Switch` + `Button`; a dashboard is `AppShell`
   + `Stat` + charts + `DataGrid`.
2. **Props before classes.** `appearance`, `size`, `shape`, `color` and `intent` change the look (and `density` on the
   provider); `className` is for layout (width, margin, grid placement).
3. **Theme tokens only.** Tailwind's color palette is not defined, so `bg-blue-500` or `text-gray-600` produce nothing.
   Use `bg-background-*`, `text-foreground-*`, `border-stroke-*` and the brand and status tokens.
4. **Accessible by default.** Every control has a label (`Field label`, `label`, or `aria-label`), icon-only buttons have
   `aria-label`, dialogs have a `DialogTitle`.
5. **Labs is experimental.** Components in the Yugen Labs category (charts, AI and voice UI, `Sheet`, `Tour`,
   `NotificationCenter`…) can change in a minor release. Say so when you use one in code meant to last.

## 4. Rules

Each file has incorrect / correct pairs. Read the one that matches the task.

- [rules/styling.md](rules/styling.md): tokens, type ramp, radius and shadow, spacing, dark mode, `cn()`.
- [rules/composition.md](rules/composition.md): part names, triggers, icons, dialogs, menus, cards, toasts.
- [rules/forms.md](rules/forms.md): `Field`, validation, React 19 `Form` actions, `HookForm` with zod.
- [rules/i18n.md](rules/i18n.md): built-in strings, `messagesVi`, `locale`, RTL.

The most common mistakes:

- `variant="destructive"` / `variant="ghost"` on `Button` → `appearance="danger"` / `appearance="subtle"`. The default
  appearance is `secondary`; the main action needs `appearance="primary"`.
- `size="sm"` → `size="small"` (`small | medium | large`).
- shadcn's `DialogContent` is the surface; in Yugen `DialogSurface` is the surface and `DialogContent` is the body.
- `DropdownMenu*` → `Menu`, `MenuTrigger`, `MenuPopover`, `MenuItem`, `MenuDivider`.
- `Alert` → `MessageBar intent="error"`; `AvatarImage` / `AvatarFallback` → one `Avatar name src`.
- `dark:` color classes → nothing: tokens switch with `data-theme`.
- lucide icons are fine, but the Fluent look comes from `@fluentui/react-icons` (`Delete20Regular`), passed through the
  `icon` prop.

## 5. Check the code

After writing or changing UI code, run the checker that ships with this skill (Node, no install):

```bash
node <this skill folder>/scripts/check-code.mjs src
```

It reports Tailwind palette and scale classes, `dark:` color overrides, shadcn/ui props, names Yugen does not export,
mixed install modes, dialogs without a title and icon-only buttons without a label. Fix what it reports, then run the
project's typecheck.

## 6. Docs

- Site: https://trandat1114.github.io/Yugen-UI/ (component pages at `/components/<slug>`, Markdown at
  `/components/<slug>.md`, everything for agents at `/llms.txt`).
- Migration from shadcn/ui: `/concepts/migration-shadcn`; theming: `/concepts/theming`; Next.js and SSR: `/concepts/ssr`.
