import type { Metadata } from "next";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { PricingSection } from "@/components/marketing/pricing-section";
import { LANDING_FAQS, LandingFaq } from "@/components/marketing/landing-faq";
import { JsonLd } from "@/components/marketing/json-ld";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Start free with 15 real customer testimonials. Upgrade to Pro or Business for video reviews, custom domains, and team seats.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: LANDING_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <JsonLd data={faqSchema} />
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <section className="pt-14 pb-2 text-center sm:pt-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Badge variant="default" className="mb-4">
              Transparent Pricing
            </Badge>
            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Fair pricing built for small businesses
            </h1>
            <p className="mt-4 text-base text-muted sm:text-lg">
              Start free with zero credit card required. Upgrade when you need video testimonials,
              custom domains, or multi-location team access.
            </p>
          </div>
        </section>

        <PricingSection showHeader={false} />

        <div className="border-t border-border bg-surface/60">
          <LandingFaq />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
