# Accordion

Accordion organizes content into expandable / collapsible sections to reduce information overload.

- Category: Layout
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/accordion

Open one item at a time (type="single", optionally collapsible) or several (type="multiple"). There are three appearances: flush (continuous, default), separated (each item is a card with an 8px radius and shadow-2) and outline (one shared border with dividers between items). A header can have an icon and a description line. An Accordion nested in a panel inherits its parent's size and shows a vertical guide line for the hierarchy. Panels animate their height and respect reduced motion.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Accordion, AccordionItem, AccordionHeader, AccordionPanel } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Accordion, AccordionItem, AccordionHeader, AccordionPanel } from "@/components/ui";
```

## Do

- Keep titles short and clear about what's inside; use description for a one-line summary.
- Use separated for settings or FAQ pages that stand out from the background; use outline when the Accordion sits on a surface of the same color.
- Open the most important item by default (defaultValue); use type="multiple" when people need to compare items.

## Don't

- Don't hide information people must read in a collapsed item.
- Don't nest more than 2 levels. For deeper hierarchies, use Tree.
- Don't mix appearances in one group of items.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `"single" \| "multiple"` | — | One or several items open at a time (required). |
| `collapsible` | `boolean` | `false` | type="single": lets people close the open item. |
| `value / defaultValue / onValueChange` | `string \| string[]` | — | Open item(s). |
| `appearance` | `"flush" \| "separated" \| "outline"` | `"flush"` | Continuous · separate cards (rounded-xlarge, shadow-2) · border with dividers. |
| `size` | `"small" \| "medium" \| "large" \| "extra-large"` | `"medium"` | Header size; a nested Accordion follows its parent by default. |
| `expandIconPosition` | `"start" \| "end"` | `"start"` | Chevron position; a nested Accordion follows its parent by default. |
| `AccordionItem.value / disabled` | `string / boolean` | — | Item identifier; disables the item. |
| `AccordionHeader.icon` | `ReactNode` | — | Size 20 icon before the title. |
| `AccordionHeader.description` | `ReactNode` | — | Secondary line (caption) under the title; part of the button's accessible name (matches the visible text, WCAG 2.5.3). |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Accordion

```tsx
<Accordion type="single" collapsible defaultValue="1" className="w-full max-w-96">
  <AccordionItem value="1">
    <AccordionHeader>What is Yugen UI?</AccordionHeader>
    <AccordionPanel>A React + Tailwind CSS v4 component library that follows the Microsoft Fluent 2 design language.</AccordionPanel>
  </AccordionItem>
  <AccordionItem value="2">
    <AccordionHeader>Does it support dark mode?</AccordionHeader>
    <AccordionPanel>Yes. Every color comes from a token and follows the data-theme attribute.</AccordionPanel>
  </AccordionItem>
  <AccordionItem value="3">
    <AccordionHeader>How do I change the brand color?</AccordionHeader>
    <AccordionPanel>Set data-brand="teams" (or your own brand) on the root element.</AccordionPanel>
  </AccordionItem>
</Accordion>
```

### Separated: cards with icon & description

appearance="separated": each item is a card; description is a secondary line under the title (read right after the title, as part of the button's name).

```tsx
<Accordion type="single" collapsible appearance="separated" defaultValue="account" className="w-full max-w-96">
  <AccordionItem value="account">
    <AccordionHeader icon={<Person20Regular />} description="Display name, photo, language">
      Account
    </AccordionHeader>
    <AccordionPanel>Changes apply to every signed-in device.</AccordionPanel>
  </AccordionItem>
  <AccordionItem value="security">
    <AccordionHeader icon={<ShieldLock20Regular />} description="Password, two-step verification">
      Security
    </AccordionHeader>
    <AccordionPanel>Turn on two-step verification so your account stays safe even if your password leaks.</AccordionPanel>
  </AccordionItem>
  <AccordionItem value="billing">
    <AccordionHeader icon={<Payment20Regular />} description="Payment methods, invoices">
      Billing
    </AccordionHeader>
    <AccordionPanel>Invoices are emailed on the 1st of every month.</AccordionPanel>
  </AccordionItem>
</Accordion>
```

### Outline, multiple items & chevron at the end

appearance="outline": one shared border with stroke-2 dividers; type="multiple", expandIconPosition="end", a disabled item.

```tsx
<Accordion type="multiple" appearance="outline" expandIconPosition="end" defaultValue={["shipping"]} className="w-full max-w-96">
  <AccordionItem value="shipping">
    <AccordionHeader icon={<Mail20Regular />}>Shipping</AccordionHeader>
    <AccordionPanel>Free on orders over $50.00; arrives in 2–4 days.</AccordionPanel>
  </AccordionItem>
  <AccordionItem value="returns">
    <AccordionHeader icon={<ShieldLock20Regular />}>Returns</AccordionHeader>
    <AccordionPanel>Return within 30 days with the tags and receipt.</AccordionPanel>
  </AccordionItem>
  <AccordionItem value="invoice" disabled>
    <AccordionHeader icon={<Payment20Regular />}>VAT invoices (coming soon)</AccordionHeader>
    <AccordionPanel>This feature is in progress.</AccordionPanel>
  </AccordionItem>
</Accordion>
```

### Nested

An Accordion inside an AccordionPanel inherits the parent's size / expandIconPosition and has a vertical guide line along the start edge.

```tsx
<Accordion type="single" collapsible appearance="outline" defaultValue="docs" className="w-full max-w-96">
  <AccordionItem value="docs">
    <AccordionHeader>Docs</AccordionHeader>
    <AccordionPanel>
      <Accordion type="single" collapsible defaultValue="start">
        <AccordionItem value="start">
          <AccordionHeader>Get started</AccordionHeader>
          <AccordionPanel>Installation, YugenProvider and your first component.</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="theming">
          <AccordionHeader>Theming</AccordionHeader>
          <AccordionPanel>Theme, brand and text direction.</AccordionPanel>
        </AccordionItem>
      </Accordion>
    </AccordionPanel>
  </AccordionItem>
  <AccordionItem value="blocks">
    <AccordionHeader>Blocks</AccordionHeader>
    <AccordionPanel>Ready-made layouts you can copy as whole files.</AccordionPanel>
  </AccordionItem>
</Accordion>
```

### Size

small, medium (default), large, extra-large.

```tsx
<div className="flex w-full max-w-96 flex-col">
  <Accordion type="single" collapsible size="small">
    <AccordionItem value="s">
      <AccordionHeader>Small</AccordionHeader>
      <AccordionPanel>Small panel content.</AccordionPanel>
    </AccordionItem>
  </Accordion>
  <Accordion type="single" collapsible>
    <AccordionItem value="m">
      <AccordionHeader>Medium</AccordionHeader>
      <AccordionPanel>Medium panel content.</AccordionPanel>
    </AccordionItem>
  </Accordion>
  <Accordion type="single" collapsible size="large">
    <AccordionItem value="l">
      <AccordionHeader>Large</AccordionHeader>
      <AccordionPanel>Large panel content.</AccordionPanel>
    </AccordionItem>
  </Accordion>
  <Accordion type="single" collapsible size="extra-large">
    <AccordionItem value="xl">
      <AccordionHeader>Extra large</AccordionHeader>
      <AccordionPanel>Extra-large panel content.</AccordionPanel>
    </AccordionItem>
  </Accordion>
</div>
```
