import { useState } from "react";
import { CheckmarkCircle20Filled, Circle20Regular } from "@fluentui/react-icons";
import { Button, Card, ProgressBar } from "@/components/ui";
import { cn } from "@/lib/cn";

export const meta = {
  title: "Onboarding checklist",
  description: "Setup steps with a progress bar; each step's button marks it done",
  order: 39,
  category: "app",
};

const STEPS = [
  { id: "profile", title: "Add a profile photo", body: "Help your team recognise you.", action: "Upload" },
  { id: "invite", title: "Invite your team", body: "Projects work better with people in them.", action: "Invite" },
  { id: "project", title: "Create a project", body: "Start empty or from a template.", action: "Create" },
  { id: "calendar", title: "Connect your calendar", body: "See due dates next to your meetings.", action: "Connect" },
];

export default function OnboardingChecklistBlock() {
  const [done, setDone] = useState<string[]>(["profile"]);
  const complete = done.length === STEPS.length;

  return (
    <Card size="large" className="w-full gap-4 rounded-xlarge p-5">
      <div>
        <h3 className="text-subtitle1 font-semibold">Get started</h3>
        <p className="mt-0.5 text-body1 text-foreground-3">
          {complete ? "All done. Your workspace is ready." : "A few steps to set up your workspace."}
        </p>
      </div>

      <ProgressBar
        value={done.length}
        max={STEPS.length}
        thickness="large"
        color={complete ? "success" : "brand"}
        label={`${done.length} of ${STEPS.length} steps`}
      />

      <ol className="flex flex-col">
        {STEPS.map((s) => {
          const isDone = done.includes(s.id);
          return (
            <li key={s.id} className="flex items-center gap-3 border-t border-stroke-2 py-3 first:border-t-0">
              {isDone ? (
                <CheckmarkCircle20Filled className="shrink-0 text-success-foreground-1" />
              ) : (
                <Circle20Regular className="shrink-0 text-foreground-3" />
              )}
              <div className="min-w-0 flex-1">
                <p className={cn("text-body1 font-semibold", isDone && "text-foreground-3 line-through")}>{s.title}</p>
                <p className="text-caption1 text-foreground-3">{s.body}</p>
              </div>
              {!isDone && (
                <Button size="small" onClick={() => setDone((prev) => [...prev, s.id])}>
                  {s.action}
                </Button>
              )}
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
