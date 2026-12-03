# BentoGrid

BentoGrid arranges content cells of different sizes in a responsive grid while preserving a predictable reading order.

- Category: Layout
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/bentogrid

A CSS-first responsive grid for composing content cells with different sizes while preserving a predictable reading order. BentoGridItem supports a header, title, description, media, icon, action and link-card slots; colSpan and rowSpan accept a number or breakpoint object. The demos use generated SVG placeholders with no network dependency, keep copy short for scanning and allow long text to wrap. When a card is a link, do not put another interactive control inside it.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { BentoGrid, BentoGridItem } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { BentoGrid, BentoGridItem } from "@/components/ui";
```

## Do

- Put important content first in the DOM; spans only change the visual layout.
- Use a link card for one primary action, or an action cell for multiple controls.
- Keep the number of cells reasonable; use a regular Grid or List when content must be scanned quickly.
- Use a placeholder with an appropriate alt; decorative images should use alt="".
- Keep titles and descriptions short so cells grow with their content instead of clipping text.

## Don't

- Do not put another link in the title or children of a link card; put extra buttons in action.
- Do not use spans to change reading order on mobile.
- Do not attach a listener or ResizeObserver to every cell to measure layout; use breakpoints="container" when the grid sits in a narrow box.
- Do not use Bento for long lists people scan quickly (tables, search results): use List or Table.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `BentoGrid.columns` | `BentoResponsive` | `{ base: 1, sm: 2, lg: 4 }` | Number of columns at each breakpoint (1–6). |
| `BentoGrid.gap` | `"small" \| "medium" \| "large"` | `"medium"` | Spacing between cells: small, medium or large. |
| `BentoGrid.breakpoints` | `"viewport" \| "container"` | `"viewport"` | Breakpoints from the screen, or from the width of the grid's container (container query). |
| `BentoGridItem.colSpan / rowSpan` | `BentoResponsive` | `1` | Number of tracks occupied at each breakpoint (1–6). |
| `BentoGridItem.title / titleAs` | `ReactNode / heading` | `titleAs="h3"` | Title content and heading element; titleAs defaults to h3. |
| `BentoGridItem.header / description / media / icon / action` | `ReactNode` | — | A visual header at the top of the cell plus optional content slots. |
| `BentoGridItem.href / target / rel` | `string` | — | Link card: the title becomes the link, its click area covers the whole item and the description is read with it. An action stays clickable and outside the link. Needs a title. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### BentoGrid

```tsx
<BentoGrid columns={{ base: 1, sm: 2, lg: 4 }}>
  <BentoGridItem
    colSpan={{ base: 1, lg: 2 }}
    rowSpan={{ base: 1, lg: 2 }}
    header={<img src={scenery[0].src} alt="" loading="lazy" decoding="async" />}
    title="Overview"
    description="Primary tile"
  />
  <BentoGridItem title="Usage" description="82%" />
  <BentoGridItem title="Users" description="12.4K" />
</BentoGrid>
```

### Asymmetric header & content

Let a large cell carry the primary story while supporting cells fill the same grid without changing reading order.

```tsx
<BentoGrid columns={{ base: 1, md: 3 }}>
  <BentoGridItem
    colSpan={{ base: 1, md: 2 }}
    rowSpan={{ base: 1, md: 2 }}
    header={<img src={scenery[1].src} alt="" loading="lazy" decoding="async" />}
    title="Generate"
    description="Primary story"
  />
  <BentoGridItem title="Review" description="24 notes" />
  <BentoGridItem title="Tone" description="82% positive" />
</BentoGrid>
```

### Two-column grid

Use columns={{ base: 1, md: 2 }} when the content should scan evenly instead of using an asymmetric composition.

```tsx
<BentoGrid columns={{ base: 1, md: 2 }}>
  <BentoGridItem header={<img src={scenery[2].src} alt="" />} title="Dawn" description="New ideas" />
  <BentoGridItem header={<img src={scenery[3].src} alt="" />} title="Digital" description="More reach" />
  <BentoGridItem header={<img src={scenery[4].src} alt="" />} title="Design" description="Clear defaults" />
  <BentoGridItem title="Learn" description="Keep going" />
</BentoGrid>
```

### Link cards & action cells

Use a link card for one primary action; use an action cell with its own button when several actions are needed.

```tsx
<BentoGrid columns={{ base: 1, md: 3 }}>
  <BentoGridItem href="/reports" title="Reports" description="Open" />
  <BentoGridItem title="Settings" description="Manage" action={<Button>Open</Button>} />
</BentoGrid>
```

### Images & responsive spans

Pass an image directly, provide an appropriate alt, and keep the mobile span small.

```tsx
<BentoGrid columns={{ base: 1, sm: 2, lg: 4 }}>
  <BentoGridItem
    colSpan={{ base: 1, lg: 3 }}
    header={<img src={scenery[0].src} alt="" />}
    title="Start"
    description="No overflow"
  />
</BentoGrid>
```

### Metric cells

The big number goes in children and the title says what it is; gap="small" suits dense dashboards.

```tsx
<BentoGrid columns={{ base: 1, sm: 2, lg: 4 }} gap="small">
  <BentoGridItem colSpan={{ base: 1, sm: 2 }} title="Monthly revenue" description="Up 12% from October">
    <p className="text-title1 font-semibold text-foreground-1 tabular-nums">$48,210</p>
  </BentoGridItem>
  <BentoGridItem title="Active users">
    <p className="text-title2 font-semibold text-foreground-1 tabular-nums">12,431</p>
  </BentoGridItem>
  <BentoGridItem title="Churn">
    <p className="text-title2 font-semibold text-foreground-1 tabular-nums">1.8%</p>
  </BentoGridItem>
</BentoGrid>
```

### In a narrow container

breakpoints="container": the column count follows the width of the grid's own container (a panel, a card) instead of the screen.

```tsx
<div className="w-full max-w-sm rounded-xlarge border border-stroke-2 p-3">
  <BentoGrid breakpoints="container" columns={{ base: 1, sm: 2 }} gap="small">
    <BentoGridItem title="Inbox" description="3 new" />
    <BentoGridItem title="Tasks" description="5 due today" />
    <BentoGridItem colSpan={{ base: 1, sm: 2 }} title="Calendar" description="Next: design review at 2 pm" />
  </BentoGrid>
</div>
```

### From a hand-made grid

Replace a grid div with Cards by BentoGrid: spans per breakpoint, headings and link cards come built in.

```tsx
// Before: a hand-made grid with Card and column classes (md:col-span-2 on the wide card).

// After: spans per breakpoint, heading levels and link cards come with the item.
<BentoGrid columns={{ base: 1, md: 3 }}>
  <BentoGridItem colSpan={{ base: 1, md: 2 }} title="Getting started" description="Install and import your first component." href="#start" />
  <BentoGridItem title="Themes" description="Light, dark and high contrast." href="#themes" />
</BentoGrid>
```
