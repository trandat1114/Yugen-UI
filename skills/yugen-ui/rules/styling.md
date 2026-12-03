# Styling

Yugen UI resets Tailwind's default colors, text sizes, radii and shadows and replaces them with theme tokens: `bg-white`,
`text-gray-500`, `text-sm`, `rounded-lg` and `shadow-md` generate nothing. The tokens change with `data-theme` (light,
dark, high contrast) and `data-brand`, so code that uses them works in every theme with no extra classes.
`bg-transparent` and `currentColor` still work.

## Colors: tokens only

| Purpose | Classes |
| --- | --- |
| Neutral surfaces | `bg-background-1` (default: cards, dialogs, inputs); `bg-background-2` … `bg-background-6` for layers behind or beside it (a page behind cards, a sidebar); hover / pressed: `bg-background-1-hover`, `bg-background-1-pressed` |
| Text, from strongest to weakest | `text-foreground-1` … `text-foreground-4`, `text-foreground-disabled` |
| Borders | `border-stroke-1` (default), `border-stroke-2` (subtle), `border-stroke-3`, `border-stroke-accessible` |
| Brand | `bg-brand-background`, `bg-brand-background-2`, `text-brand-foreground-1`, `text-foreground-on-brand`, `border-brand-stroke` |
| Status | `bg-danger-background-1`, `text-danger-foreground-1`, `border-danger-border-1`; same for `success` and `warning` |
| Links | `text-link`, `hover:text-link-hover` |
| Avatar / tag accents | `bg-cranberry-bg text-cranberry-fg`, `marigold`, `teal`, `lavender`, `forest`, `steel` |

Incorrect (these classes do not exist, nothing is generated):

```tsx
<div className="rounded-lg border border-gray-200 bg-white p-4 text-gray-600 dark:bg-zinc-900 dark:text-zinc-300">
```

Correct:

```tsx
<div className="rounded-large border border-stroke-2 bg-background-1 p-4 text-foreground-2">
```

For a status message, prefer the component over hand-made colors: `MessageBar intent="warning"`, `Badge color="danger"`.

## Dark mode and high contrast

No `dark:` color variants. Tokens switch with `data-theme` on `<html>` (or on any element, for a nested theme), set by
`YugenProvider theme`. Test in `high-contrast` too: it relies on the same tokens.

## Type ramp

Text sizes come with their line height: `text-caption2`, `text-caption1`, `text-body1` (default UI text), `text-body2`,
`text-subtitle2`, `text-subtitle1`, `text-title3`, `text-title2`, `text-title1`, `text-large-title`, `text-display`.
Weight with `font-semibold` / `font-bold`.

Incorrect:

```tsx
<h2 className="text-xl font-semibold leading-7">Billing</h2>
<p className="text-sm text-muted-foreground">Manage your plan.</p>
```

Correct:

```tsx
<h2 className="text-title3 font-semibold text-foreground-1">Billing</h2>
<p className="text-body1 text-foreground-3">Manage your plan.</p>
```

## Radius, shadow, motion

- Radius: `rounded-none`, `rounded-small`, `rounded-medium` (controls), `rounded-large` (cards), `rounded-xlarge`,
  `rounded-2xlarge` … `rounded-4xlarge`, `rounded-circular`.
- Elevation: `shadow-2`, `shadow-4`, `shadow-8`, `shadow-16`, `shadow-28`, `shadow-64`.
- Easing: `ease-easy-ease`, `ease-decelerate-mid`, `ease-accelerate-mid` and the `-max` variants.

## Spacing and layout

- Spacing uses Tailwind's numeric 4 px scale (`p-3`, `gap-4`). The upper-case aliases (`p-M`) are deprecated.
- Space children with `flex` / `grid` and `gap-*`, not `space-x-*` / `space-y-*` or margins on every child.
- Use logical properties so RTL works: `ms-*` / `me-*`, `ps-*` / `pe-*`, `start-*` / `end-*`, `text-start`.
- `size-*` when width and height are equal; `truncate` for one-line overflow.

## className on components

`className` positions a component (width, margin, grid placement). It does not restyle it: colors, borders, radius and
typography come from props.

Incorrect:

```tsx
<Button className="bg-red-600 text-white hover:bg-red-700">Delete</Button>
<Badge className="bg-green-100 text-green-800">Paid</Badge>
```

Correct:

```tsx
<Button appearance="danger">Delete</Button>
<Badge appearance="tint" color="success">Paid</Badge>
```

When a variant really is missing, build it once with `cva` and `cn` on top of the component, using tokens.

## cn()

Merge classes with `cn()` (package mode: `import { cn } from "yugen-ui"`, source mode: `@/lib/cn`). It resolves
conflicts between Yugen's own classes and yours, which a template string does not.

```tsx
<Card className={cn("w-full", selected && "border-brand-stroke")} />
```
