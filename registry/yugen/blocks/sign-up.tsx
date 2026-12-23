"use client";

import { Mail20Regular, Person20Regular } from "@fluentui/react-icons";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { Checkbox } from "@/components/ui/Checkbox/Checkbox";
import { Input } from "@/components/ui/Input/Input";
import { PasswordInput } from "@/components/ui/PasswordInput/PasswordInput";

export default function SignUpBlock() {
  return (
    <Card size="large" className="mx-auto w-full max-w-sm gap-4 rounded-xlarge p-6">
      <div>
        <h3 className="font-display text-title3 font-semibold">Create your account</h3>
        <p className="mt-1 text-body1 text-foreground-3">Free for teams of up to five. No card needed.</p>
      </div>

      <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
        <Input label="Full name" autoComplete="name" placeholder="Emma Clarke" contentBefore={<Person20Regular />} required />
        <Input
          label="Work email"
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
          contentBefore={<Mail20Regular />}
          required
        />
        <PasswordInput label="Password" autoComplete="new-password" hint="At least 8 characters." strength required />
        <Checkbox label="I agree to the Terms of Service and the Privacy Policy" required />
        <Button appearance="primary" type="submit" className="w-full">
          Create account
        </Button>
      </form>

      <p className="text-center text-body1 text-foreground-3">
        Already have an account?{" "}
        <a href="#" className="font-semibold text-link hover:underline">
          Sign in
        </a>
      </p>
    </Card>
  );
}
