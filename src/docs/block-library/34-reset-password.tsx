import { useState } from "react";
import { ArrowLeft20Regular, Mail20Regular, MailCheckmark24Regular } from "@fluentui/react-icons";
import { Button, Card, Input } from "@/components/ui";

export const meta = {
  title: "Reset password",
  description: "Email form that switches to a confirmation once the link is sent",
  order: 34,
  category: "app",
};

export default function ResetPasswordBlock() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <Card size="large" className="mx-auto w-full max-w-sm gap-4 rounded-xlarge p-6">
      {sent ? (
        <div role="status" className="flex flex-col items-center gap-3 text-center">
          <span className="inline-flex size-12 items-center justify-center rounded-circular bg-brand-background-2 text-brand-foreground-2">
            <MailCheckmark24Regular />
          </span>
          <h3 className="font-display text-title3 font-semibold">Check your email</h3>
          <p className="text-body1 text-foreground-3">
            If an account uses <span className="font-semibold text-foreground-1">{email}</span>
            {", a reset link is on its way. The link works for 30 minutes."}
          </p>
          <Button className="w-full" onClick={() => setSent(false)}>
            Use a different email
          </Button>
        </div>
      ) : (
        <>
          <div>
            <h3 className="font-display text-title3 font-semibold">Reset your password</h3>
            <p className="mt-1 text-body1 text-foreground-3">Enter the email you signed up with. We&apos;ll send you a link to set a new password.</p>
          </div>
          <form
            className="flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              placeholder="name@company.com"
              contentBefore={<Mail20Regular />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button appearance="primary" type="submit" className="w-full">
              Send reset link
            </Button>
          </form>
        </>
      )}

      <a href="#" className="inline-flex items-center justify-center gap-1.5 text-body1 text-link hover:underline">
        <ArrowLeft20Regular className="rtl:-scale-x-100" />
        Back to sign in
      </a>
    </Card>
  );
}
