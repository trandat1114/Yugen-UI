# Resizable

Resizable splits an area into panels people drag to resize or collapse / expand, horizontally or vertically.

- Category: Layout
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/resizable

Yugen's own splitter, with the props of react-resizable-panels v4. A defaultSize / minSize string such as “30%” is a percentage; a number is pixels. The thin stroke-2 divider turns brand-colored on hover / drag. Keyboard, with the divider focused: the arrows resize by 5%, Home / End go to the limits, Enter collapses / expands, F6 moves to the next divider. Double-clicking a divider resets the panel to defaultSize. persistKey saves the layout to localStorage. In RTL, horizontal groups run right → left; dragging and the arrow keys follow the visible direction.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui";
```

## Do

- Set minSize so a panel can't be dragged until its content disappears; make secondary panels (sidebar, terminal) collapsible.
- Use collapseButton for panels people often hide / show; Enter on the divider does the same.
- Give panels a fixed id when using persistKey; give a vertical group a container with a fixed height.

## Don't

- Don't split a group into more than 3–4 panels.
- Don't leave out the ResizableHandle between two panels. In RTL, only the divider flips the drag direction.
- Don't use Resizable for layouts people don't need to adjust.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ResizablePanelGroup.orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Direction the panels are split in. |
| `ResizablePanelGroup.persistKey` | `string` | — | Saves / restores the layout through localStorage (key react-resizable-panels:<persistKey>, kept from earlier versions so saved layouts still load). |
| `ResizablePanelGroup.mirrorInRtl` | `boolean` | `true` | RTL: horizontal groups run right → left (dragging / arrow keys follow the visible direction); false keeps the LTR layout. |
| `ResizablePanelGroup.onLayoutChanged` | `(layout: ResizableLayout, change: ResizableLayoutChange) => void` | — | Called after a drag ends. Use it to save the layout your own way. |
| `ResizablePanelGroup.defaultLayout / onLayoutChange` | `ResizableLayout / (layout) => void` | — | Initial sizes by panel id (percent); called continuously while dragging. |
| `ResizablePanelGroup.groupRef / elementRef` | `Ref<ResizableGroupHandle> / Ref<HTMLDivElement>` | — | getLayout(), setLayout(layout); the group's DOM element. |
| `ResizablePanelGroup.disabled / disableCursor / resizePreviewMode / resizeTargetMinimumSize` | `boolean / boolean / "panel" \| "separator" / { coarse, fine }` | — | Locks every divider, keeps the default cursor, preview while dragging, smallest hit area (px). |
| `ResizablePanel.defaultSize / minSize / maxSize` | `number \| string` | — | A string such as “30%” is a percentage, a number is px. Double-clicking the divider resets to defaultSize. |
| `ResizablePanel.collapsible / collapsedSize` | `boolean / number \| string` | `false / "0%"` | Lets the panel collapse (drag past minSize, Enter, or the button). |
| `ResizablePanel.collapsedThreshold / groupResizeBehavior / disabled` | `number \| string / "preserve-relative-size" \| "preserve-pixel-size" / boolean` | — | How far past minSize a drag goes before the panel collapses; on group resize, keep the panel's share or its pixels; locks the panel. |
| `ResizablePanel.onResize / panelRef / elementRef` | `(size: ResizablePanelSize, id, prevSize) => void / Ref<ResizablePanelHandle> / Ref<HTMLDivElement>` | — | The new size; collapse(), expand(), getSize(), isCollapsed(), resize(size); the DOM element. |
| `ResizableHandle.withHandle` | `boolean` | `false` | Shows a grip in the middle of the divider. |
| `ResizableHandle.collapseButton` | `"before" \| "after"` | — | Button that collapses / expands the panel before (above / at the start of the line) or after the divider; that panel must be collapsible. |
| `ResizableHandle.collapseLabel / expandLabel` | `string` | `"Collapse panel" / "Expand panel"` | Tooltip text (title) of the button. |
| `ResizableHandle.preview / elementRef` | `ReactNode / Ref<HTMLDivElement>` | — | Shown while dragging with resizePreviewMode="separator"; the divider's DOM element. |
| `ResizableHandle.disabled / disableDoubleClick` | `boolean` | `false` | Locks the divider / turns off the double-click reset. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Resizable

```tsx
<div className="h-80 w-full max-w-2xl overflow-hidden rounded-xlarge border border-stroke-2 bg-background-1">
  <ResizablePanelGroup orientation="horizontal">
    <ResizablePanel id="ide-sidebar" defaultSize="28%" minSize="18%" collapsible>
      <div className="flex h-full items-center justify-center bg-background-2 p-4 font-semibold">Sidebar</div>
    </ResizablePanel>
    <ResizableHandle withHandle collapseButton="before" />
    <ResizablePanel id="ide-main" defaultSize="72%">
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel id="ide-editor" defaultSize="65%">
          <div className="flex h-full items-center justify-center p-4 font-semibold">Content</div>
        </ResizablePanel>
        <ResizableHandle withHandle collapseButton="after" />
        <ResizablePanel id="ide-terminal" defaultSize="35%" minSize="20%" collapsible>
          <div className="flex h-full items-center justify-center p-4 font-semibold">Terminal</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </ResizablePanel>
  </ResizablePanelGroup>
</div>
```

### Saved layout

persistKey writes the layout to localStorage after each drag (wrapped in try/catch); give each panel a fixed id. Drag, then reload the page.

```tsx
<div className="h-48 w-full overflow-hidden rounded-xlarge border border-stroke-2 bg-background-1">
  <ResizablePanelGroup orientation="horizontal" persistKey="yugen-docs-mail">
    <ResizablePanel id="mail-folders" defaultSize="35%" minSize="20%">
      <div className="flex h-full items-center justify-center bg-background-2 p-4 font-semibold">Folders</div>
    </ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel id="mail-messages" defaultSize="65%">
      <div className="flex h-full items-center justify-center p-4 text-center font-semibold">Drag, then reload the page</div>
    </ResizablePanel>
  </ResizablePanelGroup>
</div>
```

### Vertical with grip

orientation="vertical" and ResizableHandle withHandle.

```tsx
<div className="h-56 w-full overflow-hidden rounded-xlarge border border-stroke-2 bg-background-1">
  <ResizablePanelGroup orientation="vertical">
    <ResizablePanel defaultSize="30%" minSize="20%">
      <div className="flex h-full items-center justify-center p-4 font-semibold">Header</div>
    </ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel defaultSize="70%">
      <div className="flex h-full items-center justify-center p-4 font-semibold">Content</div>
    </ResizablePanel>
  </ResizablePanelGroup>
</div>
```

### RTL reverses the order

The first panel sits on the right; dragging and ArrowLeft / ArrowRight move the divider in the visible direction. mirrorInRtl={false} keeps the LTR layout of earlier versions.

```tsx
import { DirectionProvider } from "@radix-ui/react-direction";

<DirectionProvider dir="rtl">
  <div dir="rtl" className="h-48 w-full overflow-hidden rounded-xlarge border border-stroke-2 bg-background-1">
    <ResizablePanelGroup orientation="horizontal">
      <ResizablePanel defaultSize="35%" minSize="20%" collapsible>
        <div className="flex h-full items-center justify-center bg-background-2 p-4 font-semibold">الشريط الجانبي</div>
      </ResizablePanel>
      <ResizableHandle withHandle collapseButton="before" />
      <ResizablePanel defaultSize="65%">
        <div className="flex h-full items-center justify-center p-4 font-semibold">المحتوى</div>
      </ResizablePanel>
    </ResizablePanelGroup>
  </div>
</DirectionProvider>
```
