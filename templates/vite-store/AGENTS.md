# Notes for coding agents

This app is built with [Yugen UI](https://trandat1114.github.io/Yugen-UI/), a React component library with the Fluent 2
design language on Tailwind CSS v4. It uses the npm package (package mode).

- Import components from `yugen-ui`; `HookForm` from `yugen-ui/form`, date pickers from `yugen-ui/dates`. There is no
  `@/components/ui` folder: do not create one or copy component source into the app.
- Check the component list before writing UI: https://trandat1114.github.io/Yugen-UI/llms.txt. One component's
  reference as Markdown: `npx @yugen-ui/cli@latest docs <component>`.
- Use theme tokens (`bg-background-1`, `text-foreground-3`, `border-stroke-2`, `text-body1`, `rounded-medium`).
  Tailwind's colors, text sizes, radii and shadows are not defined, and `dark:` color overrides are not needed.
- Change the look with props (`appearance`, `size`, `color`, `intent`); `className` is for layout.
- `src/yugen-ui.css` holds only the CSS of the components the code imports.
  The `yugenCss()` plugin in `vite.config.ts` rewrites it when the imports change; do not edit it by hand.
- For the full rules and a code checker, install the agent skill: `npx skills add trandat1114/Yugen-UI`.
