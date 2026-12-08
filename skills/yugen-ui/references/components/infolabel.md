# InfoLabel

InfoLabel is a label with a small info button that opens a Popover with extra guidance for a field.

- Category: Feedback
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/infolabel

Use it when a field needs a short explanation but a permanent hint would take too much space. The (i) button opens a Popover on click or on Enter / Space; the icon switches to its filled form on hover and while the Popover is open.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { InfoLabel } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { InfoLabel } from "@/components/ui";
```

## Do

- Keep the Popover content short (1–3 sentences). It should add to the label, not repeat it.
- Use htmlFor so the label stays linked to the input.

## Don't

- Don't put information people must read to fill in the field in the Popover. Use hint.
- Don't put a form or several actions in info.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `info` | `ReactNode` | — | Popover content. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Font size of the label and button. |
| `weight` | `"regular" \| "semibold"` | `"regular"` | Label font weight. |
| `required / disabled` | `boolean` | — | Red *; disabled text. |
| `infoButtonLabel` | `string` | `"Information"` | aria-label of the (i) button. |
| `htmlFor, …` | `LabelHTMLAttributes` | — | Passed to the <label> element. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### InfoLabel

```tsx
<div className="flex w-72 flex-col gap-1">
  <InfoLabel htmlFor="infolabel-email" info="We use this email to reset your password and send security alerts.">
    Recovery email
  </InfoLabel>
  <Input id="infolabel-email" type="email" placeholder="name@company.dev" />
</div>
```

### Size & weight

small, medium (default), large; weight regular / semibold.

```tsx
<InfoLabel size="small" info="Small label.">Small</InfoLabel>
<InfoLabel info="Medium label (default).">Medium</InfoLabel>
<InfoLabel size="large" weight="semibold" info="Large label, semibold.">Large semibold</InfoLabel>
```

### Required & content with a link

info accepts a ReactNode, so it can contain a link.

```tsx
<InfoLabel
  required
  info={
    <>
      A tax ID has 9 digits, without dashes.{" "}
      <a href="#/components/infolabel" className="text-link underline hover:text-link-hover">
        Learn more
      </a>
    </>
  }
>
  Tax ID
</InfoLabel>
```
