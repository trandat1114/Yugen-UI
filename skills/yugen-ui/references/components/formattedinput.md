# FormattedInput

FormattedInput formats phone numbers, card numbers and amounts as you type, keeping the caret in place.

- Category: Inputs
- Status: stable
- Docs: https://trandat1114.github.io/Yugen-UI/components/formattedinput

`format="phone"` adds spaces, brackets and dashes from a mask (`#` is one digit; by default from the `locale` region: en-US "(###) ###-####", vi-VN "#### ### ###"). `format="card"` groups 4-4-4-4, American Express 4-6-5. `format="currency"` formats with Intl from `locale` and `currency`, limits the decimals to the currency's own and pads them when you leave the field. Typing, pasting or deleting in the middle keeps the caret in place; Backspace right after a separator deletes the digit before it. `value` / `onValueChange` are the raw value (digits, or a decimal like "1234.5"); with `name`, the form submits the raw value through a hidden input. Takes every Input prop.

## Import

Package mode (`npm i yugen-ui`):

```tsx
import { FormattedInput, getPhoneMask, getCardMask, applyMask } from "yugen-ui";
```

Source mode (files copied by `@yugen-ui/cli` or the shadcn registry):

```tsx
import { FormattedInput, getPhoneMask, getCardMask, applyMask } from "@/components/ui";
```

## Do

- Store and send the raw value; the formatting is only there to make it easier to read.
- Put the country code in `contentBefore` with a fixed mask when the form only takes numbers from one country.
- Check the length / validity (Luhn for card numbers, for example) on submit and show errors through `<Field>`.

## Don't

- Don't use FormattedInput for counts that go up and down. Use SpinButton.
- Don't put digits in the fixed part of a mask; fixed characters are only separators.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `format` | `"phone" \| "card" \| "currency"` | — | Kind of formatting. |
| `value / defaultValue` | `string` | — | Raw value: digits (phone, card) or a decimal like "1234.5" (currency). |
| `onValueChange` | `(value: string, details: { formatted: string }) => void` | — | Called when the raw value changes; details.formatted is the text on screen. |
| `mask` | `string` | — | Mask for phone / card: # is one digit. Defaults by locale (phone) / card type (card). |
| `currency` | `string` | `"USD"` | ISO 4217 currency code for currency. |
| `locale` | `string` | `YugenProvider locale` | Locale for currency and the default phone mask. |
| `name` | `string` | — | Form field name; the form submits the raw value through a hidden input. |
| `label / hint / validationState / validationMessage / size / appearance / contentBefore / contentAfter / rootClassName` | `—` | — | As on Input. |
| `ref` | `Ref<HTMLInputElement>` | — | Points to the visible input. |
| `getPhoneMask(locale) / getCardMask(digits) / applyMask(raw, mask)` | `helper` | — | Default masks and the mask function, usable outside the component. |

## Examples

Examples use source-mode imports; in package mode import the same names from `yugen-ui`.

### FormattedInput

```tsx
function PhoneHero() {
  const [phone, setPhone] = useState("");
  return (
    <div className="flex w-72 flex-col gap-2">
      <Field label="Phone number">
        <FormattedInput format="phone" value={phone} onValueChange={setPhone} />
      </Field>
      <span className="text-caption1 text-foreground-3">Raw value: {phone || "—"}</span>
    </div>
  );
}
```

### Currency

Follows the YugenProvider locale; JPY has no decimals.

```tsx
function CurrencyDemo() {
  const [amount, setAmount] = useState("1250");
  return (
    <div className="flex w-72 flex-col gap-3">
      <Field label="Amount" hint="Pads the decimals when you leave the field">
        <FormattedInput format="currency" currency="USD" value={amount} onValueChange={setAmount} />
      </Field>
      <Field label="Amount in yen">
        <FormattedInput format="currency" currency="JPY" defaultValue="98000" />
      </Field>
      <span className="text-caption1 text-foreground-3">Raw value: {amount || "—"}</span>
    </div>
  );
}
```

### Card number

inputMode numeric and autoComplete "cc-number" are built in.

```tsx
function CardDemo() {
  return (
    <div className="flex w-72 flex-col gap-3">
      <Field label="Card number" hint="American Express groups as 4-6-5">
        <FormattedInput format="card" placeholder="1234 1234 1234 1234" />
      </Field>
      <Field label="Card number (Amex)">
        <FormattedInput format="card" defaultValue="378282246310005" />
      </Field>
    </div>
  );
}
```

### Custom mask & country code

The country code goes in contentBefore, not in the value.

```tsx
function MaskDemo() {
  return (
    <Field label="Mobile number" className="w-72">
      <FormattedInput format="phone" mask="### ### ####" contentBefore={<span className="text-foreground-2">+44</span>} />
    </Field>
  );
}
```

### Form submit

With name, FormData holds the raw value, not the formatted text.

```tsx
function FormDemo() {
  const [sent, setSent] = useState("");
  return (
    <form
      className="flex w-72 flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))));
      }}
    >
      <Field label="Phone">
        <FormattedInput format="phone" name="phone" defaultValue="2025550143" />
      </Field>
      <Field label="Deposit">
        <FormattedInput format="currency" currency="EUR" name="deposit" defaultValue="300" />
      </Field>
      <Button type="submit" appearance="primary" className="self-start">
        Submit
      </Button>
      {sent && <code className="text-caption1 text-foreground-3">{sent}</code>}
    </form>
  );
}
```
