<!-- readme-reviewed: 1.0.0 -->
# Yugen UI 幽玄

*Tiếng Việt: [xem bên dưới](#tiếng-việt).*

[![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/trandat1114/Yugen-UI/badge)](https://scorecard.dev/viewer/?uri=github.com/trandat1114/Yugen-UI)

**Yugen UI** is a React component library and design system for **Tailwind CSS v4**. It combines
[Microsoft Fluent 2](https://fluent2.microsoft.design/)-inspired design tokens and component behaviour with the
copy-friendly, composable API style of [shadcn/ui](https://ui.shadcn.com/), and ships with its own **Sakura 桜**
(cherry-blossom) brand.

- **Fluent 2-style tokens** — colour, spacing, type ramp, radius, elevation and motion tokens with the same names
  as Fluent UI React v9 (`colorNeutralForeground1`, `spacingHorizontalM`, `shadow16`, `durationNormal`…), exposed as
  short Tailwind utilities (`text-foreground-1`, `shadow-16`, `duration-normal`); spacing is Tailwind's numeric scale
  (`p-3`, `gap-2`), which matches the Fluent ramp.
- **Accessible components** built on Radix UI primitives, `cmdk` and `react-day-picker`, with full keyboard support.
- **Themes**: light, dark and Windows-style **high contrast**; brands **Sakura**, **Web** (Fluent blue),
  **Teams** — or your own, generated with the Theme Designer.
- **RTL** out of the box (logical properties, Radix `DirectionProvider`).
- **Tree-shakeable ESM**, TypeScript types, `"use client"` directives for the Next.js App Router.
- [Fluent System Icons](https://github.com/microsoft/fluentui-system-icons) built in, with no icon package to install. For your own icons use `@fluentui/react-icons`, or any SVG icon set.

**Documentation:** <https://trandat1114.github.io/Yugen-UI/> — every component with live examples, copyable code,
blocks, concepts and a Theme Designer, in English and Vietnamese. What comes next: [ROADMAP.md](./ROADMAP.md).

| Light | Dark |
|---|---|
| ![Yugen UI docs home, light theme](./.github/assets/home-light.png) | ![Yugen UI docs home, dark theme](./.github/assets/home-dark.png) |
| ![Blocks page with sign-in and KPI blocks](./.github/assets/blocks-light.png) | ![BarChart in dark theme](./.github/assets/chart-dark.png) |
| ![Starter templates with live previews](./.github/assets/templates-light.png) | ![Theme Designer in dark theme](./.github/assets/theme-designer-dark.png) |
| ![MessageScroller in right-to-left layout](./.github/assets/chat-rtl.png) | ![Wait UX guidance](./.github/assets/wait-ux-dark.png) |

> Yugen UI is an independent project. It is **not affiliated with or endorsed by Microsoft**.

---

## Contents

- [Install](#install)
- [Setup A — with Tailwind CSS v4](#setup-a--with-tailwind-css-v4-recommended)
- [Setup B — without Tailwind](#setup-b--without-tailwind)
- [YugenProvider](#yugenprovider)
- [Usage](#usage)
- [Theming](#theming)
- [RTL](#rtl)
- [Copy-paste mode](#copy-paste-mode)
- [Use with AI](#use-with-ai)
- [Next.js](#nextjs-app-router)
- [Package contents](#package-contents)
- [Yugen Labs](#yugen-labs)
- [Browser support](#browser-support)
- [Contributing](#contributing)
- [Credits](#credits) · [License](#license)
- [Tiếng Việt](#tiếng-việt)

## Install

The quickest way is the [CLI](#cli): `npx @yugen-ui/cli@latest init` installs the package, adds the theme import to your CSS and
prints the `YugenProvider` wrapper. New app? `npm create yugen-ui@latest`. By hand:

```bash
npm install yugen-ui
# pnpm add yugen-ui · yarn add yugen-ui · bun add yugen-ui
```

Peer dependencies: `react` and `react-dom` **>= 19**. `tailwindcss` **v4** is an optional peer (only needed for
Setup A). `react-day-picker` is an optional peer for the date components in `yugen-ui/dates` (`npm install react-day-picker`),
and `react-hook-form` for `HookForm` in `yugen-ui/form` (`npm install react-hook-form`).

## Setup A — with Tailwind CSS v4 (recommended)

In your main stylesheet (e.g. `src/index.css`, or `app/globals.css` in Next.js):

```css
@import "tailwindcss";
@import "yugen-ui/theme.css";
```

`theme.css` contains the tokens, the `@theme` bridge, the custom `@utility` rules, keyframes and base styles. It also
registers `@source "./components"`, so Tailwind automatically scans the package's compiled components — no extra
configuration is needed. If your setup does not pick it up, add the path yourself, relative to **your** CSS file:

```css
@source "../node_modules/yugen-ui/dist"; /* src/index.css or app/globals.css */
/* src/app/globals.css → "../../node_modules/yugen-ui/dist" */
```

> **Heads-up:** like the library itself, `theme.css` turns off Tailwind's default colour, radius, shadow, font-size
> and easing scales (`--color-*: initial`…), so `bg-blue-500`, `rounded-lg`, `shadow-md` or `text-sm` no longer
> exist in your app. Use the Yugen utilities instead: `bg-background-1`, `text-foreground-2`, `text-body1`,
> `rounded-medium`, `shadow-4`. Spacing is Tailwind's numeric scale (`p-3`, `gap-2`), which matches the Fluent ramp.
> The upper-case aliases (`p-M`, `gap-S`) were removed in 1.0; `npx @yugen-ui/cli migrate` renames them.

## Setup B — without Tailwind

Import the precompiled stylesheet once, at the root of your app:

```ts
import "yugen-ui/styles.css";
```

`styles.css` (about 182 kB, ~28 kB gzipped) contains Tailwind's preflight (a modern CSS reset), all tokens and every
utility used by the components. Utilities live in `@layer utilities`, so your own unlayered CSS always wins. Only
the classes used by Yugen components are included — utility classes you write yourself are not generated without
Tailwind.

Need only the CSS variables (e.g. to use `var(--colorBrandBackground)` in your own CSS)? Import
`yugen-ui/tokens.css`. Both `theme.css` and `styles.css` already include the tokens.

## YugenProvider

Wrap your app once. The root provider writes `data-theme`, `data-brand` and `dir` on `<html>` so portalled surfaces
(Dialog, Menu, Popover, Tooltip, Toast) get the same theme.

```tsx
import { Toaster, YugenProvider } from "yugen-ui";

export function Root() {
  return (
    <YugenProvider applyToDocument theme="light" brand="sakura" dir="ltr">
      <Toaster />
      <App />
    </YugenProvider>
  );
}
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `theme` | `"light" \| "dark" \| "high-contrast"` | `"light"` | Colour theme. |
| `brand` | `"sakura" \| "web" \| "teams" \| string` | `"sakura"` | Brand ramp (`data-brand`). |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Text direction (includes Radix `DirectionProvider`). |
| `applyToDocument` | `boolean` | `false` | Apply theme/brand/dir to `<html>` — use on the root provider. |
| `withTooltipProvider` | `boolean` | `true` | Mount Radix `TooltipProvider`. |

Nested providers (without `applyToDocument`) scope a theme to a subtree. Read the current values with `useYugen()`.

## Usage

```tsx
import { Button, Card, CardContent, CardFooter, CardHeader, Field, Input, toast } from "yugen-ui";

export function SignupCard() {
  return (
    <Card>
      <CardHeader header="Create account" description="It only takes a minute." />
      <CardContent>
        <Field label="Email" hint="We never share it." required>
          <Input type="email" placeholder="you@example.com" />
        </Field>
      </CardContent>
      <CardFooter>
        <Button appearance="primary" onClick={() => toast({ intent: "success", title: "Welcome!" })}>
          Sign up
        </Button>
      </CardFooter>
    </Card>
  );
}
```

Merge classes with `cn()` (exported from the package). It is `clsx` + a `tailwind-merge` instance that knows the
Yugen scales — plain `twMerge` would drop classes such as `text-body1`.

```tsx
import { cn } from "yugen-ui";
<div className={cn("p-3 text-body1", isActive && "bg-brand-background-2")} />;
```

## Theming

Themes and brands are plain CSS custom properties switched by attributes — there is no `dark:` variant.

```html
<html data-theme="dark" data-brand="web" dir="ltr">
```

- `data-theme`: `light` · `dark` · `high-contrast` (black background, cyan accent, yellow links; every shadow
  becomes a 1px outline).
- `data-brand`: `sakura` (default) · `web` · `teams` · any custom name.
- Attributes can be nested: put `data-theme` / `data-brand` on any element to re-theme its subtree (or use a nested
  `<YugenProvider>`).

**Custom brand.** The docs site has a **Theme Designer** page ([/theme-designer](https://trandat1114.github.io/Yugen-UI/theme-designer)) that builds a
16-step brand ramp from one key colour and checks contrast. The same algorithm is exported:

```ts
import { generateBrandRamp, adjustKeyForContrast, rampToCss, rampToStyle } from "yugen-ui";

const ramp = generateBrandRamp(adjustKeyForContrast("#0f766e"));
rampToCss("ocean", ramp); // → '[data-brand="ocean"] { --brand-10: …; … --brand-160: …; }' — paste into your CSS
rampToStyle(ramp);        // → { "--brand-10": "…", … } — inline style for a scoped element
```

Then use `<YugenProvider brand="ocean">` (or `data-brand="ocean"`).

## RTL

Set `dir="rtl"` on `YugenProvider` (or on `<html>`). Components only use logical properties
(`ms/me/ps/pe/start/end`), directional icons flip automatically, keyboard navigation follows the direction and
slide animations reverse via the `--yugen-dir` variable. Horizontal `Resizable` groups run right to left as well
(`mirrorInRtl={false}` keeps the LTR layout).

## Copy-paste mode

Need to customize components beyond props and `className`? Copy their source with [@yugen-ui/cli](#cli): `npx @yugen-ui/cli@latest init --mode source`
once, then `npx @yugen-ui/cli add button dialog` — short names, imports rewritten to your alias, no `components.json` needed.

The **shadcn CLI** works too — Yugen UI publishes a compatible registry. `init` runs once
per project: it creates `components.json` if missing, copies the theme, `cn()` and `YugenProvider`, installs npm packages
and adds the theme `@import` to your CSS. `add` then copies components and the components they import:

```bash
npx shadcn@latest init https://trandat1114.github.io/Yugen-UI/r/init.json   # Next.js: …/r/init-next.json
npx shadcn@latest add https://trandat1114.github.io/Yugen-UI/r/button.json
# everything: …/r/all.json · catalogue: …/r/registry.json
```

With a namespaced registry in
`components.json` — `"registries": { "@yugen": "https://trandat1114.github.io/Yugen-UI/r/{name}.json" }` — you can run
`npx shadcn@latest add @yugen/button @yugen/chart`. Each component page in the docs shows its exact command.

The repository is also a shadcn registry, so `npx shadcn@latest add trandat1114/Yugen-UI/button` works with no URL or
`components.json` setup. It is slower: the CLI downloads each file from GitHub.

Or copy by hand from this repository:

1. `src/components/ui/<Name>/` — plus any sibling components it imports (e.g. `Combobox` uses `Popover` and `Field`).
2. `src/lib/cn.ts`.
3. The styles: `src/styles/tokens.css` and the theme part of `src/index.css` (`@theme`, `@utility`, keyframes, base),
   or simply `@import "yugen-ui/theme.css"`.
4. Configure the `@/` path alias (`"paths": { "@/*": ["./src/*"] }` + your bundler alias) and install the
   component's dependencies (Radix packages, `class-variance-authority`…). Components that show icons also need
   `src/components/ui/_internal/icons.tsx`.
5. Next.js App Router: add `"use client";` at the top of every copied component file.

## Starter templates

One command copies a template, installs dependencies and starts the dev server — preview them all at
[/templates](https://trandat1114.github.io/Yugen-UI/templates), or open one on StackBlitz with nothing to install.

```bash
npx create-yugen-ui@latest my-app --template starter
cd my-app
npm run dev
# leave out --template to pick from a list · pnpm create yugen-ui · yarn create yugen-ui · bun create yugen-ui
```

| Template | What you get |
| --- | --- |
| `vite-starter` | Blank start: persisted theme, toast, `@/` alias, SEO basics, a cherry-blossom welcome page to delete |
| `vite-saas` | 9-page SaaS app: sidebar → drawer, Ctrl K palette, notifications, themes & brands, full-width data page |
| `vite-blog` | Markdown blog: tags, search, TOC; build-time HTML per post, sitemap.xml, rss.xml |
| `vite-dashboard` | KPI tiles, charts, recent transactions |
| `vite-ai-chat` | AI assistant chat with agent trace |
| `vite-glass` | Travel journal with glass navigation over photos (Yugen Labs) |
| `vite-landing` | Product landing page: pricing, FAQ, sign-up form; static first screen and SEO at build time |
| `vite-admin` | Admin / CRUD: server-paged DataGrid, drawer forms, optimistic updates, sign-in with OTP |
| `next-starter` | Next.js App Router starter, theme in a cookie (no flash) |
| `vite-docs` | Docs site from Markdown: sidebar sections, Ctrl K search, TOC; build-time HTML per page, sitemap.xml |
| `vite-store` | Storefront: filters in the URL, product variants, cart in a Sheet, multi-step checkout |

Prefer the shadcn CLI? `npx shadcn@latest init https://trandat1114.github.io/Yugen-UI/r/init.json` sets up the theme,
`cn()` and `YugenProvider` in one step.

## CLI

[`@yugen-ui/cli`](packages/cli#readme) (command `yugen`) does all of the above from one tool — templates ship inside it, components come from the
same registry:

```bash
npm create yugen-ui@latest my-app            # pick a template (= npx @yugen-ui/cli@latest create my-app)
npx @yugen-ui/cli@latest init                        # existing project: npm package or source mode, theme import, yugen.json
npx @yugen-ui/cli@latest add button dialog           # copy component source + install its dependencies
npx @yugen-ui/cli@latest add block-pricing-tiers     # a block from the docs Blocks page (list --blocks)
npx @yugen-ui/cli@latest list                        # components in the registry
npx @yugen-ui/cli@latest css                         # yugen-ui.css: only the CSS of the components you import
npx @yugen-ui/cli@latest doctor                      # check React, Tailwind v4, the theme import, versions, YugenProvider
npx @yugen-ui/cli@latest info --json                 # project context for agents and scripts
npx @yugen-ui/cli@latest docs data-grid --json       # component reference for agents
npx @yugen-ui/cli@latest migrate --dry-run           # preview the 0.x → 1.0 API migration
```

## Use with AI

Coding agents tend to write Yugen UI from memory and mix it up with shadcn/ui. The repository ships an agent skill
(`skills/yugen-ui`: rules, a component reference generated from the docs, and a code checker) for Claude Code, Codex,
Cursor and other agents that read `SKILL.md`:

```bash
npx skills add trandat1114/Yugen-UI
```

The docs site also publishes [`llms.txt`](https://trandat1114.github.io/Yugen-UI/llms.txt) and a Markdown version of
every component page. More on the [Use with AI](https://trandat1114.github.io/Yugen-UI/concepts/ai) page.

## Next.js (App Router)

The published build already starts every component module with `"use client";`. The entry barrel, `cn()`, the
brand-ramp helpers, `readAppShellCookie()`, `yugenHtmlAttributes()` and `yugenThemeScript()` carry **no** directive,
so you can import components from Server Components and call these helpers on the server (import them from `yugen-ui`).

- Setup A with Next.js uses `@tailwindcss/postcss`; put the two `@import` lines in `app/globals.css`.
- To avoid a theme flash on first paint, render the attributes on `<html>` in `app/layout.tsx`:
  `<html lang="en" data-theme="light" data-brand="sakura" dir="ltr" suppressHydrationWarning>`.
- Compound components (e.g. `Card` + `CardHeader`) are separate named exports, so they work from Server Components
  as long as you pass serialisable props.

## Package contents

| Import | Contents |
|---|---|
| `yugen-ui` | Components, hooks, `cn`, brand-ramp helpers — ESM (`preserveModules`, tree-shakeable) + `.d.ts` |
| `yugen-ui/<Folder>` | One component folder (`yugen-ui/Button`, `yugen-ui/Chart`), plus `yugen-ui/hooks`, `yugen-ui/AppShell/Sidebar`, `yugen-ui/messages-en`, `yugen-ui/messages-vi`. Same files as the root |
| `yugen-ui/dates` | Calendar, DatePicker, DateRangePicker, DateTimePicker and their messages; needs `react-day-picker` |
| `yugen-ui/form` | `HookForm` and `standardSchemaResolver` (zod, valibot, arktype); needs `react-hook-form` |
| `yugen-ui/theme.css` | Tailwind v4 theme source (Setup A) |
| `yugen-ui/theme-core.css`, `yugen-ui/sources/<Folder>.css` | The same theme with only the CSS of the components you use; `npx @yugen-ui/cli css` writes these imports |
| `yugen-ui/styles.css` | Precompiled stylesheet (Setup B) |
| `yugen-ui/components.css` | `styles.css` without the global reset, for pages whose CSS you don't own (a CMS, a widget) |
| `yugen-ui/tokens.css` | Raw design tokens (CSS custom properties only) |

The package is ESM-only (`"type": "module"`), which every modern bundler and Next.js support.

## Yugen Labs

Yugen Labs components are experimental and outside SemVer: their API can change in a minor release, and What's new
says what changed. Today that is Sheet, Reasoning, PromptInput, ChatComposer, CallSurface, Transcript, VoiceAssistant, VoiceWave, Tour, NotificationCenter, Questionnaire, Trace, the charts (BarChart, LineChart, AreaChart, PieChart, DonutChart, RadarChart, RadialChart, ScatterChart, Heatmap, Sparkline, StatTile, zoom and brush), LoadingOverlay / useSpinDelay, the Skeleton presets, and the glass material. Their docs pages carry a notice.
A component leaves Labs when it has tests, a template uses it and its API needs no more changes.

## Browser support

The last two versions of Chrome / Edge (**111+**), Firefox (**128+**) and Safari on macOS / iOS (**16.4+**) — the
same baseline as Tailwind CSS v4 (cascade layers, `@property`, `color-mix()`).

## Contributing

Contributions are welcome — please read [CONTRIBUTING.md](./CONTRIBUTING.md) and the project rulebook
[Design.md](./Design.md), and follow the [Code of Conduct](./CODE_OF_CONDUCT.md). Security issues: see
[SECURITY.md](./SECURITY.md). Accessibility commitment, what is tested and how to report a problem:
[ACCESSIBILITY.md](./ACCESSIBILITY.md).

```bash
npm install
npm run dev          # docs site at http://localhost:5173
npm run typecheck
npm run lint:classes # Tailwind canonical-class check (add --fix to repair)
npm run build:lib    # library → dist/   (npm run build:docs → dist-docs/)
```

Releases (maintainers): [CONTRIBUTING.md › Releasing](./CONTRIBUTING.md#releasing-maintainers).

### Contributors

**Code and docs**

<a href="https://trandat1114.github.io/Yugen-UI/contributors#code"><img src="https://raw.githubusercontent.com/trandat1114/Yugen-UI/contributors-data/contributors-code.svg" alt="Avatars of everyone credited for code, templates, docs and translations"></a>

**Ideas and discussion**

<a href="https://trandat1114.github.io/Yugen-UI/contributors#ideas"><img src="https://raw.githubusercontent.com/trandat1114/Yugen-UI/contributors-data/contributors-ideas.svg" alt="Avatars of everyone credited for ideas, design, bug reports, reviews and feedback"></a>

Names and what each person did: [Contributors page](https://trandat1114.github.io/Yugen-UI/contributors). How credit
works: [CONTRIBUTING.md › Contributor credit](./CONTRIBUTING.md#contributor-credit).

## Credits

Inspired by [Microsoft Fluent 2](https://fluent2.microsoft.design/) and [shadcn/ui](https://ui.shadcn.com/).
Not affiliated with or endorsed by Microsoft. Icons: [Fluent System Icons](https://github.com/microsoft/fluentui-system-icons) (MIT).
Behaviour primitives: [Radix UI](https://www.radix-ui.com/), [cmdk](https://cmdk.paco.me/),
[React DayPicker](https://daypicker.dev/). Resizable's props follow [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels).

## License

[MIT](./LICENSE) © 2026 [trandat1114](https://github.com/trandat1114)

---

## Tiếng Việt

**Yugen UI** là thư viện component React và design system cho **Tailwind CSS v4**. Dự án kết hợp token và hành vi
component lấy cảm hứng từ [Microsoft Fluent 2](https://fluent2.microsoft.design/) với phong cách API dễ sao chép,
dễ ghép của [shadcn/ui](https://ui.shadcn.com/), cùng brand riêng **Sakura 桜** (hoa anh đào).

- **Token kiểu Fluent 2** — màu, spacing, type ramp, bo góc, elevation, motion trùng tên với Fluent UI React v9
  (`colorNeutralForeground1`, `spacingHorizontalM`, `shadow16`, `durationNormal`…), dùng qua utility Tailwind ngắn
  gọn (`text-foreground-1`, `shadow-16`, `duration-normal`); spacing dùng thang số của Tailwind (`p-3`, `gap-2`), trùng
  ramp của Fluent.
- **Component có khả năng tiếp cận** dựa trên Radix UI, `cmdk`, `react-day-picker`, hỗ trợ bàn phím đầy đủ.
- **Theme**: sáng, tối và **tương phản cao**; brand **Sakura**, **Web** (xanh Fluent), **Teams** — hoặc brand tự tạo
  bằng Theme Designer.
- **RTL** sẵn có (thuộc tính logic, `DirectionProvider` của Radix).
- **ESM tree-shake được**, có kiểu TypeScript, chỉ thị `"use client"` cho Next.js App Router.
- Icon [Fluent System Icons](https://github.com/microsoft/fluentui-system-icons) có sẵn, không cần cài gói icon. Icon của bạn: dùng `@fluentui/react-icons`, hoặc bộ icon SVG bất kỳ.

**Tài liệu:** <https://trandat1114.github.io/Yugen-UI/> — mọi component kèm ví dụ chạy được, code copy được, block,
khái niệm và Theme Designer. Ảnh chụp màn hình ở [phần tiếng Anh](#yugen-ui-幽玄); lộ trình ở [ROADMAP.md](./ROADMAP.md).

> Yugen UI là dự án độc lập, **không liên kết và không được Microsoft bảo trợ**.

### Cài đặt

Nhanh nhất là [CLI](#cli-1): `npx @yugen-ui/cli@latest init` cài gói, thêm dòng import theme vào CSS và in đoạn bọc
`YugenProvider`. App mới: `npm create yugen-ui@latest`. Tự làm:

```bash
npm install yugen-ui
```

Peer dependency: `react`, `react-dom` **>= 19**. `tailwindcss` **v4** là peer tuỳ chọn (chỉ cần cho Cách A).
`react-day-picker` là peer tuỳ chọn cho các component ngày trong `yugen-ui/dates` (`npm install react-day-picker`),
`react-hook-form` cho `HookForm` trong `yugen-ui/form` (`npm install react-hook-form`).

### Cách A — dùng cùng Tailwind CSS v4 (khuyên dùng)

Trong file CSS chính (vd. `src/index.css`, hoặc `app/globals.css` với Next.js):

```css
@import "tailwindcss";
@import "yugen-ui/theme.css";
```

`theme.css` gồm token, cầu nối `@theme`, các `@utility` tuỳ biến, keyframes và style nền. File này đã khai báo sẵn
`@source "./components"` nên Tailwind tự quét các component đã build của gói — không cần cấu hình thêm. Nếu môi
trường của bạn không nhận, tự thêm đường dẫn, **tương đối với file CSS của bạn**:

```css
@source "../node_modules/yugen-ui/dist"; /* src/index.css hoặc app/globals.css */
/* src/app/globals.css → "../../node_modules/yugen-ui/dist" */
```

> **Lưu ý:** giống thư viện, `theme.css` tắt các scale mặc định của Tailwind về màu, bo góc, bóng, cỡ chữ và easing
> (`--color-*: initial`…), nên `bg-blue-500`, `rounded-lg`, `shadow-md`, `text-sm` sẽ không còn trong ứng dụng của bạn.
> Dùng utility của Yugen: `bg-background-1`, `text-foreground-2`, `text-body1`, `rounded-medium`, `shadow-4`.
> Spacing dùng thang số của Tailwind (`p-3`, `gap-2`), trùng ramp của Fluent. Alias viết hoa (`p-M`, `gap-S`) đã
> bị bỏ ở 1.0; `npx @yugen-ui/cli migrate` đổi tên giúp bạn.

### Cách B — không dùng Tailwind

Import stylesheet đã biên dịch một lần ở gốc ứng dụng:

```ts
import "yugen-ui/styles.css";
```

`styles.css` (khoảng 182 kB, ~28 kB gzip) gồm preflight của Tailwind (CSS reset hiện đại), toàn bộ token và mọi utility mà
component dùng. Utility nằm trong `@layer utilities` nên CSS không-layer của bạn luôn thắng. Chỉ có các class mà
component Yugen dùng — class utility bạn tự viết sẽ không được sinh ra khi không có Tailwind.

Chỉ cần biến CSS (vd. dùng `var(--colorBrandBackground)` trong CSS riêng)? Import `yugen-ui/tokens.css`.
`theme.css` và `styles.css` đều đã chứa token.

### YugenProvider

Bọc ứng dụng một lần. Provider gốc ghi `data-theme`, `data-brand`, `dir` lên `<html>` để các bề mặt render qua portal
(Dialog, Menu, Popover, Tooltip, Toast) cũng đúng theme.

```tsx
import { Toaster, YugenProvider } from "yugen-ui";

export function Root() {
  return (
    <YugenProvider applyToDocument theme="light" brand="sakura" dir="ltr">
      <Toaster />
      <App />
    </YugenProvider>
  );
}
```

- `theme`: `"light" | "dark" | "high-contrast"` · `brand`: `"sakura" | "web" | "teams" | <tên brand tự tạo>` ·
  `dir`: `"ltr" | "rtl"`.
- `applyToDocument`: áp lên `<html>` (dùng cho provider gốc). Đặt `<Toaster />` làm con của provider gốc để gọi `toast()`.
  `withTooltipProvider` (mặc định `true`): gắn `TooltipProvider` của Radix.
- Provider lồng (không có `applyToDocument`) chỉ đổi theme cho nhánh con. Đọc giá trị hiện tại bằng `useYugen()`.

### Sử dụng

```tsx
import { Button, Card, CardContent, CardFooter, CardHeader, Field, Input, toast } from "yugen-ui";

export function SignupCard() {
  return (
    <Card>
      <CardHeader header="Tạo tài khoản" description="Chỉ mất một phút." />
      <CardContent>
        <Field label="Email" hint="Chúng tôi không chia sẻ email của bạn." required>
          <Input type="email" placeholder="ban@example.com" />
        </Field>
      </CardContent>
      <CardFooter>
        <Button appearance="primary" onClick={() => toast({ intent: "success", title: "Chào mừng!" })}>
          Đăng ký
        </Button>
      </CardFooter>
    </Card>
  );
}
```

Gộp class bằng `cn()` (được export từ gói): `clsx` + `tailwind-merge` đã cấu hình scale của Yugen — `twMerge` gốc sẽ
xoá nhầm các class như `text-body1`.

### Theme

Theme và brand là biến CSS, đổi bằng attribute — không có variant `dark:`.

```html
<html data-theme="dark" data-brand="web" dir="ltr">
```

- `data-theme`: `light` · `dark` · `high-contrast` (nền đen, nhấn cyan, link vàng; mọi bóng đổ thành viền 1px).
- `data-brand`: `sakura` (mặc định) · `web` · `teams` · tên brand tự tạo.
- Có thể lồng: đặt `data-theme` / `data-brand` trên bất kỳ phần tử nào để đổi theme cho nhánh con (hoặc dùng
  `<YugenProvider>` lồng).

**Brand tự tạo.** Trang docs có **Theme Designer** ([/theme-designer](https://trandat1114.github.io/Yugen-UI/vi/theme-designer)) sinh ramp brand 16 bậc từ một
màu key và kiểm tra tương phản. Thuật toán được export sẵn:

```ts
import { generateBrandRamp, adjustKeyForContrast, rampToCss, rampToStyle } from "yugen-ui";

const ramp = generateBrandRamp(adjustKeyForContrast("#0f766e"));
rampToCss("ocean", ramp); // → '[data-brand="ocean"] { --brand-10: …; … }' — dán vào CSS của bạn
rampToStyle(ramp);        // → { "--brand-10": "…", … } — style inline cho một phần tử
```

Sau đó dùng `<YugenProvider brand="ocean">` (hoặc `data-brand="ocean"`).

### RTL

Đặt `dir="rtl"` trên `YugenProvider` (hoặc `<html>`). Component chỉ dùng thuộc tính logic (`ms/me/ps/pe/start/end`),
icon chỉ hướng tự lật, điều hướng bàn phím theo hướng chữ, animation trượt tự đảo chiều qua biến `--yugen-dir`.
Nhóm `Resizable` ngang cũng chạy từ phải sang trái (`mirrorInRtl={false}` giữ bố cục LTR).

### Chế độ copy-paste

Cần sửa component nhiều hơn props và `className`? Chép mã nguồn bằng [@yugen-ui/cli](#cli-1): `npx @yugen-ui/cli@latest init --mode source` một lần, rồi
`npx @yugen-ui/cli add button dialog` — tên ngắn, import tự đổi theo alias của dự án, không cần `components.json`.

**shadcn CLI** cũng dùng được — Yugen UI có registry tương thích. `init` chạy một lần mỗi dự án:
tạo `components.json` nếu chưa có, chép theme, `cn()` và `YugenProvider`, cài gói npm và tự thêm `@import` theme vào CSS.
Sau đó `add` chép component cùng các component nó import:

```bash
npx shadcn@latest init https://trandat1114.github.io/Yugen-UI/r/init.json   # Next.js: …/r/init-next.json
npx shadcn@latest add https://trandat1114.github.io/Yugen-UI/r/button.json
# tất cả: …/r/all.json · danh mục: …/r/registry.json
```

Khai báo registry có tên trong
`components.json` — `"registries": { "@yugen": "https://trandat1114.github.io/Yugen-UI/r/{name}.json" }` — để gõ
`npx shadcn@latest add @yugen/button @yugen/chart`. Trang docs của mỗi component có sẵn lệnh cài.

Repo này cũng là một registry shadcn: `npx shadcn@latest add trandat1114/Yugen-UI/button` chạy được mà không cần URL hay
cấu hình `components.json`. Cách này chậm hơn vì CLI tải từng file từ GitHub.

Hoặc sao chép thủ công từ repo này:

1. `src/components/ui/<Name>/` — kèm các component anh em mà nó import (vd. `Combobox` dùng `Popover` và `Field`).
2. `src/lib/cn.ts`.
3. Style: `src/styles/tokens.css` và phần theme trong `src/index.css` (`@theme`, `@utility`, keyframes, base) — hoặc
   đơn giản `@import "yugen-ui/theme.css"`.
4. Cấu hình alias `@/` (`"paths": { "@/*": ["./src/*"] }` + alias của bundler) và cài dependency của component
   (các gói Radix, `class-variance-authority`…). Component có icon cần thêm `src/components/ui/_internal/icons.tsx`.
5. Next.js App Router: thêm `"use client";` ở đầu mỗi file component đã chép.

### Starter template

Một lệnh chép template, cài phụ thuộc và chạy dev server — xem trước ở
[/templates](https://trandat1114.github.io/Yugen-UI/vi/templates) hoặc mở thẳng trên StackBlitz.

```bash
npx create-yugen-ui@latest my-app --template starter
cd my-app
npm run dev
# bỏ --template để chọn từ danh sách · pnpm create yugen-ui · yarn create yugen-ui · bun create yugen-ui
```

| Template | Có gì |
| --- | --- |
| `vite-starter` | Khởi đầu trắng: theme ghi nhớ, toast, alias `@/`, SEO cơ bản, trang chào hoa anh đào (xoá được) |
| `vite-saas` | Ứng dụng SaaS 9 trang: sidebar → drawer, bảng lệnh Ctrl K, thông báo, theme & thương hiệu, trang dữ liệu rộng hết màn hình |
| `vite-blog` | Blog Markdown: thẻ, tìm kiếm, mục lục; HTML tĩnh từng bài, sitemap.xml, rss.xml lúc build |
| `vite-dashboard` | Thẻ KPI, biểu đồ, giao dịch gần đây |
| `vite-ai-chat` | Trợ lý AI dạng chat, Trace các bước agent |
| `vite-glass` | Nhật ký du lịch, điều hướng glass trên ảnh (Yugen Labs) |
| `vite-landing` | Trang giới thiệu sản phẩm: bảng giá, hỏi đáp, form đăng ký; màn hình đầu và SEO sinh sẵn lúc build |
| `vite-admin` | Trang quản trị: DataGrid phân trang trên server, form trong Drawer, cập nhật lạc quan, đăng nhập OTP |
| `next-starter` | Next.js App Router, theme lưu trong cookie (không nháy) |
| `vite-docs` | Trang tài liệu từ Markdown: phần trong sidebar, tìm kiếm Ctrl K, mục lục; HTML tĩnh từng trang, sitemap.xml |
| `vite-store` | Cửa hàng: bộ lọc trong URL, biến thể sản phẩm, giỏ hàng trong Sheet, thanh toán nhiều bước |

Dùng shadcn CLI? `npx shadcn@latest init https://trandat1114.github.io/Yugen-UI/r/init.json` cài theme, `cn()` và
`YugenProvider` trong một bước.

### CLI

[`@yugen-ui/cli`](packages/cli#readme) (lệnh `yugen`) gom mọi cách trên vào một công cụ — template đóng gói sẵn, component lấy từ cùng
registry:

```bash
npm create yugen-ui@latest my-app            # chọn template (= npx @yugen-ui/cli@latest create my-app)
npx @yugen-ui/cli@latest init                        # dự án có sẵn: gói npm hoặc mã nguồn, import theme, ghi yugen.json
npx @yugen-ui/cli@latest add button dialog           # chép mã nguồn component + cài phụ thuộc
npx @yugen-ui/cli@latest add block-pricing-tiers     # một block của trang Blocks trên docs (list --blocks)
npx @yugen-ui/cli@latest list                        # danh sách component trong registry
npx @yugen-ui/cli@latest css                         # yugen-ui.css: chỉ CSS của các component bạn import
npx @yugen-ui/cli@latest doctor                      # kiểm tra React, Tailwind v4, import theme, phiên bản, YugenProvider
npx @yugen-ui/cli@latest info --json                 # thông tin dự án cho agent và script
npx @yugen-ui/cli@latest docs data-grid --json       # tài liệu component cho agent
npx @yugen-ui/cli@latest migrate --dry-run           # xem trước việc đổi API 0.x → 1.0
```

### Dùng với AI

Agent viết code thường dùng Yugen UI theo trí nhớ và nhầm với shadcn/ui. Repo có sẵn một agent skill (`skills/yugen-ui`:
quy tắc, tài liệu component sinh từ docs và công cụ kiểm tra code) cho Claude Code, Codex, Cursor và các agent khác đọc
được `SKILL.md`:

```bash
npx skills add trandat1114/Yugen-UI
```

Trang docs cũng có [`llms.txt`](https://trandat1114.github.io/Yugen-UI/llms.txt) và bản Markdown của mọi trang component.
Xem thêm ở trang [Dùng với AI](https://trandat1114.github.io/Yugen-UI/vi/concepts/ai).

### Next.js (App Router)

Bản build trên npm đã có `"use client";` ở đầu mỗi module component. Barrel gốc, `cn()`, các hàm brand ramp,
`readAppShellCookie()`, `yugenHtmlAttributes()` và `yugenThemeScript()` **không** có chỉ thị này, nên bạn import
component được từ Server Component và gọi các hàm này ở server (import từ `yugen-ui`).

- Cách A với Next.js dùng `@tailwindcss/postcss`; đặt hai dòng `@import` trong `app/globals.css`.
- Để tránh nháy theme ở lần vẽ đầu, ghi sẵn attribute lên `<html>` trong `app/layout.tsx`:
  `<html lang="vi" data-theme="light" data-brand="sakura" dir="ltr" suppressHydrationWarning>`.

### Nội dung gói

| Import | Nội dung |
|---|---|
| `yugen-ui` | Component, hook, `cn`, hàm brand ramp — ESM (`preserveModules`, tree-shake được) + `.d.ts` |
| `yugen-ui/<Folder>` | Một thư mục component (`yugen-ui/Button`, `yugen-ui/Chart`), thêm `yugen-ui/hooks`, `yugen-ui/AppShell/Sidebar`, `yugen-ui/messages-en`, `yugen-ui/messages-vi`; cùng file với gốc gói |
| `yugen-ui/dates` | Calendar, DatePicker, DateRangePicker, DateTimePicker và messages của chúng; cần `react-day-picker` |
| `yugen-ui/form` | `HookForm` và `standardSchemaResolver` (zod, valibot, arktype); cần `react-hook-form` |
| `yugen-ui/theme.css` | Nguồn theme Tailwind v4 (Cách A) |
| `yugen-ui/theme-core.css`, `yugen-ui/sources/<Folder>.css` | Cùng theme đó nhưng chỉ có CSS của component bạn dùng; `npx @yugen-ui/cli css` ghi sẵn các dòng import này |
| `yugen-ui/styles.css` | Stylesheet đã biên dịch (Cách B) |
| `yugen-ui/components.css` | `styles.css` không kèm reset toàn cục, cho trang có CSS không do bạn quản lý (CMS, widget) |
| `yugen-ui/tokens.css` | Token thô (chỉ biến CSS) |

Gói chỉ có ESM (`"type": "module"`) — mọi bundler hiện đại và Next.js đều hỗ trợ.

### Yugen Labs

Component Yugen Labs là thử nghiệm và nằm ngoài SemVer: API có thể đổi ở một bản minor, và trang Có gì mới ghi lại
thay đổi. Hiện gồm Sheet, Reasoning, PromptInput, ChatComposer, CallSurface, Transcript, VoiceAssistant, VoiceWave, Tour, NotificationCenter, Questionnaire, Trace, các chart (BarChart, LineChart, AreaChart, PieChart, DonutChart, RadarChart, RadialChart, ScatterChart, Heatmap, Sparkline, StatTile, zoom và brush), LoadingOverlay / useSpinDelay, các Skeleton preset, và chất liệu glass. Trang docs của chúng có ghi chú.
Component rời Labs khi đã có test, được một template dùng và API không cần đổi thêm.

### Trình duyệt hỗ trợ

Hai phiên bản mới nhất của Chrome / Edge (**111+**), Firefox (**128+**), Safari macOS / iOS (**16.4+**) — cùng mốc với
Tailwind CSS v4 (cascade layers, `@property`, `color-mix()`).

### Đóng góp

Rất hoan nghênh đóng góp — đọc [CONTRIBUTING.md](./CONTRIBUTING.md) và bộ quy tắc [Design.md](./Design.md), tuân thủ
[Quy tắc ứng xử](./CODE_OF_CONDUCT.md). Lỗ hổng bảo mật: xem [SECURITY.md](./SECURITY.md). Cam kết khả năng tiếp cận, những gì được kiểm thử và cách báo lỗi: [ACCESSIBILITY.md](./ACCESSIBILITY.md).

Phát hành (maintainer): [CONTRIBUTING.md › Phát hành](./CONTRIBUTING.md#phát-hành-maintainer).

Những người đã đóng góp: ảnh ở mục [Contributors](#contributors) phía trên và trang
[Người đóng góp](https://trandat1114.github.io/Yugen-UI/contributors?lang=vi); cách ghi công:
[CONTRIBUTING.md › Ghi tên người đóng góp](./CONTRIBUTING.md#ghi-tên-người-đóng-góp).

### Ghi công

Lấy cảm hứng từ Microsoft Fluent 2 và shadcn/ui. Không liên kết và không được Microsoft bảo trợ. Icon: Fluent System
Icons (MIT). Primitive hành vi: Radix UI, cmdk, React DayPicker. Props của Resizable theo react-resizable-panels.

### Giấy phép

[MIT](./LICENSE) © 2026 [trandat1114](https://github.com/trandat1114)
