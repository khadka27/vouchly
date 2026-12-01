import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Acceptable Use Policy",
  description:
    "Vouchly Acceptable Use Policy banning fake reviews, undisclosed incentives, and impersonation under FTC rules.",
  alternates: { canonical: "/acceptable-use" },
};

export default function AcceptableUsePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main id="main-content" className="flex-1 py-14 sm:py-20">
        <article className="mx-auto max-w-3xl space-y-8 px-4 sm:px-6">
          <header className="border-b border-border pb-6">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Acceptable Use &amp; Review Integrity Policy
            </h1>
            <p className="mt-2 text-sm text-muted">
              Zero tolerance for fake reviews, fake receipts, or deceptive endorsements.
            </p>
          </header>

          <div className="flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-foreground">The Vouchly Real-Customer Rule</p>
              <p className="text-muted">
                Every testimonial on Vouchly must originate directly from a real customer via a
                customer-submitted form or a verified third-party source import with clear source
                attribution.
              </p>
            </div>
          </div>

          <section id="ftc" className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
            <h2 className="font-heading text-xl font-bold text-foreground">
              Prohibited Conduct (FTC 16 CFR Part 465)
            </h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong className="text-foreground">No fabricated or AI-written reviews:</strong>{" "}
                Creating synthetic customer names, avatars, or quotes is strictly prohibited.
              </li>
              <li>
                <strong className="text-foreground">No owner-entered testimonials:</strong>{" "}
                Business owners may not enter reviews on behalf of customers.
              </li>
              <li>
                <strong className="text-foreground">No review suppression or threats:</strong>{" "}
                Using intimidation or unauthorized takedowns to suppress honest low-star feedback
                from appearing on public platforms is prohibited.
              </li>
              <li>
                <strong className="text-foreground">No undisclosed insider reviews:</strong>{" "}
                Employees, contractors, or paid influencers must not submit reviews disguised as
                ordinary customers.
              </li>
              <li>
                <strong className="text-foreground">No spam or abusive content:</strong> Harassment,
                defamation, hate speech, or scraping customer emails is prohibited.
              </li>
            </ul>
          </section>

          <section className="space-y-3 text-sm leading-relaxed text-muted sm:text-base">
            <h2 className="font-heading text-xl font-bold text-foreground">
              Enforcement &amp; Reporting
            </h2>
            <p>
              Every public Wall of Love and embed widget links to our abuse reporting workflow. Our
              trust team investigates every report within 2 business days and removes offending
              testimonials or suspends accounts that violate this policy.
            </p>
          </section>

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-surface p-6 shadow-soft sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
              <div>
                <p className="font-heading text-base font-bold text-foreground">
                  Spot a suspicious or fake testimonial?
                </p>
                <p className="text-sm text-muted">
                  Report it directly to our Trust &amp; Safety team for review.
                </p>
              </div>
            </div>
            <Button asChild variant="outline">
              <Link href="/report-abuse">Report abuse</Link>
            </Button>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
