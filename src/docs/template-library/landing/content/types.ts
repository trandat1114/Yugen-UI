import type { YugenMessagesInput, YugenTheme } from "@/components/ui";
import type { FaqContent } from "@/docs/block-library/29-faq";
import type { FeaturesGridContent } from "@/docs/block-library/23-features-grid";
import type { PricingTiersContent } from "@/docs/block-library/26-pricing-tiers";
import type { TestimonialsContent } from "@/docs/block-library/28-testimonials";

/**
 * Every string on the page, and what the SEO plugin in vite.config.ts writes into <head> (title, description, the plans
 * as JSON-LD offers). One file per language; `content/index.ts` picks the one the app and the build use.
 */
export interface Content {
  lang: "en" | "vi";
  /** Built-in strings of Yugen components: messagesVi for Vietnamese, empty = English defaults. Kept in the language
   * file so `create --lang vi` (which deletes en.ts) drops the English set from the bundle. */
  messages?: YugenMessagesInput;
  /** Numbers and prices (also `locale` on YugenProvider) and `og:locale`. */
  locale: "en-US" | "vi-VN";
  /** ISO 4217 code of every price on the page and in the JSON-LD offers. */
  currency: string;
  product: {
    name: string;
    /** <title> and og:title. */
    title: string;
    /** <meta name="description">, og:description and the JSON-LD description. */
    description: string;
  };
  nav: { label: string; features: string; pricing: string; faq: string; signUp: string; footer: string };
  appearance: { label: string; themes: Record<YugenTheme, string> };
  hero: {
    badge: string;
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    note: string;
    /** The product picture drawn in HTML next to the title. */
    shot: {
      label: string;
      spaces: string[];
      notes: string[];
      title: string;
      meta: string;
      body: string;
      tasks: string[];
      comment: { author: string; text: string };
    };
  };
  logos: { title: string };
  /** The sections below the hero are blocks (src/components/blocks/); each takes its text in this shape. */
  features: FeaturesGridContent;
  /** Prices per person per month in `currency` (0 = free); the block takes `locale` and `currency` from above. */
  pricing: Omit<PricingTiersContent, "locale" | "currency">;
  testimonials: TestimonialsContent;
  faq: FaqContent;
  signUp: {
    title: string;
    lead: string;
    points: string[];
    form: {
      label: string;
      name: string;
      email: string;
      emailHint: string;
      teamSize: string;
      teamSizePlaceholder: string;
      teamSizes: string[];
      consent: string;
      submit: string;
      submitting: string;
    };
    errors: { name: string; emailRequired: string; email: string; teamSize: string; consent: string };
    success: { title: string; body: (email: string) => string };
  };
  footer: { tagline: string; madeWith: string; sample: string };
  /** 404 page (StatusPage): the way back. Its title and description are Yugen built-in strings (`messages.statusPage`). */
  notFound: { home: string };
}
