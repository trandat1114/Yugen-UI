# Stepper

Stepper shows which step of a multi-step process people are on; Wizard pairs it with each step's content and Back / Next buttons.

- Category: Navigation
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/stepper

Stepper is an ordered list (horizontal or vertical). The current step has aria-current="step", and the number / check mark / exclamation mark indicator always comes with hidden text (“completed”, “error”…), so the state doesn't rely on color. States are derived from activeStep or set explicitly with status. With onStepChange the steps become buttons with a single tab stop, arrow keys (reversed in RTL) and Home / End; linear blocks jumping to steps not yet reached. The connector is a flex element, so it reverses in RTL. The horizontal version collapses to “Step 2 of 4 · step title” plus a ProgressBar when its container is narrower than 32rem (container query). Wizard runs validate (sync or a Promise) before moving to the next step. If that takes longer than 300ms the button shows a Spinner (Button loading); errors show with role="alert" and the step switches to the error state.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Stepper, Step, Wizard, type WizardStep, type StepStatus } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Stepper, Step, Wizard, type WizardStep, type StepStatus } from "@/components/ui";
```

## Do

- Keep to 3–6 steps with short titles (nouns); merge steps if the process is longer.
- Check each step with validate and explain errors in text. Wizard shows the message and marks the step as failed.
- Use linear when each step depends on the previous one (checkout, opening an account).

## Don't

- Don't use Stepper in place of Tabs for independent sections with no order.
- Don't signal errors with color alone. Use status="error", which adds an exclamation mark and the hidden text “error”.
- Don't clear entered data when people go back.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activeStep / defaultActiveStep` | `number / number` | `— / 0` | Stepper: index of the current step, from 0 (controlled / uncontrolled). |
| `onStepChange` | `(index: number) => void` | — | When set, the steps are buttons (roving focus, arrow keys / Home / End). |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Display direction. |
| `linear` | `boolean` | `false (Wizard: true)` | Only allows going back or to completed steps; other steps get aria-disabled. |
| `responsive` | `boolean` | `true` | Horizontal + container < 32rem → “Step n of N · title” plus a ProgressBar. |
| `Step.title / description` | `ReactNode` | — | Step title and short description. |
| `Step.status` | `"complete" \| "current" \| "upcoming" \| "error"` | — | Overrides the state derived from the step's position. |
| `Step.optional / disabled` | `boolean` | — | Shows “Optional” / prevents moving to the step. |
| `Wizard.steps` | `WizardStep[]` | — | { id?, title, description?, optional?, content, validate? }. |
| `WizardStep.validate` | `() => boolean \| string \| void \| Promise<…>` | — | false or a string blocks the step and shows an error; a Promise puts the Next button in loading (after 300ms). |
| `Wizard.activeStep / defaultActiveStep / onStepChange` | `number / number / (index) => void` | — | Current step, controlled or uncontrolled. |
| `Wizard.onFinish` | `() => void \| Promise<void>` | — | Called when the last step passes validate; a Promise puts the Finish button in loading. |
| `Wizard.backLabel / nextLabel / finishLabel` | `ReactNode` | `"Back" / "Next" / "Finish"` | Wizard button labels. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Stepper

```tsx
const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

const EMAIL = /^\S+@\S+\.\S+$/;

/** Fake API that checks whether the email is taken (1.2 seconds). */
async function checkEmail(email: string) {
  await wait(1200);
  return email === "taken@example.com" ? "This email is already registered." : true;
}

function WizardDemo() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [newsletter, setNewsletter] = useState(true);
  const [done, setDone] = useState(false);

  const steps: WizardStep[] = [
    {
      title: "Account",
      description: "Sign-in email",
      content: (
        <Field label="Email" required hint='Try "taken@example.com" to see a server error.'>
          <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </Field>
      ),
      validate: () => (EMAIL.test(email) ? checkEmail(email) : "Enter a valid email address."),
    },
    {
      title: "Profile",
      description: "Display name",
      content: (
        <Field label="Full name" required>
          <Input value={name} onChange={(event) => setName(event.target.value)} />
        </Field>
      ),
      validate: () => name.trim().length >= 2 || "Enter your name (at least 2 characters).",
    },
    {
      title: "Notifications",
      optional: true,
      content: <Checkbox label="Get the monthly newsletter" checked={newsletter} onCheckedChange={(checked) => setNewsletter(checked === true)} />,
    },
    {
      title: "Confirm",
      content: (
        <p className="text-body1 text-foreground-2">
          Create the account <span className="font-semibold text-foreground-1">{email}</span> for {name}
          {newsletter ? ", with the newsletter." : ", without the newsletter."}
        </p>
      ),
    },
  ];

  if (done) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-body1 text-foreground-1">Account created for {name}.</p>
        <Button onClick={() => setDone(false)}>Start over</Button>
      </div>
    );
  }

  return <Wizard steps={steps} onFinish={() => wait(1000).then(() => setDone(true))} className="w-full max-w-160" />;
}
```

### Horizontal, controlled, non-linear

activeStep + onStepChange: click any step, or use the arrow keys and then Enter. Narrow the window to see the collapsed version.

```tsx
function HorizontalDemo() {
  const [step, setStep] = useState(1);

  return (
    <div className="flex w-full flex-col gap-4">
      <Stepper activeStep={step} onStepChange={setStep} aria-label="Checkout">
        <Step title="Cart" />
        <Step title="Shipping" description="Address and time" />
        <Step title="Payment" />
        <Step title="Done" />
      </Stepper>
      <div className="flex gap-2">
        <Button disabled={step === 0} onClick={() => setStep(step - 1)}>
          Back
        </Button>
        <Button appearance="primary" disabled={step === 3} onClick={() => setStep(step + 1)}>
          Next
        </Button>
      </div>
    </div>
  );
}
```

### Vertical, error state, content inside a step

No onStepChange, so it is display only. In the vertical version, a Step's children appear in line with its text.

```tsx
function VerticalDemo() {
  return (
    <Stepper orientation="vertical" activeStep={2} aria-label="Order progress" className="w-full max-w-100">
      <Step title="Order placed" description="8:12 AM · Oct 21" />
      <Step title="Payment" description="Bank transfer confirmed" />
      <Step title="Packing" status="error" description="Out of stock at the main warehouse">
        <Button size="small" icon={<ArrowClockwise16Regular />}>
          Ship from another warehouse
        </Button>
      </Step>
      <Step title="Delivery" />
    </Stepper>
  );
}
```

### Collapsed in a narrow container

The 288px container is narrower than 32rem, so it shows “Step 2 of 4 · Income” plus a ProgressBar. Turn this off with responsive={false}.

```tsx
function CompactDemo() {
  const [step, setStep] = useState(1);

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="w-72 rounded-xlarge border border-stroke-2 p-3">
        <Stepper activeStep={step} aria-label="Loan application">
          <Step title="Personal details" />
          <Step title="Income" />
          <Step title="Collateral" />
          <Step title="Contract" />
        </Stepper>
      </div>
      <Button size="small" onClick={() => setStep((current) => (current + 1) % 4)}>
        Next step
      </Button>
    </div>
  );
}
```
