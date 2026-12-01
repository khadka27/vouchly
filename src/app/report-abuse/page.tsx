import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { AbuseReportForm } from "@/components/marketing/abuse-report-form";

export const metadata: Metadata = {
  title: "Report Abuse or Fake Reviews",
  description:
    "Report suspected fake, fabricated, or abusive testimonials on Vouchly for immediate Trust & Safety review.",
  alternates: { canonical: "/report-abuse" },
};

async function ReportAbuseContent({
  searchParams,
}: {
  searchParams: Promise<{ url?: string; wallId?: string; testimonialId?: string }>;
}) {
  const params = await searchParams;
  return (
    <AbuseReportForm
      defaultTargetUrl={params.url || ""}
      defaultWallId={params.wallId || ""}
      defaultTestimonialId={params.testimonialId || ""}
    />
  );
}

export default function ReportAbusePage({
  searchParams,
}: {
  searchParams: Promise<{ url?: string; wallId?: string; testimonialId?: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main id="main-content" className="flex-1 py-14 sm:py-20">
        <div className="mx-auto max-w-2xl space-y-8 px-4 sm:px-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-500/12 px-3 py-1 text-xs font-semibold text-rose-700 dark:text-rose-300">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
              Trust &amp; Safety
            </div>
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Report abuse or suspected fake reviews
            </h1>
            <p className="text-base leading-relaxed text-muted">
              Vouchly strictly bans fabricated testimonials, undisclosed paid reviews, and
              impersonation under our{" "}
              <Link href="/acceptable-use" className="font-medium text-primary hover:underline">
                Acceptable Use Policy
              </Link>{" "}
              and the FTC Consumer Review Rule.
            </p>
          </div>

          <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-surface" />}>
            <ReportAbuseContent searchParams={searchParams} />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
