# TeachingPopover

TeachingPopover introduces a new feature or walks people through steps, right next to the related element.

- Category: Surfaces & overlays
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/teachingpopover

Built on Popover (shadow-16, with an arrow). It has a Header (icon, small title and close button), a Body (optional illustration, title and content), a Footer (primary and secondary buttons) and a Carousel for several steps ("1/3", navigation dots, “Back” / “Next” / “Finish”). appearance="brand" fills this small surface with the brand color; focus="spotlight" dims the rest of the viewport so people can focus on the guide.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import {
  TeachingPopover, TeachingPopoverTrigger, TeachingPopoverSurface, TeachingPopoverHeader,
  TeachingPopoverBody, TeachingPopoverTitle, TeachingPopoverFooter, TeachingPopoverCarousel,
} from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import {
  TeachingPopover, TeachingPopoverTrigger, TeachingPopoverSurface, TeachingPopoverHeader,
  TeachingPopoverBody, TeachingPopoverTitle, TeachingPopoverFooter, TeachingPopoverCarousel,
} from "@/components/ui";
```

## Do

- Show only one TeachingPopover at a time, attached to the element it introduces.
- Keep the title short and the content to 1–2 sentences. Always offer a way to close it (the X button or the secondary button).
- Limit multi-step tours to 3–5 steps.
- Use focus="spotlight" for a step that needs attention; use the default Popover for non-blocking tips.

## Don't

- Don't use it for error messages or confirmations. Use MessageBar / Dialog.
- Don't open it again after people have dismissed it.
- Don't put forms or long content in the surface.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `TeachingPopover.appearance` | `"normal" \| "brand"` | `"normal"` | Applies to the surface, header and buttons. |
| `TeachingPopover.focus` | `"none" \| "spotlight"` | `"none"` | "spotlight" adds a viewport scrim and modal interaction; "none" keeps the page non-blocking. |
| `TeachingPopover.open / onOpenChange` | `boolean / (open) => void` | — | Controls visibility (Radix Popover). |
| `TeachingPopoverSurface.side / align / withArrow` | `Popover props` | `withArrow = true` | Surface position (320px wide). |
| `TeachingPopoverHeader.icon / dismissible` | `ReactNode / boolean` | `lightbulb / true` | Icon before the title; close button. |
| `TeachingPopoverBody.media` | `ReactNode` | — | Illustration above the content. |
| `TeachingPopoverFooter.primary / secondary` | `ReactNode` | — | Labels of the two buttons; the secondary button closes the popover. |
| `TeachingPopoverFooter.closeOnPrimary / orientation` | `boolean / "horizontal" \| "vertical"` | — | Closes the popover when the primary button is clicked; direction of the buttons. The old name layout is deprecated (removed in 1.0). |
| `TeachingPopoverCarousel.step / defaultStep / onStepChange` | `number` | — | Current step (starting at 0). |
| `TeachingPopoverCarousel.onFinish / *Label` | `() => void / string` | — | onFinish runs when “Finish” is clicked. nextLabel / previousLabel / finishLabel / dismissLabel replace “Next” / “Back” / “Finish” / “Not now”. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### TeachingPopover

```tsx
<TeachingPopover>
  <TeachingPopoverTrigger asChild>
    <Button appearance="primary">Show tip</Button>
  </TeachingPopoverTrigger>
  <TeachingPopoverSurface>
    <TeachingPopoverHeader>Tip</TeachingPopoverHeader>
    <TeachingPopoverBody>
      <TeachingPopoverTitle>Pin pages you use often</TeachingPopoverTitle>
      Select the pin icon to keep a page at the top of the sidebar.
    </TeachingPopoverBody>
    <TeachingPopoverFooter primary="Try it" secondary="Not now" closeOnPrimary />
  </TeachingPopoverSurface>
</TeachingPopover>
```

### Brand & illustration

appearance="brand" on TeachingPopover; media appears above the content.

```tsx
// illustration: any image URL (a generated SVG here).
<TeachingPopover appearance="brand">
  <TeachingPopoverTrigger asChild>
    <Button icon={<Sparkle16Regular />}>What's new</Button>
  </TeachingPopoverTrigger>
  <TeachingPopoverSurface>
    <TeachingPopoverHeader icon={<Sparkle16Regular />}>New</TeachingPopoverHeader>
    <TeachingPopoverBody media={<img src={illustration} alt="" />}>
      <TeachingPopoverTitle>Sakura theme</TeachingPopoverTitle>
      Change the brand and light/dark mode for any part of the UI with YugenProvider.
    </TeachingPopoverBody>
    <TeachingPopoverFooter primary="Explore" secondary="Skip" closeOnPrimary />
  </TeachingPopoverSurface>
</TeachingPopover>
```

### Spotlight guidance

focus="spotlight" dims the rest of the page and keeps interaction focused on the TeachingPopover; Escape or dismiss restores focus.

```tsx
<TeachingPopover focus="spotlight">
  <TeachingPopoverTrigger asChild>
    <Button appearance="primary">Start guided tip</Button>
  </TeachingPopoverTrigger>
  <TeachingPopoverSurface>
    <TeachingPopoverHeader>Focus mode</TeachingPopoverHeader>
    <TeachingPopoverBody>
      <TeachingPopoverTitle>Read this first</TeachingPopoverTitle>
      The rest of the page is dimmed until you finish or dismiss this tip.
    </TeachingPopoverBody>
    <TeachingPopoverFooter primary="Got it" secondary="Skip" closeOnPrimary />
  </TeachingPopoverSurface>
</TeachingPopover>
```

### Vertical footer

orientation="vertical" stacks the two buttons at full width, which suits long labels.

```tsx
<TeachingPopover>
  <TeachingPopoverTrigger asChild>
    <Button icon={<Bookmark20Regular />}>Save</Button>
  </TeachingPopoverTrigger>
  <TeachingPopoverSurface side="bottom" align="start">
    <TeachingPopoverHeader>Tip</TeachingPopoverHeader>
    <TeachingPopoverBody>
      <TeachingPopoverTitle>Collections</TeachingPopoverTitle>
      Saved items go to Collections and sync across your devices.
    </TeachingPopoverBody>
    <TeachingPopoverFooter orientation="vertical" primary="Open Collections" secondary="Got it" closeOnPrimary />
  </TeachingPopoverSurface>
</TeachingPopover>
```

### Multiple steps (Carousel)

Each child of TeachingPopoverCarousel is one step. The first step has “Not now”, the last one “Finish”.

```tsx
<TeachingPopover>
  <TeachingPopoverTrigger asChild>
    <Button appearance="primary">Start tour</Button>
  </TeachingPopoverTrigger>
  <TeachingPopoverSurface>
    <TeachingPopoverHeader>Get started</TeachingPopoverHeader>
    <TeachingPopoverCarousel>
      <TeachingPopoverBody>
        <TeachingPopoverTitle>Quick search</TeachingPopoverTitle>
        Type a component name in the search box at the top to jump straight to its page.
      </TeachingPopoverBody>
      <TeachingPopoverBody>
        <TeachingPopoverTitle>Switch themes</TeachingPopoverTitle>
        Pick Yugen, Web or Teams and light or dark mode right in the example frame.
      </TeachingPopoverBody>
      <TeachingPopoverBody>
        <TeachingPopoverTitle>Copy code</TeachingPopoverTitle>
        Every example has a button that shows its code, so you can copy the whole JSX block.
      </TeachingPopoverBody>
    </TeachingPopoverCarousel>
  </TeachingPopoverSurface>
</TeachingPopover>
```
