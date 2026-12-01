import type { Metadata } from "next";
import { Mail, Clock, ShieldCheck } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { ContactForm } from "@/components/marketing/contact-form";
import { SITE_META } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Questions about Vouchly plans, embeds, or custom domains? Reach our US small-business support team.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main id="main-content" className="flex-1 py-14 sm:py-20">
        <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Get in touch
            </h1>
            <p className="text-base leading-relaxed text-muted">
              Have a question about embedding on Shopify or WordPress, moving your team to
              Business, or verifying reviews? We&apos;re happy to help.
            </p>

            <div className="space-y-4 pt-2 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-foreground">Email support</p>
                  <a
                    href={`mailto:${SITE_META.supportEmail}`}
                    className="text-muted hover:text-foreground"
                  >
                    {SITE_META.supportEmail}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-foreground">Response time</p>
                  <p className="text-muted">Within 1 business day (Mon–Fri, US Central)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 text-success" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-foreground">Trust &amp; Safety</p>
                  <p className="text-muted">
                    Reporting a fake or abusive testimonial? Use our dedicated Report Abuse form.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
