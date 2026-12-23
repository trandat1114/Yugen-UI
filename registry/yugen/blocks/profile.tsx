"use client";

import { useState } from "react";
import { Chat20Regular, Location16Regular, PersonAdd20Regular, Checkmark20Regular } from "@fluentui/react-icons";
import { Avatar } from "@/components/ui/Avatar/Avatar";
import { Badge } from "@/components/ui/Badge/Badge";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs/Tabs";

const STATS = [
  { label: "Projects", value: 24 },
  { label: "Followers", value: 1280 },
  { label: "Following", value: 186 },
];

const ACTIVITY = [
  { id: "1", text: "Shipped the new booking flow", when: "2 days ago" },
  { id: "2", text: "Reviewed 6 designs in Checkout", when: "Last week" },
  { id: "3", text: "Started the Design system project", when: "Last month" },
];

const SKILLS = ["Interaction design", "Prototyping", "Research", "Design systems"];

export default function ProfileBlock() {
  const [following, setFollowing] = useState(false);

  return (
    <Card size="large" className="w-full gap-0 overflow-hidden rounded-xlarge p-0">
      <div aria-hidden className="h-24 bg-linear-to-r from-brand-background/40 to-brand-background-2" />
      <div className="flex flex-col gap-4 px-5 pb-5">
        <div className="-mt-12 flex items-end justify-between gap-3">
          <Avatar name="Emma Clarke" size={96} color="colorful" className="ring-4 ring-background-1" />
          <div className="flex gap-2">
            <Button size="small" icon={<Chat20Regular />} aria-label="Message" />
            <Button
              size="small"
              appearance={following ? "secondary" : "primary"}
              icon={following ? <Checkmark20Regular /> : <PersonAdd20Regular />}
              aria-pressed={following}
              onClick={() => setFollowing((f) => !f)}
            >
              {following ? "Following" : "Follow"}
            </Button>
          </div>
        </div>

        <div>
          <h3 className="font-display text-title3 font-semibold">Emma Clarke</h3>
          <p className="text-body1 text-foreground-2">Product designer at Sakura Studio</p>
          <p className="mt-1 inline-flex items-center gap-1 text-caption1 text-foreground-3">
            <Location16Regular /> London
          </p>
        </div>

        <dl className="grid grid-cols-3 gap-2 rounded-large bg-background-2 p-3 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="text-caption1 text-foreground-3">{s.label}</dt>
              <dd className="text-subtitle2 font-semibold tabular-nums">{(s.value + (s.label === "Followers" && following ? 1 : 0)).toLocaleString("en-US")}</dd>
            </div>
          ))}
        </dl>

        <Tabs defaultValue="about">
          <TabsList size="small">
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>
          <TabsContent value="about" className="pt-3">
            <p className="text-body1 text-foreground-2">I design the parts of the product people use every day, and I like to test them early.</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {SKILLS.map((s) => (
                <li key={s}>
                  <Badge appearance="outline">{s}</Badge>
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="activity" className="pt-3">
            <ul className="flex flex-col gap-2">
              {ACTIVITY.map((a) => (
                <li key={a.id} className="flex items-baseline justify-between gap-3 text-body1">
                  <span>{a.text}</span>
                  <span className="shrink-0 text-caption1 text-foreground-3">{a.when}</span>
                </li>
              ))}
            </ul>
          </TabsContent>
        </Tabs>
      </div>
    </Card>
  );
}
