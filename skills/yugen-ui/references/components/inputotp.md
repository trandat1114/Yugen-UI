# InputOTP

InputOTP collects a one-time passcode, one character per box.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/inputotp

Typing moves to the next box, Backspace goes back to the previous one, pasting (Ctrl+V) fills in the whole code, and onComplete runs once every box is filled. The boxes share Input's styling; the first one has autocomplete="one-time-code" so the browser can fill in a code received by SMS.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { InputOTP } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { InputOTP } from "@/components/ui";
```

## Do

- Say where the code was sent (“Code sent to 09xx xxx 678”).
- Verify automatically through onComplete once the code is complete, instead of making people press a button.
- Split long codes into groups (groups) so they are easier to read and check.

## Don't

- Don't use InputOTP for passwords or long data. Use Input.
- Don't clear the whole code when one character is wrong; let people fix individual boxes.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `length` | `number` | `6` | Number of boxes. |
| `value / defaultValue` | `string` | — | Current code. |
| `onValueChange` | `(value: string) => void` | — | Called whenever the code changes. |
| `onComplete` | `(code: string) => void` | — | Called when length characters have been entered. |
| `pattern` | `"digits" \| "alphanumeric" \| RegExp` | `"digits"` | Allowed characters. |
| `groups / separator` | `number[] / ReactNode` | — | Box groups and the element between them. |
| `size` | `"small" \| "medium" \| "large"` | `"medium"` | Box size 32 / 40 / 48px. |
| `disabled, name, autoFocus` | `—` | — | name adds a hidden input that holds the code when the form is submitted. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### InputOTP

```tsx
<InputOTP aria-label="Verification code" groups={[3, 3]} />
```

### onComplete

Called when all 6 digits are entered.

```tsx
const [code, setCode] = useState("");

<div className="flex flex-col items-center gap-2">
  <InputOTP aria-label="One-time code" onComplete={setCode} />
  <span className="text-caption1 text-foreground-3">{code ? "Entered code " + code : "Enter all 6 digits"}</span>
</div>
```

### Letters and digits

pattern="alphanumeric", length={4}.

```tsx
<InputOTP aria-label="Referral code" length={4} pattern="alphanumeric" size="large" />
```

### In a Field, with an error

Field links the label to the first box and passes aria-invalid to every box.

```tsx
<Field label="Verification code" validationState="error" validationMessage="That code is incorrect. Try again.">
  <InputOTP defaultValue="123" />
</Field>
```

### Size & disabled

small (32px) and disabled. medium (40px) is the default; large (48px) is in the Letters and digits example.

```tsx
<InputOTP aria-label="Small" size="small" length={4} />
<InputOTP aria-label="Disabled" length={4} defaultValue="42" disabled />
```
