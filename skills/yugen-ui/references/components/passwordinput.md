# PasswordInput

PasswordInput is a password field with a show / hide button, a Caps Lock note and an optional strength meter.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/passwordinput

An Input with `type="password"` and a show / hide button (a toggle button with `aria-pressed`; clicking it keeps focus in the field). When Caps Lock is on while typing, a note appears under the field and is read through a live region. `strength` adds a four-step meter (Weak, Fair, Good, Strong) with a text label, so it doesn't rely on color; `getPasswordStrength` scores by length and character variety, or pass your own scoring function. Takes every Input prop and works inside `<Field>`; built-in strings change through `messages.passwordInput`.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { PasswordInput, getPasswordStrength, type PasswordStrength } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { PasswordInput, getPasswordStrength, type PasswordStrength } from "@/components/ui";
```

## Do

- Set `autoComplete`: "current-password" to sign in, "new-password" to create one, so password managers can fill and suggest.
- Put the password rules in the Field `hint`, before people start typing.
- Check the real strength on the server; the meter is a quick hint.

## Don't

- Don't block pasting into a password field. People using a password manager need it.
- Don't rely on the meter's color alone; keep the text label.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visible / defaultVisible` | `boolean` | `false` | Whether the password shows as text (controlled / uncontrolled). |
| `onVisibleChange` | `(visible: boolean) => void` | — | Called when the show / hide button is pressed. |
| `capsLockWarning` | `boolean` | `true` | Shows a note when Caps Lock is on while typing. |
| `strength` | `boolean \| (password: string) => PasswordStrength` | — | Strength meter: true uses getPasswordStrength, or pass a function that returns 0–4. |
| `getPasswordStrength` | `(password: string) => PasswordStrength` | — | 0 empty · 1 weak · 2 fair · 3 good · 4 strong, by length and character variety. |
| `value / defaultValue / onChange` | `—` | — | As on Input. |
| `label / hint / validationState / validationMessage` | `—` | — | As on Input; or wrap it in <Field>. |
| `size / appearance / contentBefore / contentAfter` | `—` | — | As on Input; contentAfter sits after the show / hide button. |
| `rootClassName` | `string` | — | Class for the outer wrapper (field, meter, note). |
| `ref` | `Ref<HTMLInputElement>` | — | Points to the <input> element. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### PasswordInput

```tsx
function PasswordHero() {
  return (
    <Field label="Password" required className="w-72">
      <PasswordInput autoComplete="current-password" />
    </Field>
  );
}
```

### Strength meter

strength uses getPasswordStrength; the level is announced when it changes.

```tsx
function PasswordStrengthDemo() {
  const [password, setPassword] = useState("");
  return (
    <Field label="New password" hint="12 characters or more, with numbers and symbols" className="w-80">
      <PasswordInput autoComplete="new-password" strength value={password} onChange={(e) => setPassword(e.target.value)} />
    </Field>
  );
}
```

### Your own scoring

Return 0–4 from your own rules; capsLockWarning={false} turns the Caps Lock note off.

```tsx
// Your own scoring: one point per rule met, 0 when empty.
function scorePassword(password: string): PasswordStrength {
  if (!password) return 0;
  const rules = [password.length >= 10, /[A-Z]/.test(password), /\d/.test(password), !/password|123456|qwerty/i.test(password)];
  return Math.max(1, rules.filter(Boolean).length) as PasswordStrength;
}

function PasswordRulesDemo() {
  return (
    <Field label="Admin password" className="w-80">
      <PasswordInput autoComplete="new-password" strength={scorePassword} capsLockWarning={false} />
    </Field>
  );
}
```

### Size, appearance & disabled

As on Input; defaultVisible shows the password from the start.

```tsx
function PasswordSizes() {
  return (
    <div className="flex w-72 flex-col gap-3">
      <PasswordInput size="small" aria-label="Password (small)" defaultValue="sakura-2026" />
      <PasswordInput appearance="filled-darker" aria-label="Password (filled darker)" defaultValue="sakura-2026" defaultVisible />
      <PasswordInput size="large" aria-label="Password (large)" />
      <PasswordInput disabled aria-label="Password (disabled)" defaultValue="sakura-2026" />
    </div>
  );
}
```
