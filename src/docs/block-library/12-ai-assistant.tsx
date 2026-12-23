import { useEffect, useRef, useState, type ReactElement } from "react";
import { Attach20Regular, Dismiss20Regular, Sparkle20Filled } from "@fluentui/react-icons";
import {
  Button,
  ChatComposer,
  MessageBubble,
  MessageScroller,
  Trace,
  TraceStep,
  type TraceStatus,
} from "@/components/ui";

export const meta = {
  title: "AI assistant",
  description: "MessageScroller, ChatComposer and Trace showing each step the agent takes",
  order: 12,
  category: "app",
};

interface Step {
  title: string;
  status: TraceStatus;
  duration?: number;
}

interface Turn {
  id: number;
  role: "user" | "assistant";
  text: string;
  streaming?: boolean;
  steps?: Step[];
}

const ASSISTANT = "Sakura Assistant";
const PLAN = ["Read 4 team calendars", "Find a free slot", "Draft the meeting invite"];
const ANSWER = "Everyone is free on Thursday, 2:00–3:00 PM. I've drafted the invite — just review it and click Send.";
const SUGGESTIONS = ["Schedule a team meeting this week", "Summarize unread email"];

export default function AiAssistantBlock() {
  const [turns, setTurns] = useState<Turn[]>([
    { id: 1, role: "assistant", text: "Hi! I can schedule meetings, summarize email or look things up in your docs." },
  ]);
  const [busy, setBusy] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const patch = (id: number, fn: (turn: Turn) => Turn) => setTurns((list) => list.map((t) => (t.id === id ? fn(t) : t)));

  const setStep = (id: number, index: number, step: Partial<Step>) =>
    patch(id, (t) => ({ ...t, steps: t.steps?.map((s, i) => (i === index ? { ...s, ...step } : s)) }));

  function ask(question: string) {
    const id = Date.now();
    setBusy(true);
    setTurns((list) => [
      ...list,
      { id: id - 1, role: "user", text: question },
      { id, role: "assistant", text: "", steps: PLAN.map((title) => ({ title, status: "pending" })) },
    ]);

    PLAN.forEach((_, i) => {
      later(() => setStep(id, i, { status: "running" }), i * 900 + 150);
      later(() => setStep(id, i, { status: "success", duration: 750 + i * 120 }), i * 900 + 900);
    });

    const words = ANSWER.split(" ");
    const begin = PLAN.length * 900 + 250;
    words.forEach((_, i) =>
      later(
        () => patch(id, (t) => ({ ...t, text: words.slice(0, i + 1).join(" "), streaming: i < words.length - 1 })),
        begin + i * 60,
      ),
    );
    later(() => setBusy(false), begin + words.length * 60);
  }

  function stop() {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setBusy(false);
    setTurns((list) =>
      list.map((t) =>
        t.role === "assistant" && (t.streaming || t.steps?.some((s) => s.status !== "success"))
          ? {
              ...t,
              streaming: false,
              text: t.text ? `${t.text} (stopped)` : "Stopped at your request.",
              steps: t.steps?.map((s) => (s.status === "success" ? s : { ...s, status: "cancelled" })),
            }
          : t,
      ),
    );
  }

  return (
    <section
      aria-label={ASSISTANT}
      className="flex h-140 w-full max-w-lg flex-col overflow-hidden rounded-xlarge border border-stroke-2 bg-background-1 shadow-4"
    >
      <header className="flex items-center gap-2 border-b border-stroke-2 px-4 py-3">
        <Sparkle20Filled className="shrink-0 text-brand-foreground-1" />
        <div className="min-w-0 flex-1">
          <h3 className="text-subtitle2 font-semibold">{ASSISTANT}</h3>
          <p className="truncate text-caption1 text-foreground-3">AI can make mistakes. Check important info.</p>
        </div>
        <Button appearance="subtle" icon={<Dismiss20Regular />} aria-label="Close assistant" />
      </header>

      <MessageScroller className="flex-1" label="Conversation with the assistant">
        {turns.flatMap((t) => {
          if (t.role === "user") {
            return [
              <MessageBubble key={t.id} side="outgoing" author="You">
                {t.text}
              </MessageBubble>,
            ];
          }
          const parts: ReactElement[] = [];
          if (t.steps) {
            parts.push(
              <MessageBubble key={`${t.id}-trace`} author={ASSISTANT} appearance="plain">
                <Trace size="small" title="Steps taken">
                  {t.steps.map((s) => (
                    <TraceStep key={s.title} title={s.title} status={s.status} duration={s.duration} />
                  ))}
                </Trace>
              </MessageBubble>,
            );
          }
          if (t.text) {
            parts.push(
              <MessageBubble key={t.id} author={ASSISTANT} streaming={t.streaming}>
                {t.text}
              </MessageBubble>,
            );
          }
          return parts;
        })}
      </MessageScroller>

      {turns.length === 1 && (
        <div className="flex flex-wrap gap-1 px-3 pt-2">
          {SUGGESTIONS.map((s) => (
            <Button key={s} size="small" shape="circular" onClick={() => ask(s)}>
              {s}
            </Button>
          ))}
        </div>
      )}

      <ChatComposer
        className="m-3"
        placeholder="Ask the assistant…"
        busy={busy}
        onStop={stop}
        onSend={ask}
        actions={<Button appearance="subtle" icon={<Attach20Regular />} aria-label="Attach a file" />}
      />
    </section>
  );
}
