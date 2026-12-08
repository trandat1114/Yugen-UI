# Card

Card is a surface that groups information and actions about a single subject.

- Category: Surfaces & overlays
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/card

Card uses elevation (shadow4) rather than a border to separate itself from the background. Compose it from CardHeader, CardPreview, CardContent and CardFooter.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Card, CardHeader, CardPreview, CardContent, CardFooter } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Card, CardHeader, CardPreview, CardContent, CardFooter } from "@/components/ui";
```

## Do

- Keep each Card to a single topic.
- Use outline when the Card sits on a surface that already has color or elevation.

## Don't

- Don't nest a Card inside a Card.
- Don't put more than 2 Buttons in CardFooter.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `appearance` | `"filled" \| "filled-alternative" \| "outline" \| "subtle"` | `"filled"` | Surface style. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Padding and gap 8 / 12 / 16px. |
| `interactive` | `boolean` | `false` | Enables the hover and pressed states. |
| `CardHeader.image / header / description / action` | `ReactNode` | — | Header slots. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Card

```tsx
<Card className="w-80">
  <CardHeader
    image={<Avatar name="Priya Patel" color="colorful" />}
    header="Priya Patel shared a file"
    description="5 minutes ago"
    action={<Button appearance="transparent" icon={<MoreHorizontal20Regular />} aria-label="More" />}
  />
  <CardContent>Q4 product launch plan. Please review and share feedback by Friday.</CardContent>
  <CardFooter>
    <Button appearance="primary" icon={<Share20Regular />}>Open</Button>
    <Button>Dismiss</Button>
  </CardFooter>
</Card>
```

### Appearance

filled (default), filled-alternative, outline, subtle.

```tsx
<Card className="w-36"><CardContent>Filled</CardContent></Card>
<Card appearance="filled-alternative" className="w-36"><CardContent>Filled alt</CardContent></Card>
<Card appearance="outline" className="w-36"><CardContent>Outline</CardContent></Card>
<Card appearance="subtle" className="w-36"><CardContent>Subtle</CardContent></Card>
```

### Interactive

A clickable Card: elevation increases on hover. Wrap the content in an <a> or <button> for correct semantics.

```tsx
<Card interactive className="relative w-64">
  <CardHeader
    image={<Avatar name="Reports" shape="square" color="brand" />}
    header={
      <a href="#reports" className="after:absolute after:inset-0 after:rounded-[inherit]">
        Revenue report
      </a>
    }
    description="Updated yesterday"
  />
</Card>
```

### With preview

CardPreview runs edge to edge across the Card to show an image or thumbnail.

```tsx
<Card className="w-64">
  <CardPreview>
    <div className="h-28 bg-brand-background-2" />
  </CardPreview>
  <CardHeader header="Design system" description="Figma · 12 pages" />
</Card>
```
