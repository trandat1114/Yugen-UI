"use client";

import type { ReactNode } from "react";
import { Avatar } from "@/components/ui/Avatar/Avatar";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { Divider } from "@/components/ui/Divider/Divider";
import { Field } from "@/components/ui/Field/Field";
import { Input } from "@/components/ui/Input/Input";
import { Select } from "@/components/ui/Select/Select";
import { Switch } from "@/components/ui/Switch/Switch";
import { Textarea } from "@/components/ui/Textarea/Textarea";
import { toast } from "@/components/ui/Toast/Toast";

const NOTIFICATIONS = [
  { id: "comments", label: "Comments", hint: "When someone replies to your work.", on: true },
  { id: "mentions", label: "Mentions", hint: "When someone adds you to a task or a thread.", on: true },
  { id: "digest", label: "Weekly summary", hint: "A short recap every Monday morning.", on: false },
];

function Section({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 @3xl:grid-cols-[16rem_1fr] @3xl:gap-8">
      <div>
        <h3 className="text-subtitle2 font-semibold">{title}</h3>
        <p className="mt-1 text-body1 text-foreground-3">{description}</p>
      </div>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  );
}

export default function SettingsSectionsBlock() {
  return (
    <Card size="large" className="@container w-full gap-6 rounded-xlarge p-6">
      <Section title="Profile" description="People in your workspace see this next to your work.">
        <div className="flex items-center gap-4">
          <Avatar name="Emma Clarke" size={64} color="colorful" />
          <div className="flex gap-2">
            <Button size="small">Change photo</Button>
            <Button size="small" appearance="subtle">
              Remove
            </Button>
          </div>
        </div>
        <div className="grid gap-4 @xl:grid-cols-2">
          <Input label="Display name" defaultValue="Emma Clarke" autoComplete="name" />
          <Input label="Username" defaultValue="emma" contentBefore={<span className="text-foreground-3">sakura.app/</span>} />
        </div>
        <Field label="About" hint="Up to 200 characters.">
          <Textarea rows={3} maxLength={200} defaultValue="Product designer. I look after the booking flow and the design system." />
        </Field>
      </Section>

      <Divider />

      <Section title="Preferences" description="Language and time zone for dates and email.">
        <div className="grid gap-4 @xl:grid-cols-2">
          <Field label="Language">
            <Select defaultValue="en">
              <option value="en">English</option>
              <option value="vi">Vietnamese</option>
              <option value="ja">Japanese</option>
            </Select>
          </Field>
          <Field label="Time zone">
            <Select defaultValue="london">
              <option value="london">London (UTC+0)</option>
              <option value="tokyo">Tokyo (UTC+9)</option>
              <option value="hanoi">Hanoi (UTC+7)</option>
            </Select>
          </Field>
        </div>
      </Section>

      <Divider />

      <Section title="Email notifications" description="Pick what we send you. Security emails always go out.">
        <ul className="flex flex-col gap-3">
          {NOTIFICATIONS.map((n) => (
            <li key={n.id} className="flex items-start justify-between gap-4">
              <div>
                <p className="text-body1 font-semibold">{n.label}</p>
                <p className="text-caption1 text-foreground-3">{n.hint}</p>
              </div>
              <Switch aria-label={n.label} defaultChecked={n.on} />
            </li>
          ))}
        </ul>
      </Section>

      <Divider />

      <Section title="Delete account" description="This removes your profile and your files for good.">
        <div className="flex flex-col items-start gap-3 rounded-large border border-danger-border-1 p-4">
          <p className="text-body1 text-foreground-2">Projects you own move to the workspace admin. You can&apos;t undo this.</p>
          <Button appearance="danger" size="small">
            Delete my account
          </Button>
        </div>
      </Section>

      <div className="flex justify-end gap-2 border-t border-stroke-2 pt-4">
        <Button>Cancel</Button>
        <Button appearance="primary" onClick={() => toast({ intent: "success", title: "Settings saved" })}>
          Save changes
        </Button>
      </div>
    </Card>
  );
}
