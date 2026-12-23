"use client";

import { useState } from "react";
import { ArrowUndo20Regular, Backpack48Regular, Heart20Regular, VehicleTruckProfile20Regular } from "@fluentui/react-icons";
import { Badge } from "@/components/ui/Badge/Badge";
import { Button } from "@/components/ui/Button/Button";
import { ColorSwatch, SwatchPicker } from "@/components/ui/SwatchPicker/SwatchPicker";
import { Field } from "@/components/ui/Field/Field";
import { RatingDisplay } from "@/components/ui/Rating/Rating";
import { SpinButton } from "@/components/ui/SpinButton/SpinButton";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/ToggleGroup/ToggleGroup";
import { toast } from "@/components/ui/Toast/Toast";
import { cn } from "@/lib/cn";

const COLORS = [
  { value: "moss", label: "Moss", swatch: "#5f7a5a" },
  { value: "sand", label: "Sand", swatch: "#d8c3a0" },
  { value: "charcoal", label: "Charcoal", swatch: "#3b3f45" },
];

const SIZES = [
  { value: "18", label: "18 L", price: 84 },
  { value: "24", label: "24 L", price: 96 },
  { value: "32", label: "32 L", price: 112 },
];

const VIEWS = ["Front", "Side", "Back"];

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function ProductDetailBlock() {
  const [color, setColor] = useState("moss");
  const [size, setSize] = useState("24");
  const [view, setView] = useState(0);
  const [quantity, setQuantity] = useState<number | null>(1);
  const picked = COLORS.find((c) => c.value === color) ?? COLORS[0];
  const price = SIZES.find((s) => s.value === size)?.price ?? SIZES[1].price;

  return (
    <section className="@container w-full rounded-xlarge bg-background-1 p-5 shadow-4">
      <div className="grid gap-6 @3xl:grid-cols-2 @3xl:gap-10">
        <div className="flex flex-col gap-3">
          <div
            role="img"
            aria-label={`Trail backpack, ${picked.label}, ${VIEWS[view]}`}
            className="flex aspect-square items-center justify-center rounded-xlarge bg-background-3"
          >
            <Backpack48Regular aria-hidden className={cn("size-32", view === 1 && "scale-x-75", view === 2 && "-scale-x-100")} style={{ color: picked.swatch }} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {VIEWS.map((v, i) => (
              <button
                key={v}
                type="button"
                aria-label={v}
                aria-pressed={i === view}
                onClick={() => setView(i)}
                className={cn(
                  "flex aspect-4/3 items-center justify-center rounded-large border-2 bg-background-3",
                  i === view ? "border-brand-stroke-1" : "border-transparent hover:border-stroke-1",
                )}
              >
                <Backpack48Regular aria-hidden className={cn(i === 1 && "scale-x-75", i === 2 && "-scale-x-100")} style={{ color: picked.swatch }} />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <Badge appearance="tint" color="success">
              In stock
            </Badge>
            <h3 className="mt-2 font-display text-title2 font-semibold">Trail backpack</h3>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <span className="text-title3 font-semibold tabular-nums">{usd.format(price)}</span>
              <RatingDisplay value={4.8} count={87} size="small" />
            </div>
            <p className="mt-3 text-body1 text-foreground-2">
              Water-resistant canvas, a padded laptop sleeve and side pockets that fit a full bottle. Carry-on size up to 24 L.
            </p>
          </div>

          <Field label={`Color: ${picked.label}`}>
            <SwatchPicker aria-label="Color" selectedValue={color} onSelectionChange={setColor}>
              {COLORS.map((c) => (
                <ColorSwatch key={c.value} value={c.value} color={c.swatch} aria-label={c.label} />
              ))}
            </SwatchPicker>
          </Field>

          <div>
            <p className="mb-1.5 text-body1 font-semibold" id="pd-size">
              Size
            </p>
            <ToggleGroup type="single" aria-labelledby="pd-size" value={size} onValueChange={(v) => v && setSize(v)}>
              {SIZES.map((s) => (
                <ToggleGroupItem key={s.value} value={s.value}>
                  {s.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <Field label="Quantity">
              <SpinButton className="w-24" min={1} max={9} value={quantity} onValueChange={setQuantity} />
            </Field>
            <Button
              appearance="primary"
              className="flex-1"
              onClick={() =>
                toast({ intent: "success", title: "Added to cart", body: `${quantity ?? 1} × Trail backpack, ${picked.label}, ${size} L` })
              }
            >
              Add to cart
            </Button>
            <Button icon={<Heart20Regular />} aria-label="Save for later" />
          </div>

          <ul className="flex flex-col gap-2 border-t border-stroke-2 pt-4 text-body1 text-foreground-2">
            <li className="flex items-center gap-2">
              <VehicleTruckProfile20Regular className="shrink-0 text-foreground-3" />
              Free delivery in 2–4 working days
            </li>
            <li className="flex items-center gap-2">
              <ArrowUndo20Regular className="shrink-0 text-foreground-3" />
              Free returns within 30 days
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
