"use client";

import { useState } from "react";
import { LockClosed16Regular } from "@fluentui/react-icons";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { Checkbox } from "@/components/ui/Checkbox/Checkbox";
import { Field } from "@/components/ui/Field/Field";
import { Input } from "@/components/ui/Input/Input";
import { Radio, RadioGroup } from "@/components/ui/RadioGroup/RadioGroup";
import { Select } from "@/components/ui/Select/Select";
import { toast } from "@/components/ui/Toast/Toast";

const LINES = [
  { id: "backpack", name: "Trail backpack", detail: "Moss · 24 L", qty: 1, price: 96 },
  { id: "headphones", name: "Aria headphones", detail: "Black", qty: 1, price: 189 },
  { id: "clock", name: "Desk clock", detail: "Oak", qty: 2, price: 42 },
];

const DELIVERY = [
  { value: "standard", label: "Standard", hint: "3–5 working days", price: 0 },
  { value: "express", label: "Express", hint: "Next working day", price: 12 },
];

const TAX = 0.08;
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function CheckoutBlock() {
  const [delivery, setDelivery] = useState("standard");
  const subtotal = LINES.reduce((sum, l) => sum + l.price * l.qty, 0);
  const shipping = DELIVERY.find((d) => d.value === delivery)?.price ?? 0;
  const tax = Math.round(subtotal * TAX * 100) / 100;
  const total = subtotal + shipping + tax;

  return (
    <form
      className="@container w-full"
      onSubmit={(e) => {
        e.preventDefault();
        toast({ intent: "success", title: "Order placed", body: `We emailed your receipt for ${usd.format(total)}.` });
      }}
    >
      <div className="grid gap-5 @3xl:grid-cols-[1fr_20rem]">
        <Card size="large" className="@container gap-6 rounded-xlarge p-5">
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-subtitle2 font-semibold">Contact</legend>
            <Input label="Email" type="email" autoComplete="email" placeholder="name@company.com" required />
            <Checkbox label="Email me about new products and offers" />
          </fieldset>

          <fieldset className="flex flex-col gap-3">
            <legend className="mb-3 text-subtitle2 font-semibold">Shipping address</legend>
            <div className="grid gap-3 @sm:grid-cols-2">
              <Input label="First name" autoComplete="given-name" required />
              <Input label="Last name" autoComplete="family-name" required />
            </div>
            <Input label="Address" autoComplete="street-address" required />
            <div className="grid gap-3 @sm:grid-cols-2 @lg:grid-cols-3">
              <Input label="City" autoComplete="address-level2" required />
              <Input label="Postcode" autoComplete="postal-code" required />
              <Field label="Country">
                <Select autoComplete="country" defaultValue="gb">
                  <option value="gb">United Kingdom</option>
                  <option value="jp">Japan</option>
                  <option value="vn">Vietnam</option>
                </Select>
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-subtitle2 font-semibold">Delivery</legend>
            <RadioGroup aria-label="Delivery" value={delivery} onValueChange={setDelivery} className="grid gap-3 @sm:grid-cols-2">
              {DELIVERY.map((d) => (
                <div
                  key={d.value}
                  className="flex items-start justify-between gap-3 rounded-large border border-stroke-1 p-3 has-checked:border-brand-stroke-1 has-checked:bg-brand-background-2"
                >
                  <Radio value={d.value} label={d.label} />
                  <span className="text-end">
                    <span className="block text-body1 font-semibold tabular-nums">{d.price ? usd.format(d.price) : "Free"}</span>
                    <span className="block text-caption1 text-foreground-3">{d.hint}</span>
                  </span>
                </div>
              ))}
            </RadioGroup>
          </fieldset>
        </Card>

        <Card size="large" className="h-fit gap-4 rounded-xlarge p-5">
          <h3 className="text-subtitle2 font-semibold">Order summary</h3>
          <ul className="flex flex-col gap-3">
            {LINES.map((l) => (
              <li key={l.id} className="flex items-start justify-between gap-3 text-body1">
                <span>
                  <span className="block font-semibold">{`${l.qty} × ${l.name}`}</span>
                  <span className="block text-caption1 text-foreground-3">{l.detail}</span>
                </span>
                <span className="tabular-nums">{usd.format(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="flex flex-col gap-1.5 border-t border-stroke-2 pt-4 text-body1">
            <div className="flex justify-between">
              <dt className="text-foreground-2">Subtotal</dt>
              <dd className="tabular-nums">{usd.format(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-foreground-2">Shipping</dt>
              <dd className="tabular-nums">{shipping ? usd.format(shipping) : "Free"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-foreground-2">Tax (8%)</dt>
              <dd className="tabular-nums">{usd.format(tax)}</dd>
            </div>
            <div className="flex justify-between pt-1 text-subtitle2 font-semibold">
              <dt>Total</dt>
              <dd className="tabular-nums">{usd.format(total)}</dd>
            </div>
          </dl>
          <Button appearance="primary" size="large" type="submit" className="w-full">
            Place order
          </Button>
          <p className="inline-flex items-center justify-center gap-1 text-caption1 text-foreground-3">
            <LockClosed16Regular />
            You pay on the next step, on a secure page.
          </p>
        </Card>
      </div>
    </form>
  );
}
