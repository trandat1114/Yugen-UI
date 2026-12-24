"use client";

import { useState } from "react";
import { Add16Regular, Backpack24Regular, Clock24Regular, Delete20Regular, Headphones24Regular, Subtract16Regular } from "@fluentui/react-icons";
import { Button } from "@/components/ui/Button/Button";
import { ButtonGroup } from "@/components/ui/ButtonGroup/ButtonGroup";
import { Card } from "@/components/ui/Card/Card";
import { Input } from "@/components/ui/Input/Input";
import { ProgressBar } from "@/components/ui/ProgressBar/ProgressBar";

const ITEMS = [
  { id: "backpack", icon: Backpack24Regular, name: "Trail backpack", variant: "Moss · 24 L", price: 96, qty: 1 },
  { id: "headphones", icon: Headphones24Regular, name: "Aria headphones", variant: "Black", price: 189, qty: 1 },
  { id: "clock", icon: Clock24Regular, name: "Desk clock", variant: "Oak", price: 42, qty: 2 },
];

const FREE_SHIPPING = 400;
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function CartBlock() {
  const [items, setItems] = useState(ITEMS);
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState(0);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const left = Math.max(0, FREE_SHIPPING - subtotal);
  const change = (id: string, by: number) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + by } : i)).filter((i) => i.qty > 0));

  return (
    <Card size="large" className="w-full gap-4 rounded-xlarge p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-subtitle1 font-semibold">Your cart</h3>
        <span className="text-caption1 text-foreground-3">{`${items.reduce((n, i) => n + i.qty, 0)} items`}</span>
      </div>

      <ProgressBar
        value={Math.min(subtotal, FREE_SHIPPING)}
        max={FREE_SHIPPING}
        color={left === 0 ? "success" : "brand"}
        label={left === 0 ? "Shipping is free" : `Add ${usd.format(left)} more for free shipping`}
      />

      <ul className="flex flex-col">
        {items.map(({ id, icon: Icon, name, variant, price, qty }) => (
          <li key={id} className="flex items-center gap-3 border-t border-stroke-2 py-3 first:border-t-0">
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-large bg-background-3 text-foreground-2">
              <Icon />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-body1 font-semibold">{name}</p>
              <p className="text-caption1 text-foreground-3">{variant}</p>
              <div className="mt-1.5 flex items-center gap-2">
                <ButtonGroup>
                  <Button size="small" icon={<Subtract16Regular />} aria-label={`One fewer ${name}`} onClick={() => change(id, -1)} />
                  <Button size="small" icon={<Add16Regular />} aria-label={`One more ${name}`} onClick={() => change(id, 1)} disabled={qty === 9} />
                </ButtonGroup>
                <span className="min-w-5 text-center text-body1 tabular-nums" aria-live="polite">
                  <span className="sr-only">Quantity: </span>
                  {qty}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-body1 font-semibold tabular-nums">{usd.format(price * qty)}</span>
              <Button appearance="subtle" size="small" icon={<Delete20Regular />} aria-label={`Remove ${name}`} onClick={() => change(id, -qty)} />
            </div>
          </li>
        ))}
        {items.length === 0 && <li className="py-6 text-center text-body1 text-foreground-3">Your cart is empty.</li>}
      </ul>

      <form
        className="flex flex-col gap-1"
        onSubmit={(e) => {
          e.preventDefault();
          setDiscount(code.trim().toUpperCase() === "SPRING10" ? 0.1 : 0);
        }}
      >
        <div className="flex items-end gap-2">
          <Input label="Promo code" placeholder="SPRING10" rootClassName="flex-1" value={code} onChange={(e) => setCode(e.target.value)} />
          <Button type="submit">Apply</Button>
        </div>
        <p role="status" className="text-caption1 text-success-foreground-1">
          {discount > 0 && "10% off applied."}
        </p>
      </form>

      <dl className="flex flex-col gap-1.5 border-t border-stroke-2 pt-4 text-body1">
        <div className="flex justify-between">
          <dt className="text-foreground-2">Subtotal</dt>
          <dd className="tabular-nums">{usd.format(subtotal)}</dd>
        </div>
        {discount > 0 && (
          <div className="flex justify-between">
            <dt className="text-foreground-2">Discount</dt>
            <dd className="tabular-nums text-success-foreground-1">−{usd.format(subtotal * discount)}</dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt className="text-foreground-2">Shipping</dt>
          <dd>{left === 0 ? "Free" : "Calculated at checkout"}</dd>
        </div>
        <div className="flex justify-between pt-1 text-subtitle2 font-semibold">
          <dt>Total</dt>
          <dd className="tabular-nums">{usd.format(subtotal * (1 - discount))}</dd>
        </div>
      </dl>

      <Button appearance="primary" size="large" className="w-full" disabled={items.length === 0}>
        Check out
      </Button>
    </Card>
  );
}
