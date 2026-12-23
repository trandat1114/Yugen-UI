import { Checkmark16Filled, Subtract16Regular } from "@fluentui/react-icons";
import { Table, TableBody, TableCell, TableHeader, TableHeaderCell, TableRow } from "@/components/ui";

export const meta = {
  title: "Plan comparison",
  description: "A Table of features by plan, grouped, with a caption; scrolls sideways on small screens",
  order: 27,
  category: "marketing",
  wide: true,
};

const CONTENT = {
  title: "Compare plans",
  caption: "Features included in each plan",
  feature: "Feature",
  included: "Included",
  notIncluded: "Not included",
  plans: ["Starter", "Team", "Business"],
  groups: [
    {
      name: "Workspace",
      rows: [
        { feature: "People", values: ["Up to 5", "Unlimited", "Unlimited"] },
        { feature: "Page history", values: ["7 days", "1 year", "Unlimited"] },
        { feature: "Guests", values: [false, true, true] },
      ],
    },
    {
      name: "Security",
      rows: [
        { feature: "Single sign-on (SSO)", values: [false, false, true] },
        { feature: "Audit log", values: [false, false, true] },
        { feature: "Data residency", values: [false, false, true] },
      ],
    },
    {
      name: "Support",
      rows: [
        { feature: "Help center", values: [true, true, true] },
        { feature: "Priority email", values: [false, true, true] },
      ],
    },
  ] as { name: string; rows: { feature: string; values: (string | boolean)[] }[] }[],
};

export type PricingCompareContent = typeof CONTENT;

export default function PricingCompare({ content = CONTENT, id, level = 2 }: { content?: PricingCompareContent; id?: string; level?: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  const cell = (value: string | boolean) =>
    typeof value === "string" ? (
      value
    ) : value ? (
      <Checkmark16Filled role="img" aria-label={content.included} className="inline text-brand-foreground-1" />
    ) : (
      <Subtract16Regular role="img" aria-label={content.notIncluded} className="inline text-foreground-3" />
    );
  return (
    <section id={id} className="@container px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <Heading className="font-display text-title2 font-semibold text-foreground-1">{content.title}</Heading>
        <div className="mt-8 overflow-x-auto rounded-xlarge border border-stroke-2 bg-background-1" tabIndex={0} role="region" aria-label={content.caption}>
          <Table className="min-w-xl">
            <caption className="sr-only">{content.caption}</caption>
            <TableHeader>
              <TableRow>
                <TableHeaderCell>{content.feature}</TableHeaderCell>
                {content.plans.map((plan) => (
                  <TableHeaderCell key={plan} align="center">
                    {plan}
                  </TableHeaderCell>
                ))}
              </TableRow>
            </TableHeader>
            {content.groups.map((group) => (
              <TableBody key={group.name}>
                <TableRow className="bg-background-2">
                  <TableHeaderCell scope="colgroup" colSpan={content.plans.length + 1} className="text-caption1 font-semibold text-foreground-2">
                    {group.name}
                  </TableHeaderCell>
                </TableRow>
                {group.rows.map((row) => (
                  <TableRow key={row.feature}>
                    <TableHeaderCell scope="row" className="font-normal">
                      {row.feature}
                    </TableHeaderCell>
                    {row.values.map((value, i) => (
                      <TableCell key={content.plans[i]} align="center">
                        {cell(value)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            ))}
          </Table>
        </div>
      </div>
    </section>
  );
}
