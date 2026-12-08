# Forms

## Field around every control

`Field` gives a control its label, hint, required marker and validation message, and wires `id`, `htmlFor`,
`aria-describedby` and `aria-invalid`. Do not build labels and error text by hand.

Incorrect:

```tsx
<div className="space-y-2">
  <label htmlFor="email" className="text-sm font-medium">Email</label>
  <Input id="email" className={error ? "border-red-500" : ""} />
  {error && <p className="text-sm text-red-500">{error}</p>}
</div>
```

Correct:

```tsx
<Field label="Email" required hint="We never share it." validationState={error ? "error" : "none"} validationMessage={error}>
  <Input type="email" name="email" autoComplete="email" />
</Field>
```

- `validationState`: `none | error | warning | success`.
- `orientation="horizontal"` puts the label beside the control.
- `Checkbox`, `Radio` and `Switch` carry their own `label`; wrap them in `Field` only for a hint or an error.
- Lay forms out with `flex flex-col gap-3` (or a grid), not `space-y-*`.

## Choosing the control

| Data | Control |
| --- | --- |
| Short text, email, number | `Input` (`type`, `contentBefore` / `contentAfter` for icons or units) |
| Long text | `Textarea` |
| Password | `PasswordInput` |
| One of up to ~7 options | `RadioGroup` + `Radio` |
| One of many, native | `Select` with `<option>` |
| One or several of many, searchable | `Combobox` (`multiselect`, `freeform`) or `TagPicker` |
| On / off that applies at once | `Switch`; agreeing to something: `Checkbox` |
| Number with steps | `SpinButton`; a range: `Slider` |
| Date, range | `DatePicker`, `DateRangePicker` (dates entry) |
| Time | `TimePicker` |
| Code, OTP | `InputOTP` (`length`) |
| File | `FileUpload` |

## React 19 actions: Form

`Form` runs an `action`, checks the controls' constraints (`required`, `type`, `minLength`, `pattern`…) first, and shows
errors returned by the action in the `Field` whose control has that `name`. A `type="submit"` `Button` inside shows
`loading` while it runs. `FormErrorSummary` lists the errors as links.

```tsx
import { Button, Field, Form, FormErrorSummary, Input } from "yugen-ui";

<Form
  action={async (formData) => {
    const result = await createAccount(formData); // { errors?: { email?: string } }
    return result;
  }}
  className="flex w-full max-w-120 flex-col gap-3"
>
  <FormErrorSummary />
  <Field label="Email" required>
    <Input name="email" type="email" autoComplete="email" />
  </Field>
  <Button type="submit" appearance="primary" className="self-start">Create account</Button>
</Form>
```

## react-hook-form + zod: HookForm

`HookForm` (package: `yugen-ui/form`, source: `@/components/ui/HookForm/HookForm`) takes what `useForm` returns. `Field`
reads the error by the registered name, so no `validationState` is needed. `standardSchemaResolver` accepts zod 4,
valibot or arktype without `@hookform/resolvers`. react-hook-form and zod are optional peers: install them yourself.

```tsx
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { Button, Checkbox, Field, FormErrorSummary, Input } from "yugen-ui";
import { HookForm, standardSchemaResolver } from "yugen-ui/form";

const schema = z.object({
  email: z.string().trim().min(1, "Enter an email address.").pipe(z.email("Enter a valid email address.")),
  terms: z.boolean().refine((accepted) => accepted, "Accept the terms to continue."),
});

function InviteForm() {
  const form = useForm({ resolver: standardSchemaResolver(schema), mode: "onTouched", defaultValues: { email: "", terms: false } });
  return (
    <HookForm form={form} onSubmit={async (values) => { await invite(values); }} className="flex flex-col gap-3">
      <FormErrorSummary />
      <Field label="Email" required>
        <Input type="email" {...form.register("email")} />
      </Field>
      <Controller
        control={form.control}
        name="terms"
        render={({ field }) => (
          <Field name="terms">
            <Checkbox ref={field.ref} label="I agree to the terms" checked={field.value} onCheckedChange={field.onChange} onBlur={field.onBlur} />
          </Field>
        )}
      />
      <Button type="submit" appearance="primary" className="self-start">Send invitation</Button>
    </HookForm>
  );
}
```

- `Input`, `Select` and `Textarea` take `register(name)` directly. Controls that are not native inputs (`Checkbox`,
  `Switch`, `DatePicker`, `Combobox`) go through `Controller`, with `name` on the `Field` and `field.ref` passed on so
  focus can move to the invalid control.
- Server errors: `form.setError("email", { message })`.
- Put error messages in the schema, in the user's language, and say how to fix the problem.
