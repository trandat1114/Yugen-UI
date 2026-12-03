# Form

Form checks input before it is sent and shows errors in each Field by name and in a summary at the top, with React 19 actions or react-hook-form.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/form

Form runs React 19 actions (action, useActionState, useFormStatus). Before the action runs, Form checks the controls' constraints (required, type, pattern, minLength, min / max…) with messages from messages.form, so they are translated with the rest. Errors the action returns ({ errors: { email: "…" } }) or the errors prop show in the Field whose control has that name, with no validationState / validationMessage. After a failed submit, focus moves to the first invalid control and Form keeps what people typed; a type="submit" Button inside is loading while the form submits. FormErrorSummary lists the errors as links to each control (WCAG 3.3.1) and is read to screen readers after each submit. For react-hook-form, use HookForm from yugen-ui/form (react-hook-form is an optional peer) and standardSchemaResolver for any Standard Schema validator: zod 4, valibot, arktype.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { Form, FormErrorSummary, Field, Input, Button } from "yugen-ui";
// react-hook-form (optional): npm i react-hook-form
import { HookForm, standardSchemaResolver } from "yugen-ui/form";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { Form, FormErrorSummary, Field, Input, Button } from "@/components/ui";
// react-hook-form (optional): npm i react-hook-form
import { HookForm, standardSchemaResolver } from "@/components/ui/HookForm/HookForm";
```

## Do

- Give every control a name: Field finds its error by name, and so do FormData and react-hook-form.
- Put FormErrorSummary at the top of a long form so people see every error after submitting.
- Check again on the server and return errors by name; an error about the whole form uses a key that is not a control name (form).

## Don't

- Don't disable the submit button while the form is invalid. Let people click it and see the specific errors.
- Don't pass validationState / validationMessage to a Field inside Form, unless you want to show a different state yourself.
- Don't nest forms; each Form is one <form> element.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `action` | `string \| (formData: FormData) => FormActionResult \| void \| Promise<…>` | — | React 19 action (also the formAction of useActionState) or a URL. Return { errors } to show errors by name. |
| `errors` | `FormErrors` | — | Errors by name, e.g. state.errors of useActionState. Hidden when the control changes, shown again when the prop's value changes. |
| `validate` | `(formData: FormData) => FormErrors \| void` | — | Checks of your own on submit, after the controls' constraints; its message wins over the constraint message of the same name. |
| `noValidate` | `boolean` | `false` | Skips the constraint checks (validate still runs). The browser's own error bubbles never show. |
| `FormErrorSummary.title` | `ReactNode` | — | Heading. Default: messages.form.summaryTitle(number of errors). |
| `HookForm.form` | `UseFormReturn` | — | What useForm() returns. HookForm also provides it to useFormContext(). |
| `HookForm.onSubmit / onInvalid` | `SubmitHandler / SubmitErrorHandler` | — | As in handleSubmit(onSubmit, onInvalid). The submit button is loading until onSubmit finishes. |
| `standardSchemaResolver(schema)` | `(schema: StandardSchema) => Resolver` | — | Resolver for any Standard Schema validator: the first issue of each field; an issue with no path goes to errors.root. |
| `Field.name` | `string` | — | Name of the control whose error Field shows. Default: the child control's name. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### Form

```tsx
const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/** Stands in for your API: "taken@example.com" already has an account. */
async function createAccount(formData: FormData): Promise<FormActionResult> {
  await wait(800);
  if (formData.get("email") === "taken@example.com") {
    return { errors: { email: "This email already has an account. Sign in instead." } };
  }
  return {};
}

function SignUpForm() {
  const [created, setCreated] = useState<string | null>(null);

  return (
    <Form
      action={async (formData) => {
        setCreated(null);
        const result = await createAccount(formData);
        if (!result.errors) setCreated(String(formData.get("name")));
        return result;
      }}
      className="flex w-full max-w-120 flex-col gap-3"
    >
      <FormErrorSummary />
      <Field label="Full name" required>
        <Input name="name" autoComplete="name" />
      </Field>
      <Field label="Email" required hint='Try "taken@example.com" to see an error from the action.'>
        <Input name="email" type="email" autoComplete="email" />
      </Field>
      <Field label="Password" required hint="At least 8 characters.">
        <Input name="password" type="password" minLength={8} autoComplete="new-password" />
      </Field>
      <Button type="submit" appearance="primary" className="self-start">
        Create account
      </Button>
      {created && (
        <p role="status" className="text-body1 text-success-foreground-1">
          Account created for {created}.
        </p>
      )}
    </Form>
  );
}
```

### useActionState and the errors prop

The state of useActionState goes into errors. An error hides when people change that control and comes back with the next result; after a successful save React resets the form to defaultValue.

```tsx
const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

type ProfileState = { errors?: FormErrors; saved?: string };

async function saveProfile(_previous: ProfileState, formData: FormData): Promise<ProfileState> {
  await wait(800);
  const handle = String(formData.get("handle"));
  if (handle === "admin") return { errors: { handle: "This handle is taken. Pick another one." } };
  return { saved: handle };
}

function ProfileForm() {
  const [state, formAction] = useActionState(saveProfile, {});

  return (
    <Form action={formAction} errors={state.errors} className="flex w-full max-w-120 flex-col gap-3">
      <Field label="Handle" required hint='3 to 20 lowercase letters, digits or dashes. "admin" is taken.'>
        <Input name="handle" pattern="[a-z0-9-]+" minLength={3} maxLength={20} defaultValue={state.saved} />
      </Field>
      <Button type="submit" appearance="primary" className="self-start">
        Save
      </Button>
      {state.saved && (
        <p role="status" className="text-body1 text-success-foreground-1">
          Saved as @{state.saved}.
        </p>
      )}
    </Form>
  );
}
```

### Checks of your own with validate

validate gets the FormData and runs after the controls' constraints: use it for checks across fields, like confirming a password.

```tsx
const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

function checkPasswords(formData: FormData): FormErrors {
  return { confirm: formData.get("confirm") === formData.get("password") ? null : "The two passwords don't match." };
}

function PasswordForm() {
  const [changed, setChanged] = useState(false);

  return (
    <Form
      validate={checkPasswords}
      action={async () => {
        await wait(800);
        setChanged(true);
      }}
      className="flex w-full max-w-120 flex-col gap-3"
    >
      <Field label="New password" required hint="At least 8 characters.">
        <Input name="password" type="password" minLength={8} autoComplete="new-password" />
      </Field>
      <Field label="Confirm the password" required>
        <Input name="confirm" type="password" autoComplete="new-password" />
      </Field>
      <Button type="submit" appearance="primary" className="self-start">
        Change password
      </Button>
      {changed && (
        <p role="status" className="text-body1 text-success-foreground-1">
          Password changed.
        </p>
      )}
    </Form>
  );
}
```

### react-hook-form + zod

HookForm takes what useForm returns. standardSchemaResolver uses a zod schema (or valibot, arktype) without @hookform/resolvers. Field reads the error by the name from register; for a control in a Controller, set name on the Field.

```tsx
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { HookForm, standardSchemaResolver } from "@/components/ui/HookForm/HookForm";

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

const PLANS = [
  { value: "free", label: "Free" },
  { value: "pro", label: "Pro · $99/month" },
  { value: "team", label: "Team · $249/month" },
];

const inviteSchema = z.object({
  name: z.string().trim().min(2, "Enter a name of at least 2 characters."),
  email: z.string().trim().min(1, "Enter an email address.").pipe(z.email("Enter a valid email address.")),
  plan: z.string().min(1, "Choose a plan."),
  terms: z.boolean().refine((accepted) => accepted, "Accept the terms to continue."),
});

function InviteForm() {
  const [invited, setInvited] = useState<string | null>(null);
  const form = useForm({
    resolver: standardSchemaResolver(inviteSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", plan: "", terms: false },
  });

  return (
    <HookForm
      form={form}
      onSubmit={async (values) => {
        setInvited(null);
        await wait(800);
        if (values.email === "taken@example.com") {
          form.setError("email", { message: "This person is already a member." });
          return;
        }
        setInvited(values.email);
      }}
      className="flex w-full max-w-120 flex-col gap-3"
    >
      <FormErrorSummary />
      <Field label="Name" required>
        <Input autoComplete="name" {...form.register("name")} />
      </Field>
      <Field label="Email" required hint='"taken@example.com" is already a member.'>
        <Input type="email" autoComplete="email" {...form.register("email")} />
      </Field>
      <Field label="Plan" required>
        <Select {...form.register("plan")}>
          <option value="">Choose a plan…</option>
          {PLANS.map((plan) => (
            <option key={plan.value} value={plan.value}>
              {plan.label}
            </option>
          ))}
        </Select>
      </Field>
      <Controller
        control={form.control}
        name="terms"
        render={({ field }) => (
          <Field name="terms">
            <Checkbox
              ref={field.ref}
              label="I agree to the terms of use"
              checked={field.value}
              onCheckedChange={field.onChange}
              onBlur={field.onBlur}
            />
          </Field>
        )}
      />
      <Button type="submit" appearance="primary" className="self-start">
        Send invitation
      </Button>
      {invited && (
        <p role="status" className="text-body1 text-success-foreground-1">
          Invitation sent to {invited}.
        </p>
      )}
    </HookForm>
  );
}
```
