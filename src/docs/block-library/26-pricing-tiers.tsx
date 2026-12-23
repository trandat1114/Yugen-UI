import { useState } from "react";
import { Checkmark16Filled } from "@fluentui/react-icons";
import { Badge, Button, ToggleGroup, ToggleGroupItem } from "@/components/ui";
import { cn } from "@/lib/cn";

export const meta = {
  title: "Pricing tiers",
  description: "Three plans with a monthly / yearly ToggleGroup, the popular plan highlighted",
  order: 26,
  category: "marketing",
  wide: true,
};

const CONTENT = {
  title: "Simple pricing that grows with you",
  lead: "Start free. Upgrade when your team needs more.",
  locale: "en-US",
  currency: "USD",
  period: { label: "Billing period", monthly: "Monthly", yearly: "Yearly", save: "Save 20%" },
  perPerson: "per person / month",
  billedMonthly: "billed monthly",
  /** `{total}`: the price of a year. */
  billedYearly: "{total} per person, billed yearly",
  free: "Free forever",
  popular: "Most popular",
  plans: [
    {
      name: "Starter",
      description: "For small teams trying it out.",
      price: { monthly: 0, yearly: 0 },
      features: ["Up to 5 people", "Unlimited pages", "7 days of history"],
      cta: "Start for free",
      href: "#sign-up",
    },
    {
      name: "Team",
      description: "For teams that write together every day.",
      price: { monthly: 10, yearly: 8 },
      features: ["Unlimited people", "Guests and shared spaces", "1 year of history", "Priority support"],
      cta: "Start a free trial",
      href: "#sign-up",
      featured: true,
    },
    {
      name: "Business",
      description: "For companies with security reviews.",
      price: { monthly: 18, yearly: 15 },
      features: ["Everything in Team", "SSO and audit log", "Data residency", "A named contact"],
      cta: "Contact sales",
      href: "#contact",
    },
  ],
};

export type PricingTiersContent = typeof CONTENT;

export default function PricingTiers({ content = CONTENT, id, level = 2 }: { content?: PricingTiersContent; id?: string; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  const Plan = level === 2 ? "h3" : "h4";
  const [period, setPeriod] = useState<"monthly" | "yearly">("yearly");
  // Whole prices without decimals ($8), others with two ($6.40).
  const money = (amount: number) =>
    new Intl.NumberFormat(content.locale, {
      style: "currency",
      currency: content.currency,
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    }).format(amount);

  return (
    <section id={id} className="@container px-4 py-16 @3xl:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <Heading className="font-display text-title2 font-semibold text-foreground-1 @3xl:text-title1">{content.title}</Heading>
        <p className="mt-3 max-w-xl text-body2 text-foreground-2">{content.lead}</p>
        <ToggleGroup
          type="single"
          value={period}
          // Pressing the selected item again would empty a single group: keep one period selected.
          onValueChange={(value) => value && setPeriod(value as typeof period)}
          aria-label={content.period.label}
          className="mt-8"
        >
          <ToggleGroupItem value="monthly">{content.period.monthly}</ToggleGroupItem>
          <ToggleGroupItem value="yearly" className="gap-2">
            {content.period.yearly}
            <Badge appearance="tint" color="success">
              {content.period.save}
            </Badge>
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
      <ul className="mx-auto mt-10 grid max-w-6xl gap-4 @4xl:grid-cols-3">
        {content.plans.map((plan) => {
          const price = plan.price[period];
          return (
            <li
              key={plan.name}
              className={cn(
                "flex flex-col rounded-3xlarge border bg-background-1 p-6",
                plan.featured ? "border-brand-stroke-1 shadow-8" : "border-stroke-2",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <Plan className="font-display text-subtitle1 font-semibold text-foreground-1">{plan.name}</Plan>
                {plan.featured && (
                  <Badge appearance="filled" color="brand">
                    {content.popular}
                  </Badge>
                )}
              </div>
              <p className="mt-1 text-body1 text-foreground-2">{plan.description}</p>
              <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                <span className="font-display text-title1 font-semibold text-foreground-1 tabular-nums">{money(price)}</span>
                <span className="text-body1 text-foreground-3">{content.perPerson}</span>
              </p>
              <p className="mt-1 min-h-5 text-caption1 text-foreground-3">
                {price === 0
                  ? content.free
                  : period === "yearly"
                    ? content.billedYearly.replace("{total}", money(Math.round(price * 1200) / 100))
                    : content.billedMonthly}
              </p>
              <Button asChild appearance={plan.featured ? "primary" : "secondary"} size="large" className="mt-6 w-full">
                <a href={plan.href}>{plan.cta}</a>
              </Button>
              <ul className="mt-6 flex flex-col gap-2.5 border-t border-stroke-2 pt-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-body1 text-foreground-1">
                    <Checkmark16Filled className="mt-0.5 size-4 shrink-0 text-brand-foreground-1" />
                    {feature}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
