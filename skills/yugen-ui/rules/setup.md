# Setup

## Package mode

```bash
npm i yugen-ui
```

CSS, with Tailwind CSS v4 (Vite: `src/index.css`, Next.js: `app/globals.css`):

```css
@import "tailwindcss";
@import "yugen-ui/theme.css";
```

Without Tailwind, import the precompiled CSS once instead:

```tsx
import "yugen-ui/styles.css";
```

`npx @yugen-ui/cli@latest css` writes `yugen-ui.css` with only the CSS of the components the code imports (package mode,
optional). `npx @yugen-ui/cli@latest init` does all of this and prints the provider code.

## Source mode

```bash
npx @yugen-ui/cli@latest init --mode source
npx @yugen-ui/cli@latest add button dialog data-grid
```

Files land in `src/components/ui/<Name>/<Name>.tsx` with an `index.ts` barrel; import from the barrel
(`@/components/ui`). The CLI copies dependencies between components and installs missing npm packages. To pick up a
new version: `diff` shows what changed, `update` applies it.

## Provider

One `YugenProvider` at the root, with `<Toaster />` inside it:

```tsx
// src/main.tsx (Vite)
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster, YugenProvider } from "yugen-ui";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <YugenProvider applyToDocument>
      <Toaster />
      <App />
    </YugenProvider>
  </StrictMode>,
);
```

Props: `theme` (`"light" | "dark" | "high-contrast"`), `brand` (`"sakura" | "web" | "teams"` or a custom one), `dir`
(`"ltr" | "rtl"`), `locale` (Intl, for example `"vi-VN"`), `messages` (built-in strings), `density`
(`"compact" | "default" | "comfortable"`), `defaults` (default props per component). `applyToDocument` puts
`data-theme`, `data-brand` and `dir` on `<html>`. A nested provider can switch the theme for one part of the page.

Incorrect:

```tsx
<YugenProvider withToaster>{children}</YugenProvider> // withToaster is deprecated, removed in 1.0
```

Correct:

```tsx
<YugenProvider applyToDocument>
  <Toaster />
  {children}
</YugenProvider>
```

## Next.js App Router

- The provider goes in a client component (`app/providers.tsx` with `"use client"`), rendered by the root layout.
- Server Components can render Yugen components with serializable props. Anything that passes a function (`onClick`,
  render props, `toast()`) lives in a `"use client"` file.
- To avoid a theme flash, render `yugenThemeScript()` in `<head>` and spread `yugenHtmlAttributes()` on `<html>`; both are
  safe to import in a Server Component.
- Package mode: add `experimental: { optimizePackageImports: ["yugen-ui"] }` to `next.config.ts`.
- Source mode: the CLI and the shadcn registry add `"use client"` to the copied files.

## Icons

Components bring their own icons. For icons you pass in (`icon` props, buttons, menu items), install
`@fluentui/react-icons` and use the 20 px regular set (`Delete20Regular`, `Add20Regular`) for the Fluent look. Other SVG
icon sets also work: icon slots size any SVG with CSS. Mirror directional icons in RTL with `className="rtl:-scale-x-100"`.
