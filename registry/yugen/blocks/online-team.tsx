"use client";

import { AvatarGroup, AvatarGroupItem } from "@/components/ui/AvatarGroup/AvatarGroup";
import { Badge } from "@/components/ui/Badge/Badge";
import { Card } from "@/components/ui/Card/Card";
import { Persona } from "@/components/ui/Persona/Persona";

const MEMBERS = ["Alex Chen", "Maria Garcia", "Sam Lee", "Priya Patel", "Jordan Kim", "Taylor Nguyen"];

export default function OnlineTeamBlock() {
  return (
    <Card className="max-w-md gap-4 rounded-xlarge p-5">
      <Persona name="Hana Sato" secondaryText="Product design · presenting" presence="available" size="large" />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <AvatarGroup layout="stack" size={32} maxAvatars={5} overflowLabel="View all members">
          {MEMBERS.map((name) => (
            <AvatarGroupItem key={name} name={name} />
          ))}
        </AvatarGroup>
        <Badge appearance="tint" color="success">
          {MEMBERS.length} online
        </Badge>
      </div>
    </Card>
  );
}
