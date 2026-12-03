# SplitButton

SplitButton offers several related actions: the main button runs the primary one, the rest live in a menu.

- Category: Actions
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/splitbutton

The primary action is not repeated in the menu. Use SplitButton when there is a clear default choice and a few less common variants.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { SplitButton, MenuItem } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { SplitButton, MenuItem } from "@/components/ui";
```

## Do

- The main button runs the most common choice.
- The menu holds 2–5 variants of the same action.

## Don't

- Don't repeat the primary action in the menu.
- Don't use it when the options are equally important. Use a regular Menu.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `appearance` | `"primary" \| "secondary" \| "outline" \| "subtle"` | `"secondary"` | Applies to both halves. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Size. |
| `menu` | `ReactNode` | — | MenuItem / MenuItemRadio / MenuDivider. |
| `menuLabel` | `string` | `"More options"` | aria-label for the button that opens the menu. |
| `icon, onClick, disabled…` | `ButtonProps` | — | Passed to the main button. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### SplitButton

```tsx
<SplitButton
  appearance="primary"
  icon={<Send20Regular className="rtl:-scale-x-100" />}
  menu={
    <>
      <MenuItem>Schedule send</MenuItem>
      <MenuItem>Send a draft to me</MenuItem>
    </>
  }
>
  Send
</SplitButton>
```

### Appearance

primary, secondary (default), outline, subtle.

```tsx
<SplitButton appearance="primary" menu={<MenuItem>Option</MenuItem>}>Primary</SplitButton>
<SplitButton menu={<MenuItem>Option</MenuItem>}>Secondary</SplitButton>
<SplitButton appearance="outline" menu={<MenuItem>Option</MenuItem>}>Outline</SplitButton>
<SplitButton appearance="subtle" menu={<MenuItem>Option</MenuItem>}>Subtle</SplitButton>
```

### Size

small, medium, large.

```tsx
<SplitButton size="small" menu={<MenuItem>Option</MenuItem>}>Small</SplitButton>
<SplitButton size="medium" menu={<MenuItem>Option</MenuItem>}>Medium</SplitButton>
<SplitButton size="large" appearance="primary" menu={<MenuItem>Option</MenuItem>}>Large</SplitButton>
```
