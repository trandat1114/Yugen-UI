"use client";

import { useState, type FormEvent } from "react";
import { AvatarGroup, AvatarGroupItem } from "@/components/ui/AvatarGroup/AvatarGroup";
import { Button } from "@/components/ui/Button/Button";
import { Field } from "@/components/ui/Field/Field";
import { Input } from "@/components/ui/Input/Input";
import { toast } from "@/components/ui/Toast/Toast";

const CONTENT = {
  title: "Write the docs your team will actually read",
  lead: "Start with a template, invite your team, and publish when it is ready.",
  email: { label: "Work email", placeholder: "you@company.com", error: "Enter an email address, like you@company.com." },
  submit: "Get early access",
  done: "Check your inbox",
  doneBody: "Open the link we sent you to finish signing up.",
  proof: "Joined by 4,200 teams this year",
  people: ["Emma Clarke", "Kenji Sato", "Lena Fischer", "Omar Haddad", "Sofia Rossi"],
};

export type HeroSignUpContent = typeof CONTENT;

export default function HeroSignUp({ content = CONTENT, id, level = 1 }: { content?: HeroSignUpContent; id?: string; level?: 1 | 2 }) {
  const Heading = level === 1 ? "h1" : "h2";
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError(true);
    toast({ intent: "success", title: content.done, body: content.doneBody });
    setEmail("");
  };

  return (
    <section id={id} className="@container px-4 py-16 @3xl:py-24">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <Heading className="font-display text-title1 font-semibold text-balance text-foreground-1 @3xl:text-large-title">{content.title}</Heading>
        <p className="mt-4 text-body2 text-foreground-2 @3xl:text-subtitle1 @3xl:font-normal">{content.lead}</p>
        <form noValidate onSubmit={submit} className="mt-8 flex w-full max-w-md flex-col gap-2 text-start @md:flex-row @md:items-start">
          <Field
            label={content.email.label}
            className="flex-1"
            validationState={error ? "error" : undefined}
            validationMessage={error ? content.email.error : undefined}
          >
            <Input
              type="email"
              autoComplete="email"
              size="large"
              placeholder={content.email.placeholder}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(false);
              }}
            />
          </Field>
          {/* mt-6: the height of the Field label, so the button lines up with the input. */}
          <Button type="submit" appearance="primary" size="large" className="@md:mt-6">
            {content.submit}
          </Button>
        </form>
        <div className="mt-8 flex items-center gap-3">
          <AvatarGroup layout="stack" size={32}>
            {content.people.map((name) => (
              <AvatarGroupItem key={name} name={name} />
            ))}
          </AvatarGroup>
          <p className="text-body1 text-foreground-2">{content.proof}</p>
        </div>
      </div>
    </section>
  );
}
