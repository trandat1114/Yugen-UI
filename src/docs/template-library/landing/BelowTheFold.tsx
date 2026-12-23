import * as React from "react";
import { Toaster } from "@/components/ui";
import FaqBlock from "@/docs/block-library/29-faq";
import FeaturesGrid from "@/docs/block-library/23-features-grid";
import PricingTiers from "@/docs/block-library/26-pricing-tiers";
import TestimonialsBlock from "@/docs/block-library/28-testimonials";
import { type SectionId, useLanding } from "./context";
import { SignUpSection } from "./SignUpSection";

/** Wraps a block: the id that in-page links (/#pricing) point to, kept clear of the sticky header. */
function Anchor({ section, children }: { section?: SectionId; children: React.ReactNode }) {
  const { sectionId } = useLanding();
  return (
    <div id={section && sectionId(section)} className="scroll-mt-16">
      {children}
    </div>
  );
}

// The sections are blocks from the Yugen UI block library (src/components/blocks/, `yugen add block-<name>`): the text
// comes from the content files, and headings start one level lower in the embedded preview.
function Features() {
  const { t, embedded } = useLanding();
  return (
    <Anchor section="features">
      <FeaturesGrid content={t.features} level={embedded ? 3 : 2} />
    </Anchor>
  );
}

function Pricing() {
  const { t, embedded } = useLanding();
  return (
    <Anchor section="pricing">
      <PricingTiers content={{ ...t.pricing, locale: t.locale, currency: t.currency }} level={embedded ? 3 : 2} />
    </Anchor>
  );
}

function Testimonials() {
  const { t, embedded } = useLanding();
  return (
    <Anchor>
      <TestimonialsBlock content={t.testimonials} level={embedded ? 3 : 2} />
    </Anchor>
  );
}

function Faq() {
  const { t, embedded } = useLanding();
  return (
    <Anchor section="faq">
      <FaqBlock content={t.faq} level={embedded ? 3 : 2} />
    </Anchor>
  );
}

const SECTIONS = [Features, Pricing, Testimonials, Faq, SignUpSection];

/**
 * Everything under the first screen, in its own chunk: the hero shows without waiting for the Accordion, the form and the
 * pricing switch. Sections are added one per frame, so the browser styles and lays out one at a time instead of all of
 * them in a single long task.
 */
export default function BelowTheFold() {
  const { embedded } = useLanding();
  const [count, setCount] = React.useState(1);
  const done = count === SECTIONS.length;

  React.useEffect(() => {
    if (done) return;
    let timer = 0;
    const frame = requestAnimationFrame(() => {
      timer = window.setTimeout(() => setCount((c) => c + 1));
    });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [count, done]);

  // A link such as /#pricing: the section did not exist yet when the browser looked for it.
  React.useEffect(() => {
    if (!done || embedded || !window.location.hash) return;
    document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView();
  }, [done, embedded]);

  return (
    <>
      {SECTIONS.slice(0, count).map((Section, i) => (
        <Section key={i} />
      ))}
      {/* For the sign-up toast. The embedded preview uses the host page's Toaster. */}
      {!embedded && <Toaster position="bottom-end" />}
    </>
  );
}
