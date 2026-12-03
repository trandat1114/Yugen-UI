# Trace

Trace shows execution step by step (an AI agent calling tools, a CI pipeline, a deployment) so people see what the system is doing and why.

- Category: Yugen Labs
- Status: Yugen Labs (experimental: the API can change in a minor release)
- Docs: https://trandat1114.github.io/Yugen-UI/components/trace

Each TraceStep has a status (pending, running, success, error, skipped, cancelled) shown with an icon and text, a duration or a live timer, metadata badges, expandable details (logs, JSON, CodeBlock) and nested child steps. The header counts steps by status, shows the total time and has an expand / collapse all button. Status changes are announced through a polite live region.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Trace, TraceStep, TraceLog } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Trace, TraceStep, TraceLog } from "@/components/ui";
```

## Do

- Name steps with a short verb phrase that says what the system is doing (“Check calendars”, “Send invites”).
- Open the details of a failed step by default and state the cause and the fix.
- Give people actions in the header: Stop, Run again, View full log.

## Don't

- Don't dump the whole raw log into description. Put it in details, collapsed by default.
- Don't nest more than 2 levels; group steps if the agent makes dozens of small calls.
- Don't turn off announceChanges when Trace is the only place that reports progress.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Trace.title / description` | `ReactNode` | — | Run title and secondary note. |
| `Trace.status` | `TraceStatus` | — | Overall status; derived from the steps by default. |
| `Trace.duration / startedAt` | `number (ms) / number (Date.now())` | — | Total duration once finished; start time for the live timer while running. |
| `Trace.actions` | `ReactNode` | — | Buttons in the header (Run again, Stop…). |
| `Trace.appearance` | `"outline" \| "subtle"` | `"outline"` | Framed, or embedded in another surface. |
| `Trace.size` | `"small" \| "medium"` | `"medium"` | 16 / 20px icons, caption1 / body1 text. |
| `Trace.hideHeader / announceChanges` | `boolean` | `false / true` | Hides the header; announces status changes through a live region. |
| `TraceStep.status` | `"pending" \| "running" \| "success" \| "error" \| "skipped" \| "cancelled"` | `"pending"` | Step status. |
| `TraceStep.title / description` | `ReactNode` | — | Step name (preferably a string, so it can be used in announcements) and description. |
| `TraceStep.duration / startedAt` | `number` | — | Duration (ms) once finished; a running step records its own start time if startedAt isn't passed. |
| `TraceStep.metadata` | `string[] \| ReactNode` | — | Info badges: model, tokens, branch… |
| `TraceStep.details` | `ReactNode` | — | Expandable content (TraceLog, CodeBlock…). |
| `TraceStep.expanded / defaultExpanded / onExpandedChange` | `boolean` | — | Controls the disclosure; open by default when running / error. |
| `TraceStep.children` | `TraceStep` | — | Nested child steps, with a connecting line. |
| `TraceLog.intent` | `"neutral" \| "error"` | `"neutral"` | Monospace log block, always LTR. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Trace

```tsx
const AGENT_STEPS = [
  { title: "Read the request", ms: 700 },
  { title: "Check 4 calendars", ms: 1600 },
  { title: "Find a free slot", ms: 1100 },
  { title: "Send the invite", ms: 900 },
];

function AgentTraceDemo() {
  const [current, setCurrent] = useState(-1);
  const [startedAt, setStartedAt] = useState<number>();
  const [durations, setDurations] = useState<number[]>([]);
  const done = current >= AGENT_STEPS.length;

  useEffect(() => {
    if (current < 0 || done) return;
    const begin = Date.now();
    const id = window.setTimeout(() => {
      setDurations((list) => [...list, Date.now() - begin]);
      setCurrent((c) => c + 1);
    }, AGENT_STEPS[current].ms);
    return () => window.clearTimeout(id);
  }, [current, done]);

  const statusOf = (i: number): TraceStatus => (i < current ? "success" : i === current ? "running" : "pending");

  function run() {
    setDurations([]);
    setStartedAt(Date.now());
    setCurrent(0);
  }

  return (
    <Trace
      className="w-full max-w-xl"
      title="Agent: schedule a team meeting"
      startedAt={startedAt}
      duration={done ? durations.reduce((a, b) => a + b, 0) : undefined}
      actions={
        <Button size="small" appearance="primary" disabled={current >= 0 && !done} onClick={run}>
          {current < 0 ? "Run" : "Run again"}
        </Button>
      }
    >
      <TraceStep
        title={AGENT_STEPS[0].title}
        status={statusOf(0)}
        duration={durations[0]}
        description="A 60-minute meeting this week with all 4 people."
      />
      <TraceStep
        title={AGENT_STEPS[1].title}
        status={statusOf(1)}
        duration={durations[1]}
        metadata={["calendar.read", "parallel"]}
      >
        <TraceStep title="Alex and Maria's calendars" status={statusOf(1)} />
        <TraceStep title="Sam and Priya's calendars" status={statusOf(1)} />
      </TraceStep>
      <TraceStep
        title={AGENT_STEPS[2].title}
        status={statusOf(2)}
        duration={durations[2]}
        details={<TraceLog>{'{ "slot": "Thu 2:00–3:00 PM", "conflicts": 0 }'}</TraceLog>}
      />
      <TraceStep title={AGENT_STEPS[3].title} status={statusOf(3)} duration={durations[3]} />
    </Trace>
  );
}
```

### Six statuses

The icon and token color come with a text label, so color is never the only signal. A running step starts its timer on its own.

```tsx
<Trace hideHeader size="small" appearance="subtle" aria-label="Step statuses" className="w-full">
  <TraceStep status="pending" title="pending — Waiting" />
  <TraceStep status="running" title="running — In progress" />
  <TraceStep status="success" title="success — Done" duration={1240} />
  <TraceStep status="error" title="error — Failed" duration={320} />
  <TraceStep status="skipped" title="skipped — Skipped" />
  <TraceStep status="cancelled" title="cancelled — Cancelled" />
</Trace>
```

### Pipeline with an error

A failed step opens its details on its own; here the steps after it are set to skipped / cancelled.

```tsx
<Trace title="Deploy sakura-web" duration={48300} size="small" className="w-full">
  <TraceStep status="success" title="Install dependencies" duration={12400} />
  <TraceStep status="success" title="Run tests" duration={31800} metadata={["212 tests"]} />
  <TraceStep
    status="error"
    title="Check bundle size"
    duration={4100}
    description="The bundle is over the 180 KB budget."
    details={<TraceLog intent="error">{"✖ dist/index.js  214.6 KB > 180 KB"}</TraceLog>}
  />
  <TraceStep status="skipped" title="Deploy preview" />
  <TraceStep status="cancelled" title="Deploy to production" />
</Trace>
```

### Tool call with JSON

The details slot takes any content, here a JSON CodeBlock.

```tsx
<Trace title="Answer a returns question" duration={3122} size="small" className="w-full">
  <TraceStep
    status="success"
    title="search_docs"
    duration={812}
    metadata={["tool", "3 results"]}
    defaultExpanded
    details={
      <CodeBlock
        language="json"
        size="small"
        code={'{\n  "query": "return policy",\n  "top_k": 3\n}'}
      />
    }
  />
  <TraceStep status="success" title="Write the answer" duration={2310} metadata={["1.2k tokens"]} />
</Trace>
```
