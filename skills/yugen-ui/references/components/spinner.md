# Spinner

Spinner shows that the system is working on a task of unknown duration.

- Category: Feedback
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/spinner

Use it while content loads or an action waits for a response. There are 8 sizes from 16 to 44px. The label can sit before, after, above or below the spinner, and the inverted appearance works on dark or brand backgrounds.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Spinner } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Spinner } from "@/components/ui";
```

## Do

- Place the Spinner close to the content that is loading.
- Add a short label that says what is happening when the wait is longer than a few seconds.
- Match the size to the container (small button → tiny, whole page → large).

## Don't

- Don't show several Spinners on one screen at the same time.
- Don't use it when the progress is known. Use ProgressBar.
- Don't use the inverted appearance on light backgrounds.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"extra-tiny" \| "tiny" \| "extra-small" \| "small" \| "medium" \| "large" \| "extra-large" \| "huge"` | `"medium"` | 16 / 20 / 24 / 28 / 32 / 36 / 40 / 44px. |
| `appearance` | `"primary" \| "inverted"` | `"primary"` | Color of the arc and track. |
| `label` | `ReactNode` | — | Label (linked through aria-labelledby). Without a label, the aria-label is “Loading”. |
| `labelPosition` | `"before" \| "after" \| "above" \| "below"` | `"after"` | Label position. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Spinner

```tsx
<Spinner label="Loading data…" />
```

### Size

extra-tiny 16 → huge 44px.

```tsx
<Spinner size="extra-tiny" />
<Spinner size="tiny" />
<Spinner size="extra-small" />
<Spinner size="small" />
<Spinner size="medium" />
<Spinner size="large" />
<Spinner size="extra-large" />
<Spinner size="huge" />
```

### Label position

before, after (default), above, below.

```tsx
<Spinner size="small" label="Before" labelPosition="before" />
<Spinner size="small" label="After" labelPosition="after" />
<Spinner size="small" label="Above" labelPosition="above" />
<Spinner size="small" label="Below" labelPosition="below" />
```

### Inverted

For brand or dark backgrounds.

```tsx
<div className="flex items-center rounded-medium bg-brand-background px-4 py-3">
  <Spinner appearance="inverted" size="tiny" label="Sending…" />
</div>
```
