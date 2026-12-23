"use client";

import { useState } from "react";
import { ShieldKeyhole24Regular } from "@fluentui/react-icons";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { InputOTP } from "@/components/ui/InputOTP/InputOTP";
import { toast } from "@/components/ui/Toast/Toast";

export default function VerifyCodeBlock() {
  const [code, setCode] = useState("");
  const verify = () => toast({ intent: "success", title: "Code accepted", body: "You're signed in on this device." });

  return (
    <Card size="large" className="mx-auto w-full max-w-sm items-center gap-4 rounded-xlarge p-6 text-center">
      <span className="inline-flex size-12 items-center justify-center rounded-circular bg-brand-background-2 text-brand-foreground-2">
        <ShieldKeyhole24Regular />
      </span>
      <div>
        <h3 className="font-display text-title3 font-semibold">Check your phone</h3>
        <p className="mt-1 text-body1 text-foreground-3">Enter the 6-digit code we sent to the number ending in 4821.</p>
      </div>

      <form
        className="flex w-full flex-col items-center gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          verify();
        }}
      >
        <InputOTP aria-label="Verification code" length={6} groups={[3, 3]} value={code} onValueChange={setCode} onComplete={verify} />
        <Button appearance="primary" type="submit" className="w-full" disabled={code.length < 6}>
          Verify
        </Button>
      </form>

      <p className="text-body1 text-foreground-3">
        Didn&apos;t get a code?{" "}
        <button
          type="button"
          className="font-semibold text-link hover:underline"
          onClick={() => toast({ title: "New code sent", body: "It can take a minute to arrive." })}
        >
          Send it again
        </button>
      </p>
    </Card>
  );
}
