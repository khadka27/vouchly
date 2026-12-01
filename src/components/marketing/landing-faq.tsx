import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const LANDING_FAQS = [
  {
    question: "Can business owners type or edit testimonials on behalf of customers?",
    answer:
      "No. Vouchly enforces a strict real-customer-only policy. Every testimonial must be submitted directly by your customer through your collection link or imported from a verified external source like Google Business Profile. Owners cannot fabricate or alter review text.",
  },
  {
    question: "How does the Verified Customer badge work?",
    answer:
      "When a customer submits a testimonial on your collection page, Vouchly sends a quick one-click confirmation email to the address they provided. Once confirmed, their review automatically receives the Verified Customer badge.",
  },
  {
    question: "Is Vouchly compliant with the FTC rule on fake reviews?",
    answer:
      "Yes. Our platform is built from the ground up to support the FTC Final Rule on Consumer Reviews and Testimonials (16 CFR Part 465). We prohibit fabricated reviews, disallow owner-written testimonials, require public display consent, and provide a public Report Abuse link on every wall.",
  },
  {
    question: "Will the embed widget slow down my website?",
    answer:
      "No. The Vouchly embed loader is under 15 KB, lazy-loaded, and reserves height cleanly to prevent layout shift (CLS). It works seamlessly in WordPress, Shopify, Wix, Squarespace, Webflow, and custom sites.",
  },
  {
    question: "Do my customers need to create an account to leave a review?",
    answer:
      "Never. Your customers simply open your branded /r/ link on their phone or computer, pick a star rating, write a few sentences (guided by helpful prompts), and submit in under 60 seconds.",
  },
  {
    question: "Can I try Vouchly for free before upgrading?",
    answer:
      "Yes! Our Free plan gives you 1 Wall of Love, 1 collection link, and up to 15 approved testimonials with no time limit and no credit card required.",
  },
];

export function LandingFaq() {
  return (
    <section id="faq" className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-3 text-base text-muted">
            Everything small business owners ask before launching their Wall of Love.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-surface px-6 py-2 shadow-soft">
          <Accordion type="single" collapsible className="w-full">
            {LANDING_FAQS.map((item, idx) => (
              <AccordionItem key={item.question} value={`faq-${idx}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
