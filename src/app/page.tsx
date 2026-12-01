import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Code2,
  ImageDown,
  MailCheck,
  Minus,
  QrCode,
  Send,
  ShieldCheck,
  Sparkles,
  Video,
  X,
} from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { LiveWallDemo } from "@/components/marketing/live-wall-demo";
import { PricingSection } from "@/components/marketing/pricing-section";
import { LANDING_FAQS, LandingFaq } from "@/components/marketing/landing-faq";
import { JsonLd } from "@/components/marketing/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SITE_META } from "@/lib/plans";
import { getBaseUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
  alternates: { canonical: "/" },
};

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Send one branded link",
    description:
      "Share your /r/ link by text, email, receipt QR code, or invoice. Customers never need a login.",
    icon: Send,
  },
  {
    step: "02",
    title: "Customers verify by email",
    description:
      "Real customers leave a star rating, honest story, and photo or video—then confirm their email for a Verified badge.",
    icon: MailCheck,
  },
  {
    step: "03",
    title: "Approve & embed anywhere",
    description:
      "Pick your favorites in the inbox and paste one lightweight line onto WordPress, Shopify, Wix, or Webflow.",
    icon: Code2,
  },
];

const FEATURES = [
  {
    title: "Email-Verified Customer Badge",
    description:
      "Every customer confirms their email address before earning the green Verified badge—proving reviews come from real people.",
    icon: BadgeCheck,
  },
  {
    title: "Zero Fake Reviews (FTC Rule Ready)",
    description:
      "Owners cannot type reviews on behalf of customers. Built around 16 CFR Part 465 truth-in-reviews compliance.",
    icon: ShieldCheck,
  },
  {
    title: "Lightweight < 15 KB Embed",
    description:
      "Lazy-loaded widget with zero layout shift (CLS). Looks crisp on mobile and desktop without slowing down your site.",
    icon: Code2,
  },
  {
    title: "QR Codes & Request Templates",
    description:
      "Print counter-top QR cards for salons, clinics, or cafes, and send proven email or SMS invitations in one click.",
    icon: QrCode,
  },
  {
    title: "Photo & HD Video Stories",
    description:
      "Let happy clients attach before-and-after photos or short 90-second video clips right from their phone.",
    icon: Video,
  },
  {
    title: "Social PNG Export in 3 Sizes",
    description:
      "Turn any approved testimonial into a branded Instagram post (1:1, 4:5) or Story/Reel graphic (9:16).",
    icon: ImageDown,
  },
];

const TEMPLATE_GALLERY = [
  {
    name: "Masonry Grid",
    tag: "Most popular",
    description: "Pinterest-style multi-column wall ideal for dedicated /reviews pages.",
    preview: ["3 cols", "Auto height", "Tag filters"],
  },
  {
    name: "Interactive Carousel",
    tag: "Homepage hero",
    description: "Swipeable horizontal slider with keyboard controls and star summary.",
    preview: ["Touch swipe", "No CLS", "Accessible"],
  },
  {
    name: "Continuous Marquee",
    tag: "Above the fold",
    description: "Smooth scrolling social proof strip that pauses on hover or reduced motion.",
    preview: ["Auto-pause", "Compact", "High trust"],
  },
  {
    name: "Single Hero Quote",
    tag: "Checkout & booking",
    description: "Spotlight one high-impact verified quote beside your booking or buy button.",
    preview: ["Focused", "Big quote", "Avatar"],
  },
  {
    name: "Clean Stack List",
    tag: "Service pages",
    description: "Chronological reader-friendly list with Verified badges and service tags.",
    preview: ["Scannable", "Dates", "Badges"],
  },
  {
    name: "Rating Summary Badge",
    tag: "Header & footer",
    description: "Compact floating pill showing your live average rating and total verified reviews.",
    preview: ["4.9★ pill", "1-line", "Clicks to wall"],
  },
];

type CompareValue = "yes" | "no" | "partial" | string;

const COMPARISON_ROWS: {
  feature: string;
  vouchly: CompareValue;
  legacy: CompareValue;
  screenshots: CompareValue;
}[] = [
  {
    feature: "Real-customer-only enforcement (FTC compliant)",
    vouchly: "yes",
    legacy: "partial",
    screenshots: "no",
  },
  {
    feature: "Email-confirmed Verified Customer badge",
    vouchly: "yes",
    legacy: "no",
    screenshots: "no",
  },
  {
    feature: "Mobile-first 60s collection link + QR code",
    vouchly: "yes",
    legacy: "partial",
    screenshots: "no",
  },
  {
    feature: "6 responsive Wall of Love layouts",
    vouchly: "yes",
    legacy: "partial",
    screenshots: "no",
  },
  {
    feature: "Under 15 KB embed with zero layout shift",
    vouchly: "yes",
    legacy: "no",
    screenshots: "yes",
  },
  {
    feature: "Social share PNG export (1:1, 4:5, 9:16)",
    vouchly: "yes",
    legacy: "no",
    screenshots: "no",
  },
  {
    feature: "Free tier to get started",
    vouchly: "Free forever",
    legacy: "$99+/mo",
    screenshots: "Manual work",
  },
];

function CompareCell({ value }: { value: CompareValue }) {
  if (value === "yes") {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/15 text-success">
        <Check className="h-4 w-4" aria-label="Included" />
      </span>
    );
  }
  if (value === "no") {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-rose-500/10 text-danger">
        <X className="h-4 w-4" aria-label="Not included" />
      </span>
    );
  }
  if (value === "partial") {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-400/15 text-amber-700 dark:text-amber-300">
        <Minus className="h-4 w-4" aria-label="Partial" />
      </span>
    );
  }
  return <span className="text-sm font-semibold text-foreground">{value}</span>;
}

export default function HomePage() {
  const baseUrl = getBaseUrl();

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_META.name,
    url: baseUrl,
    description: SITE_META.description,
    email: SITE_META.supportEmail,
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_META.name,
    url: baseUrl,
  };

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_META.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: SITE_META.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: LANDING_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <JsonLd data={orgSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={appSchema} />
      <JsonLd data={faqSchema} />

      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden pt-12 pb-8 sm:pt-20 sm:pb-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-indigo-50/80 via-transparent to-transparent dark:from-indigo-950/30"
          />
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <Badge variant="default" className="mb-6 px-4 py-1.5 text-xs sm:text-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_META.tagline}
            </Badge>

            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {SITE_META.h1}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-xl">
              {SITE_META.subheadline}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Button asChild variant="gradient" size="lg" className="w-full sm:w-auto">
                <Link href="/signup">
                  Start free
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link href="#demo">See live wall demo</Link>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-success" aria-hidden="true" />
                Free plan forever
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-success" aria-hidden="true" />
                Email-verified customer badges
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-success" aria-hidden="true" />
                Built for salons, contractors, dentists &amp; local pros
              </span>
            </div>
          </div>
        </section>

        {/* Live Demo */}
        <LiveWallDemo />

        {/* How it works */}
        <section id="how-it-works" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="default" className="mb-4">
                How it works
              </Badge>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                From finished job to published Wall of Love in 3 steps
              </h2>
              <p className="mt-4 text-base text-muted sm:text-lg">
                No chasing screenshots or begging customers to create another review login.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {HOW_IT_WORKS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-border bg-surface p-8 shadow-soft"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-tint text-primary dark:text-indigo-300">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="font-heading text-sm font-bold text-muted">
                        Step {item.step}
                      </span>
                    </div>
                    <h3 className="mt-6 font-heading text-xl font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Feature grid */}
        <section id="features" className="border-y border-border bg-surface/60 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="default" className="mb-4">
                Built for trust &amp; conversion
              </Badge>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Everything small businesses need—without enterprise bloat
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.title}
                    className="rounded-2xl border border-border bg-surface p-6 shadow-soft"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-tint text-primary dark:text-indigo-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-foreground">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{feat.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Template / layout gallery */}
        <section id="templates" className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <Badge variant="default" className="mb-4">
                6 Wall Layouts
              </Badge>
              <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Match your brand with one-click wall templates
              </h2>
              <p className="mt-4 text-base text-muted sm:text-lg">
                Customize light or dark mode, brand colors, rounded corners, and which customer
                fields appear.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {TEMPLATE_GALLERY.map((tpl) => (
                <div
                  key={tpl.name}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-soft"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-lg font-bold text-foreground">{tpl.name}</h3>
                      <Badge variant="outline">{tpl.tag}</Badge>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{tpl.description}</p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-border/70 pt-4">
                    {tpl.preview.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-lg bg-muted-surface px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <div className="border-t border-border bg-surface/60">
          <PricingSection />
        </div>

        {/* Comparison Table (desktop) + Cards (mobile) */}
        <section className="border-t border-border py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Why local businesses choose Vouchly
              </h2>
              <p className="mt-3 text-base text-muted">
                Compare Vouchly against bloated reputation suites and static screenshots.
              </p>
            </div>

            {/* Mobile stacked cards */}
            <div className="mt-10 space-y-4 md:hidden">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.feature}
                  className="rounded-2xl border border-border bg-surface p-5 shadow-soft"
                >
                  <p className="font-heading text-sm font-bold text-foreground">{row.feature}</p>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="rounded-xl bg-primary-tint/70 p-2.5">
                      <p className="mb-1.5 font-semibold text-primary dark:text-indigo-300">
                        Vouchly
                      </p>
                      <CompareCell value={row.vouchly} />
                    </div>
                    <div className="rounded-xl bg-muted-surface p-2.5">
                      <p className="mb-1.5 font-medium text-muted">Legacy tools</p>
                      <CompareCell value={row.legacy} />
                    </div>
                    <div className="rounded-xl bg-muted-surface p-2.5">
                      <p className="mb-1.5 font-medium text-muted">Screenshots</p>
                      <CompareCell value={row.screenshots} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop comparison table */}
            <div className="mt-12 hidden overflow-hidden rounded-2xl border border-border bg-surface shadow-soft md:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted-surface/60">
                    <th scope="col" className="px-6 py-4 font-heading font-bold text-foreground">
                      Capability
                    </th>
                    <th
                      scope="col"
                      className="bg-primary-tint/60 px-6 py-4 text-center font-heading font-bold text-primary dark:text-indigo-300"
                    >
                      Vouchly
                    </th>
                    <th scope="col" className="px-6 py-4 text-center font-heading font-semibold text-muted">
                      Legacy Review Suites
                    </th>
                    <th scope="col" className="px-6 py-4 text-center font-heading font-semibold text-muted">
                      Manual Screenshots
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td className="px-6 py-4 font-medium text-foreground">{row.feature}</td>
                      <td className="bg-primary-tint/30 px-6 py-4 text-center">
                        <CompareCell value={row.vouchly} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <CompareCell value={row.legacy} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <CompareCell value={row.screenshots} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <div className="border-t border-border bg-surface/60">
          <LandingFaq />
        </div>

        {/* Final CTA */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="gradient-primary rounded-2xl px-6 py-12 text-center text-white shadow-soft sm:px-12 sm:py-16">
              <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ready to turn happy customers into your best sales team?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base text-indigo-100 sm:text-lg">
                Create your free Wall of Love today. Send your link to your next three customers and
                watch verified stories roll in.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-white text-primary hover:bg-indigo-50 sm:w-auto"
                >
                  <Link href="/signup">
                    Start free
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  size="lg"
                  className="w-full border border-white/30 text-white hover:bg-white/10 sm:w-auto"
                >
                  <Link href="/pricing">Compare plans</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
