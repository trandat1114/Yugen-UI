"use client";

import { useState } from "react";
import { Backpack48Regular, Clock48Regular, Glasses48Regular, Headphones48Regular, Heart20Filled, Heart20Regular } from "@fluentui/react-icons";
import { Badge } from "@/components/ui/Badge/Badge";
import { Button } from "@/components/ui/Button/Button";
import { Card } from "@/components/ui/Card/Card";
import { RatingDisplay } from "@/components/ui/Rating/Rating";
import { Select } from "@/components/ui/Select/Select";
import { toast } from "@/components/ui/Toast/Toast";
import { cn } from "@/lib/cn";

const PRODUCTS = [
  { id: "headphones", icon: Headphones48Regular, tone: "bg-brand-background-2", name: "Aria headphones", price: 189, was: 229, rating: 4.6, reviews: 212 },
  { id: "backpack", icon: Backpack48Regular, tone: "bg-success-background-1", name: "Trail backpack 24 L", price: 96, rating: 4.8, reviews: 87 },
  { id: "clock", icon: Clock48Regular, tone: "bg-warning-background-1", name: "Desk clock", price: 42, rating: 4.2, reviews: 35 },
  { id: "glasses", icon: Glasses48Regular, tone: "bg-background-3", name: "Reading glasses", price: 58, rating: 4.5, reviews: 140 },
];

type Sort = "popular" | "low" | "high";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function ProductGridBlock() {
  const [sort, setSort] = useState<Sort>("popular");
  const [saved, setSaved] = useState<string[]>([]);
  const items = [...PRODUCTS].sort((a, b) => (sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : b.reviews - a.reviews));

  return (
    <section className="@container w-full">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-subtitle1 font-semibold">New this season</h3>
          <p className="mt-0.5 text-body1 text-foreground-3">Free shipping on orders over $50.</p>
        </div>
        <Select aria-label="Sort by" className="w-48" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
          <option value="popular">Most reviewed</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </Select>
      </div>

      <ul className="grid gap-4 @md:grid-cols-2 @3xl:grid-cols-4">
        {items.map((p) => {
          const isSaved = saved.includes(p.id);
          return (
            <li key={p.id}>
              <Card className="h-full gap-3 rounded-xlarge p-3">
                <div className={cn("relative flex aspect-square items-center justify-center rounded-large text-foreground-2", p.tone)}>
                  <p.icon aria-hidden />
                  {p.was && (
                    <Badge appearance="filled" color="danger" className="absolute inset-s-2 top-2">
                      Sale
                    </Badge>
                  )}
                  <Button
                    appearance="subtle"
                    size="small"
                    shape="circular"
                    className="absolute inset-e-2 top-2"
                    icon={isSaved ? <Heart20Filled className="text-danger-foreground-1" /> : <Heart20Regular />}
                    aria-label={`Save ${p.name}`}
                    aria-pressed={isSaved}
                    onClick={() => setSaved((prev) => (isSaved ? prev.filter((id) => id !== p.id) : [...prev, p.id]))}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1 px-1">
                  <h4 className="text-body1 font-semibold">
                    <a href="#" className="hover:underline">
                      {p.name}
                    </a>
                  </h4>
                  <RatingDisplay value={p.rating} count={p.reviews} size="small" compact />
                  <p className="mt-auto flex items-baseline gap-2 pt-1">
                    <span className="text-subtitle2 font-semibold tabular-nums">{usd.format(p.price)}</span>
                    {p.was && (
                      <s className="text-caption1 text-foreground-3 tabular-nums">
                        <span className="sr-only">Was </span>
                        {usd.format(p.was)}
                      </s>
                    )}
                  </p>
                </div>
                <Button className="w-full" onClick={() => toast({ intent: "success", title: "Added to cart", body: p.name })}>
                  Add to cart
                </Button>
              </Card>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
