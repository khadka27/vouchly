import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Vouchly Terms of Service, including strict prohibition of fake or fabricated reviews under the FTC Rule.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main id="main-content" className="flex-1 py-14 sm:py-20">
        <article className="mx-auto max-w-3xl space-y-8 px-4 sm:px-6">
          <header className="border-b border-border pb-6">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Terms of Service
            </h1>
            <p className="mt-2 text-sm text-muted">Effective: December 1, 2026</p>
          </header>

          <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
            <h2 className="font-heading text-xl font-bold text-foreground">
              1. Acceptance of Terms
            </h2>
            <p>
              By creating a Vouchly workspace or embedding a Vouchly Wall of Love, you agree to
              these Terms of Service and our{" "}
              <Link href="/acceptable-use" className="font-medium text-primary hover:underline">
                Acceptable Use Policy
              </Link>
              .
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
            <h2 className="font-heading text-xl font-bold text-foreground">
              2. Strict Prohibition on Fake Reviews (FTC Rule Compliance)
            </h2>
            <p>
              In accordance with the U.S. Federal Trade Commission (FTC) Final Rule on the Use of
              Consumer Reviews and Testimonials (16 CFR Part 465), you agree that you will{" "}
              <strong className="text-foreground">never</strong>:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Submit, buy, generate with AI, or fabricate testimonials that do not come from real customers.</li>
              <li>Pose as a customer or ask employees, friends, or family to leave reviews without disclosing a material connection.</li>
              <li>Alter the wording or star rating of a customer&apos;s submitted testimonial.</li>
              <li>Offer undisclosed compensation or gifts in exchange for strictly positive reviews.</li>
            </ul>
            <p>
              Vouchly enforces these rules technically (owners cannot type reviews on behalf of
              customers) and reserves the right to suspend or terminate any workspace violating this
              section immediately without refund.
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
            <h2 className="font-heading text-xl font-bold text-foreground">
              3. Subscriptions &amp; Billing
            </h2>
            <p>
              Paid plans (Pro and Business) renew automatically on a monthly or annual cycle via
              Stripe unless canceled in the Customer Portal before renewal. Free plans remain free
              within published usage limits.
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
            <h2 className="font-heading text-xl font-bold text-foreground">
              4. Content Ownership &amp; License
            </h2>
            <p>
              Customers grant the receiving business and Vouchly a non-exclusive license to display
              their submitted testimonial when they check the consent box at submission time.
              Businesses remain solely responsible for lawful use of displayed content.
            </p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
