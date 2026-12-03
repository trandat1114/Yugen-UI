# Forms with react-hook-form + zod

Combine Yugen's Field, Input, Select, Checkbox, DatePicker and Button with react-hook-form + zod for fully validated, accessible forms.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/formvalidation

Wiring each Field to react-hook-form by hand. HookForm from yugen-ui/form (the Form page) does this for you: Field reads its error by name, with FormErrorSummary and standardSchemaResolver. react-hook-form, zod and @hookform/resolvers are optional peers. Yugen doesn't depend on them; install them yourself with npm i react-hook-form zod @hookform/resolvers. Input / Select take register(name) directly (the ref points to the native element). Controls that aren't native form elements (DatePicker, Checkbox) use Controller. Map errors to Field with validationState="error" + validationMessage, and Field sets aria-invalid, aria-describedby and role="alert". Put noValidate on the <form> so the browser's own error bubbles don't get in the way; the submit button uses loading={isSubmitting}.

## Import

Package mode (`npm i yugen-ui`):

```tsx
// Optional peers, install them yourself: npm i react-hook-form zod @hookform/resolvers
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button, Checkbox, Field, Input, Select } from "yugen-ui";
import { DatePicker } from "yugen-ui/dates";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
// Optional peers, install them yourself: npm i react-hook-form zod @hookform/resolvers
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button, Checkbox, Field, Input, Select } from "@/components/ui";
import { DatePicker } from "@/components/ui/dates";
```

## Do

- Write the error messages in the zod schema in your users' language and say how to fix the problem (“Password must be at least 8 characters.”).
- Use Controller for DatePicker, Checkbox, Combobox… and pass field.ref so the invalid field can receive focus.
- Validate again on the server, and show server errors with setError on the right field.

## Don't

- Don't import react-hook-form / zod into library components. They are a choice made at the app level.
- Don't show errors before people leave a field for the first time (mode "onChange" from the start is annoying).
- Don't disable the submit button while the form is invalid. Let people click it and see the specific errors.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `register(name)` | `react-hook-form` | — | Spread onto Yugen's Input / Select / Textarea: {...register("email")}. |
| `Controller` | `react-hook-form` | — | For DatePicker (value + onValueChange), Checkbox / Switch (checked + onCheckedChange), Combobox… |
| `Field.validationState` | `"none" \| "error" \| "warning" \| "success"` | — | "error" when errors.<name> is set, which puts aria-invalid on the control. |
| `Field.validationMessage` | `ReactNode` | — | errors.<name>?.message, shown with role="alert" and linked through aria-describedby. |
| `zodResolver(schema)` | `@hookform/resolvers/zod` | — | Uses the zod schema for validation; z.infer<typeof schema> gives the form value type. |
| `trigger(names, { shouldFocus })` | `(names) => Promise<boolean>` | — | Validates part of the form. Use it as WizardStep.validate. |
| `Button.loading` | `boolean` | — | loading={isSubmitting}: a Spinner replaces the icon, the width stays the same, and aria-busy is set. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Forms with react-hook-form + zod

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Controller } from "react-hook-form";

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

const PLANS = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro · $99/month" },
  { value: "team", label: "Team · $249/month" },
];

const signUpSchema = z.object({
  fullName: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().min(1, "Enter your email.").pipe(z.email("Enter a valid email address.")),
  password: z.string().min(8, "Password must be at least 8 characters.").regex(/\d/, "Password must include a number."),
  plan: z.string().min(1, "Choose a plan."),
  birthDate: z.date({ error: "Pick your date of birth." }),
  terms: z.boolean().refine((accepted) => accepted, "Accept the terms to continue."),
});

type SignUpValues = z.infer<typeof signUpSchema>;

function SignUpForm() {
  const [created, setCreated] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    mode: "onTouched",
    defaultValues: { fullName: "", email: "", password: "", plan: "", terms: false },
  });

  const onSubmit = handleSubmit(async (values) => {
    setCreated(null);
    await wait(1200);
    setCreated(values.email);
  });

  return (
    <form noValidate onSubmit={onSubmit} className="flex w-full max-w-120 flex-col gap-3">
      <Field label="Full name" required validationState={errors.fullName ? "error" : "none"} validationMessage={errors.fullName?.message}>
        <Input autoComplete="name" {...register("fullName")} />
      </Field>
      <Field label="Email" required validationState={errors.email ? "error" : "none"} validationMessage={errors.email?.message}>
        <Input type="email" autoComplete="email" {...register("email")} />
      </Field>
      <Field
        label="Password"
        required
        hint="At least 8 characters, including a number."
        validationState={errors.password ? "error" : "none"}
        validationMessage={errors.password?.message}
      >
        <Input type="password" autoComplete="new-password" {...register("password")} />
      </Field>
      <Field label="Plan" required validationState={errors.plan ? "error" : "none"} validationMessage={errors.plan?.message}>
        <Select {...register("plan")}>
          <option value="">Choose a plan…</option>
          {PLANS.map((plan) => (
            <option key={plan.value} value={plan.value}>
              {plan.label}
            </option>
          ))}
        </Select>
      </Field>
      <Controller
        control={control}
        name="birthDate"
        render={({ field, fieldState }) => (
          <Field label="Date of birth" required validationState={fieldState.error ? "error" : "none"} validationMessage={fieldState.error?.message}>
            <DatePicker value={field.value ?? null} onValueChange={field.onChange} placeholder="Pick a date" />
          </Field>
        )}
      />
      <Controller
        control={control}
        name="terms"
        render={({ field, fieldState }) => (
          <Field validationState={fieldState.error ? "error" : "none"} validationMessage={fieldState.error?.message}>
            <Checkbox
              ref={field.ref}
              label="I agree to the terms of use"
              checked={field.value}
              onCheckedChange={(checked) => field.onChange(checked === true)}
              onBlur={field.onBlur}
            />
          </Field>
        )}
      />
      <Button type="submit" appearance="primary" loading={isSubmitting} className="self-start">
        Create account
      </Button>
      {created && (
        <p role="status" className="text-body1 text-success-foreground-1">
          Account created for {created}.
        </p>
      )}
    </form>
  );
}
```

### Server errors with setError

Errors the client can't predict (the email already exists) are set with setError(..., { shouldFocus: true }) and show up in the Field right away.

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

const inviteSchema = z.object({
  email: z.string().trim().min(1, "Enter your email.").pipe(z.email("Enter a valid email address.")),
});

function ServerErrorDemo() {
  const [sent, setSent] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof inviteSchema>>({
    resolver: zodResolver(inviteSchema),
    defaultValues: { email: "taken@example.com" },
  });

  const onSubmit = handleSubmit(async ({ email }) => {
    setSent(null);
    await wait(1200);
    if (email === "taken@example.com") {
      setError("email", { message: "This email is already a member. Use a different one." }, { shouldFocus: true });
      return;
    }
    setSent(email);
  });

  return (
    <form noValidate onSubmit={onSubmit} className="flex w-full max-w-120 flex-col gap-3">
      <Field
        label="Invitee email"
        required
        validationState={errors.email ? "error" : sent ? "success" : "none"}
        validationMessage={errors.email?.message ?? (sent ? `Invitation sent to ${sent}.` : undefined)}
      >
        <Input type="email" autoComplete="email" {...register("email")} />
      </Field>
      <Button type="submit" appearance="primary" loading={isSubmitting} className="self-start">
        Send invitation
      </Button>
    </form>
  );
}
```

### Step-by-step validation with Wizard

Each step's validate calls trigger([...the step's fields]), which returns Promise<boolean>. On false, Wizard blocks the step and shows the error.

```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const PLANS = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro · $99/month" },
  { value: "team", label: "Team · $249/month" },
];

const signUpSchema = z.object({
  fullName: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().min(1, "Enter your email.").pipe(z.email("Enter a valid email address.")),
  password: z.string().min(8, "Password must be at least 8 characters.").regex(/\d/, "Password must include a number."),
  plan: z.string().min(1, "Choose a plan."),
  birthDate: z.date({ error: "Pick your date of birth." }),
  terms: z.boolean().refine((accepted) => accepted, "Accept the terms to continue."),
});

type SignUpValues = z.infer<typeof signUpSchema>;

function WizardFormDemo() {
  const [finished, setFinished] = useState(false);
  const {
    register,
    trigger,
    watch,
    formState: { errors },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    mode: "onTouched",
    defaultValues: { fullName: "", email: "", password: "", plan: "", terms: false },
  });
  const [email, fullName, plan] = watch(["email", "fullName", "plan"]);

  const steps: WizardStep[] = [
    {
      title: "Sign in",
      description: "Email and password",
      // trigger() checks only this step's fields and focuses the first invalid one.
      validate: () => trigger(["email", "password"], { shouldFocus: true }),
      content: (
        <div className="flex flex-col gap-3">
          <Field label="Email" required validationState={errors.email ? "error" : "none"} validationMessage={errors.email?.message}>
            <Input type="email" {...register("email")} />
          </Field>
          <Field label="Password" required validationState={errors.password ? "error" : "none"} validationMessage={errors.password?.message}>
            <Input type="password" {...register("password")} />
          </Field>
        </div>
      ),
    },
    {
      title: "Profile",
      description: "Name and plan",
      validate: () => trigger(["fullName", "plan"], { shouldFocus: true }),
      content: (
        <div className="flex flex-col gap-3">
          <Field label="Full name" required validationState={errors.fullName ? "error" : "none"} validationMessage={errors.fullName?.message}>
            <Input {...register("fullName")} />
          </Field>
          <Field label="Plan" required validationState={errors.plan ? "error" : "none"} validationMessage={errors.plan?.message}>
            <Select {...register("plan")}>
              <option value="">Choose a plan…</option>
              {PLANS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </Select>
          </Field>
        </div>
      ),
    },
    {
      title: "Confirm",
      content: (
        <p className="text-body1 text-foreground-2">
          {fullName} · {email} · Plan: {PLANS.find((item) => item.value === plan)?.label}
        </p>
      ),
    },
  ];

  if (finished) {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-body1 text-foreground-1">Signed up as {fullName}.</p>
        <Button onClick={() => setFinished(false)}>Review</Button>
      </div>
    );
  }

  return <Wizard steps={steps} onFinish={() => setFinished(true)} className="w-full max-w-160" />;
}
```
