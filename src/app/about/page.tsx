import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, HeartHandshake, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Vouchly",
  description:
    "Why we built Vouchly: helping US small businesses turn real customer stories into trustworthy social proof.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    title: "Real customers only",
    description:
      "Fake testimonials destroy trust for everyone. Vouchly makes it technically impossible for owners to type reviews on behalf of customers.",
    icon: ShieldCheck,
  },
  {
    title: "Verification that means something",
    description:
      "Every direct submission sends a quick confirmation link to the customer's inbox, earning a visible Verified Customer badge.",
    icon: BadgeCheck,
  },
  {
    title: "Built for Main Street budgets",
    description:
      "Salons, plumbers, dentists, gyms, and independent agencies shouldn't have to pay $200/month just to showcase happy clients.",
    icon: HeartHandshake,
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main id="main-content" className="flex-1 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Badge variant="default" className="mb-4">
            Our Mission
          </Badge>
          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Helping small businesses earn trust with real customer voices
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            Most local businesses do remarkable work—and have dozens of thankful texts, emails, and
            thank-you notes sitting unseen. Meanwhile, enterprise review suites charge hundreds a
            month, and shady widgets let sites fabricate quotes out of thin air.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            We built Vouchly to fix both problems: a fast, affordable Wall of Love where every
            testimonial comes straight from a real customer and aligns with FTC truth-in-advertising
            standards.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl border border-border bg-surface p-6 shadow-soft"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-tint text-primary dark:text-indigo-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-heading text-lg font-bold text-foreground">
                    {val.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{val.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-surface p-8 shadow-soft sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-xl font-bold text-foreground">
                Launch your first Wall of Love in 5 minutes
              </h2>
              <p className="mt-1 text-sm text-muted">
                Free to start. No credit card required.
              </p>
            </div>
            <Button asChild variant="gradient" size="lg">
              <Link href="/signup">
                Start free
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
