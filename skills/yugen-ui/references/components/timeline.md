# Timeline

Timeline lists events over time: an order history, an activity log, the steps a request has gone through.

- Category: Data display
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/timeline

Timeline is an `<ol>`; each TimelineItem has a title, a time, an icon (or Avatar) and optional extra content. Pass `dateTime` to turn the time into a machine-readable `<time>`. `progress` adds a scroll-driven rail with one requestAnimationFrame-scheduled listener, derives upcoming/current/complete item states and exposes a progressbar to screen readers. `dateLayout="sticky"` places dates in a separate column on wide screens and above the content on narrow screens. The compact variant uses a small dot and one line per event, which suits long activity logs. Icons are decorative, so the title must describe the event on its own.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Timeline, TimelineItem } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Timeline, TimelineItem } from "@/components/ui";
```

## Do

- Put the newest event first, unless people follow a process from start to end.
- Write titles that say who did what, because icons are not read by screen readers.
- Pass dateTime when the shown time is relative (“2 hours ago”).
- Use progress for roadmaps, changelogs or long histories; keep scrollOffset stable so the current state is predictable.

## Don't

- Don't use Timeline for steps people still have to go through. Use Stepper.
- Don't use intent for decoration; keep color for states that really differ.
- Don't enable progress for a very short list or attach a scroll listener to every item.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"detailed" \| "compact"` | `"detailed"` | detailed: 32px icon, content below · compact: small dot, one line. |
| `progress` | `boolean` | `false` | Boolean; enables the scroll progress rail and derives upcoming/current/complete states. |
| `scrollOffset` | `number` | `0.65` | Number, default 0.65; viewport position of the marker line, clamped to 0.1–0.9. |
| `activeIndex` | `number` | — | Number; controlled current item index when progress comes from another source. |
| `progressLabel` | `string` | `messages.timeline.progressLabel` | Name of the hidden progressbar for screen readers. Defaults to messages.timeline.progressLabel, in the app's language ("Timeline progress" in English). |
| `dateLayout` | `"inline" \| "sticky"` | `"inline"` | inline or sticky; sticky uses a date column on wide screens and stacks the date above content on narrow screens. |
| `TimelineItem.title` | `ReactNode` | — | The event: who did what. |
| `TimelineItem.time` | `ReactNode` | — | Time shown to people. |
| `TimelineItem.dateTime` | `string` | — | ISO 8601 timestamp → <time dateTime>. |
| `TimelineItem.icon` | `ReactNode` | — | Icon or Avatar; empty = dot. |
| `TimelineItem.intent` | `"neutral" \| "brand" \| "success" \| "warning" \| "error"` | `"neutral"` | Color of the icon or dot. The old value "danger" is deprecated (removed in 1.0). |
| `TimelineItem.status` | `"upcoming" \| "current" \| "complete"` | — | upcoming, current or complete; overrides the automatically derived state. |
| `TimelineItem.children` | `ReactNode` | — | Extra content: a comment, files, tags. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Timeline

```tsx
<Timeline aria-label="Order history" className="w-full max-w-md">
  <TimelineItem icon={<VehicleTruckProfile20Regular />} intent="brand" title="Out for delivery" time="Today, 8:30 AM" dateTime="2026-10-28T08:30">
    Express Post · tracking no. EP-5520417
  </TimelineItem>
  <TimelineItem icon={<Box20Regular />} title="Packed" time="Yesterday, 4:05 PM" dateTime="2026-10-27T16:05" />
  <TimelineItem icon={<Checkmark20Regular />} intent="success" title="Paid" time="Yesterday, 9:12 AM" dateTime="2026-10-27T09:12" />
  <TimelineItem icon={<Avatar name="Maria Garcia" size={32} />} title={<><strong className="font-semibold">Maria Garcia</strong> placed order #2041</>} time="Yesterday, 9:10 AM" dateTime="2026-10-27T09:10" />
</Timeline>
```

### Compact

Small dot, title and time on one line; extra content uses caption text.

```tsx
<Timeline variant="compact" aria-label="Recent activity" className="w-full max-w-md">
  <TimelineItem title="Sam changed the status to Done" time="10 min ago" intent="success" />
  <TimelineItem title="Priya commented" time="1 hour ago" icon={<Comment20Regular />}>
    “I've updated the Q3 numbers. Could everyone take a look?”
  </TimelineItem>
  <TimelineItem title="Priya uploaded q3-report.pdf" time="1 hour ago" icon={<DocumentArrowUp20Regular />} />
  <TimelineItem title="Maria added 2 members" time="Yesterday" icon={<People20Regular />} />
</Timeline>
```

### Intent without icons

Without an icon the item shows a dot in the intent color: neutral, brand, success, warning, error.

```tsx
<Timeline aria-label="Deployment history" className="w-full max-w-md">
  <TimelineItem intent="error" title="Deploy of v2.4.1 failed" time="14:02">
    Health check failed after 3 attempts; rolled back to v2.4.0.
  </TimelineItem>
  <TimelineItem intent="warning" title="Response time up 30%" time="13:48" />
  <TimelineItem intent="success" title="Deployed v2.4.0" time="Yesterday" />
  <TimelineItem title="Created staging environment" time="Oct 20" />
</Timeline>
```

### Scroll progress & current state

The rail follows scroll; items move from upcoming to current to complete, with sticky dates that stack on narrow screens.

```tsx
<Timeline progress scrollOffset={0.65} dateLayout="sticky" aria-label="Release roadmap" className="w-full max-w-2xl">
  <TimelineItem title="Research" time="Jan 2026" dateTime="2026-01-15" />
  <TimelineItem title="Beta" time="Mar 2026" dateTime="2026-03-20" />
  <TimelineItem title="General availability" time="Jun 2026" dateTime="2026-06-01" />
</Timeline>
```
