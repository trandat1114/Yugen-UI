# Collapsible

Collapsible shows or hides a region with a toggle control, animating its height.

- Category: Layout
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/collapsible

A single block, unlike Accordion, which groups several items. Closed content is hidden from screen readers and from the Tab order. The animation uses grid-template-rows and turns off when reduced motion is on.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui";
```

## Do

- The button label says what will happen (“Show 3 more items”, “Collapse”).
- Use it for secondary content or extra details of a block.

## Don't

- Don't stack several Collapsibles as a list. Use Accordion.
- Don't hide the primary action in the collapsed area.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open / defaultOpen / onOpenChange` | `boolean / boolean / (open) => void` | — | Open state. |
| `disabled` | `boolean` | `false` | Disables the trigger. |
| `CollapsibleTrigger.asChild` | `boolean` | — | Uses your Button as the trigger (it receives data-state). |
| `CollapsibleContent.className` | `string` | — | Applies to the inner block; set padding / layout here. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Collapsible

```tsx
function CollapsibleDemo() {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-72">
      <ul className="flex flex-col gap-1 text-body1">
        <li className="rounded-medium bg-background-3 px-3 py-2">Q3 report.docx</li>
        <li className="rounded-medium bg-background-3 px-3 py-2">2027 plan.xlsx</li>
      </ul>
      <CollapsibleContent>
        <ul className="flex flex-col gap-1 pt-1 text-body1">
          <li className="rounded-medium bg-background-3 px-3 py-2">Meeting notes.docx</li>
          <li className="rounded-medium bg-background-3 px-3 py-2">Budget.xlsx</li>
          <li className="rounded-medium bg-background-3 px-3 py-2">Design.fig</li>
        </ul>
      </CollapsibleContent>
      <CollapsibleTrigger asChild>
        <Button
          appearance="transparent"
          className="mt-2"
          iconPosition="after"
          icon={<ChevronDown20Regular className={open ? "rotate-180" : undefined} />}
        >
          {open ? "Collapse" : "Show 3 more items"}
        </Button>
      </CollapsibleTrigger>
    </Collapsible>
  );
}
```

### Open by default, icon button

No state needed: the chevron rotates based on the trigger's data-state.

```tsx
<Collapsible defaultOpen className="w-80 rounded-medium bg-background-1 shadow-4">
  <div className="flex items-center justify-between gap-2 py-1 ps-3 pe-1">
    <span className="text-body1 font-semibold">Order #1024 details</span>
    <CollapsibleTrigger asChild>
      <Button
        appearance="subtle"
        size="small"
        aria-label="Collapse / expand"
        className="group/trigger"
        icon={<ChevronDown20Regular className="transition-transform duration-normal group-data-[state=open]/trigger:rotate-180" />}
      />
    </CollapsibleTrigger>
  </div>
  <CollapsibleContent className="flex flex-col gap-1 px-3 pb-3 text-body1 text-foreground-2">
    <span>2 × Mechanical keyboard — $258.00</span>
    <span>1 × Wireless mouse — $49.00</span>
    <span className="font-semibold text-foreground-1">Total: $307.00</span>
  </CollapsibleContent>
</Collapsible>
```
