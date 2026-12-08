# Text

Text renders type on the Fluent 2 type ramp, with presets for every role from Display to Caption2.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/text

size 100–1000 maps directly to the fontSizeBase/Hero tokens and their line heights; text at 20px or larger uses the Display font. Prefer the presets (Title3, Body1…) to stay consistent.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  Text, Display, LargeTitle, Title1, Title2, Title3, Subtitle1, Subtitle2,
  Body1, Body1Strong, Body2, Caption1, Caption1Strong, Caption2,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  Text, Display, LargeTitle, Title1, Title2, Title3, Subtitle1, Subtitle2,
  Body1, Body1Strong, Body2, Caption1, Caption1Strong, Caption2,
} from "@/components/ui";
```

## Do

- Pick presets by role (Title3 for section headings, Body1 for UI text).
- Set `as` to the right element (h1–h6, p) so screen readers understand the structure.
- Use foreground-2/3 for secondary text instead of changing the font size.

## Don't

- Don't use font sizes outside the type ramp (text-[15px]).
- Don't use Display / LargeTitle inside controls or tables.
- Don't make a whole paragraph bold. Keep bold for emphasis.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `100 \| 200 \| 300 \| 400 \| 500 \| 600 \| 700 \| 800 \| 900 \| 1000` | `300` | Type ramp step (10 → 68px). |
| `weight` | `"regular" \| "medium" \| "semibold" \| "bold"` | `"regular"` | Font weight. |
| `font` | `"base" \| "monospace" \| "numeric"` | `"base"` | Font family; numeric uses tabular figures. |
| `align` | `"start" \| "center" \| "end" \| "justify"` | `"start"` | Text alignment. |
| `italic / underline / strikethrough` | `boolean` | `false` | Text formatting. |
| `truncate / wrap / block` | `boolean` | `false / true / false` | Truncation, wrapping, block display. |
| `as` | `"span" \| "p" \| "h1"…"h6" \| "pre" \| "code" \| "strong" \| "em" \| "label"…` | `"span"` | HTML element to render. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Text

```tsx
<div className="flex max-w-xl flex-col gap-2">
  <Caption1Strong className="text-brand-foreground-1">Typography</Caption1Strong>
  <Display>Aa Bb</Display>
  <Title3>Clear type, steady rhythm</Title3>
  <Body2 className="text-foreground-2">
    Text and its presets map straight to the Fluent 2 type ramp, so size, line height and weight stay in sync.
  </Body2>
</div>
```

### Preset

Each preset is one step of the type ramp with its standard weight.

```tsx
<div className="flex flex-col gap-1">
  <LargeTitle>Large title</LargeTitle>
  <Title1>Title 1</Title1>
  <Title2>Title 2</Title2>
  <Title3>Title 3</Title3>
  <Subtitle1>Subtitle 1</Subtitle1>
  <Subtitle2>Subtitle 2</Subtitle2>
  <Body2>Body 2</Body2>
  <Body1Strong>Body 1 strong</Body1Strong>
  <Body1>Body 1</Body1>
  <Caption1Strong>Caption 1 strong</Caption1Strong>
  <Caption1>Caption 1</Caption1>
  <Caption2>Caption 2</Caption2>
</div>
```

### Size & weight

size 100–1000; weight regular, medium, semibold, bold.

```tsx
<div className="flex flex-col gap-1">
  <Text size={500} weight="regular">size 500 · regular</Text>
  <Text size={500} weight="medium">size 500 · medium</Text>
  <Text size={500} weight="semibold">size 500 · semibold</Text>
  <Text size={500} weight="bold">size 500 · bold</Text>
  <Text size={200}>size 200 · regular</Text>
</div>
```

### Formatting & font

italic, underline, strikethrough; font base, monospace, numeric.

```tsx
<div className="flex flex-col gap-1">
  <Text italic>Italic text</Text>
  <Text underline>Underlined text</Text>
  <Text strikethrough>Strikethrough text</Text>
  <Text underline strikethrough>Underline and strikethrough</Text>
  <Text font="monospace">npm install @fluentui/react-icons</Text>
  <Text font="numeric">$1,234,567.89</Text>
</div>
```

### Truncate, alignment & as

truncate needs wrap={false} and block; as changes the HTML element without changing the style.

```tsx
<div className="flex w-56 flex-col gap-2">
  <Text block truncate wrap={false}>
    This long line of text is cut off with an ellipsis when it runs out of room
  </Text>
  <Text block>Long text wraps naturally inside its container by default.</Text>
  <Text as="h3" size={400} weight="semibold" block>
    Heading rendered as h3
  </Text>
  <Text as="p" block align="end" className="text-foreground-3">
    Aligned to the end (align="end")
  </Text>
</div>
```
