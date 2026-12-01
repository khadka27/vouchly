import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SITE_META } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Vouchly collects, uses, protects, exports, and deletes account and testimonial data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main id="main-content" className="flex-1 py-14 sm:py-20">
        <article className="mx-auto max-w-3xl space-y-8 px-4 sm:px-6">
          <header className="border-b border-border pb-6">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-sm text-muted">Last updated: December 1, 2026</p>
          </header>

          <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
            <h2 className="font-heading text-xl font-bold text-foreground">
              1. Information We Collect
            </h2>
            <p>
              <strong className="text-foreground">Business account holders:</strong> When you create
              a Vouchly account, we collect your name, business email address, workspace details,
              and billing metadata handled securely through Stripe.
            </p>
            <p>
              <strong className="text-foreground">Customers submitting testimonials:</strong> When a
              customer submits a review on a business&apos;s <code className="font-mono">/r/</code>{" "}
              page, we collect their rating, review text, optional photo or video, name, optional
              job title/company, email address (solely for email verification and fraud prevention),
              and explicit consent timestamp for public display. Customer email addresses are never
              displayed on public Walls of Love.
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
            <h2 className="font-heading text-xl font-bold text-foreground">
              2. Cookies &amp; Analytics Consent
            </h2>
            <p>
              We use essential cookies to keep you signed in and protect forms against spam.
              Optional privacy-friendly product analytics run only according to the preference you
              choose in our cookie banner.
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
            <h2 className="font-heading text-xl font-bold text-foreground">
              3. Service Providers
            </h2>
            <p>
              We rely on vetted infrastructure partners to operate Vouchly: PostgreSQL database
              hosting, Resend for transactional and verification emails, Stripe for payment
              processing, Cloudflare Turnstile for bot protection, and Cloudinary/UploadThing for
              customer-uploaded photos or videos. We never sell personal data.
            </p>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
            <h2 className="font-heading text-xl font-bold text-foreground">
              4. Your GDPR &amp; CCPA Rights (Export &amp; Deletion)
            </h2>
            <p>
              Account owners can export all workspace testimonials in CSV or JSON format or delete
              their account directly from Dashboard Settings. Customers who submitted a testimonial
              may request removal or correction of their data at any time by emailing{" "}
              <a
                href={`mailto:${SITE_META.supportEmail}`}
                className="font-medium text-primary hover:underline"
              >
                {SITE_META.supportEmail}
              </a>{" "}
              or using our{" "}
              <Link href="/report-abuse" className="font-medium text-primary hover:underline">
                Report Abuse
              </Link>{" "}
              page.
            </p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
