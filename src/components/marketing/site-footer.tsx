import Link from "next/link";
import { Flag, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { SITE_META } from "@/lib/plans";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-muted">{SITE_META.tagline}</p>
            <div className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs text-muted">
              <ShieldCheck className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
              <span>100% real customer reviews. FTC rule compliant.</span>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-foreground">
              Product
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#demo" className="text-muted transition-colors hover:text-foreground">
                  Live Wall Demo
                </Link>
              </li>
              <li>
                <Link
                  href="/#templates"
                  className="text-muted transition-colors hover:text-foreground"
                >
                  Wall Templates
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-muted transition-colors hover:text-foreground">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/signup" className="text-muted transition-colors hover:text-foreground">
                  Start Free
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-foreground">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-muted transition-colors hover:text-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted transition-colors hover:text-foreground">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/acceptable-use"
                  className="text-muted transition-colors hover:text-foreground"
                >
                  Acceptable Use
                </Link>
              </li>
              <li>
                <Link
                  href="/report-abuse"
                  className="inline-flex items-center gap-1.5 font-medium text-rose-600 transition-colors hover:text-rose-700 dark:text-rose-400"
                >
                  <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                  Report abuse
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-foreground">
              Legal &amp; Trust
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/privacy" className="text-muted transition-colors hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted transition-colors hover:text-foreground">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/acceptable-use#ftc"
                  className="text-muted transition-colors hover:text-foreground"
                >
                  FTC Review Integrity
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Vouchly Inc. Built for US small businesses.</p>
          <p>
            Questions? Email{" "}
            <a
              href={`mailto:${SITE_META.supportEmail}`}
              className="font-medium text-foreground hover:underline"
            >
              {SITE_META.supportEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
