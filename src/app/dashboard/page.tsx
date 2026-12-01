import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ExternalLink, LogOut, ShieldCheck, Sparkles } from "lucide-react";
import { requireWorkspace } from "@/lib/dal";
import { signOutAction } from "@/app/(auth)/actions";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Manage your Vouchly testimonials, collection links, and Wall of Love.",
  robots: { index: false, follow: false },
};

async function DashboardOverview() {
  const { user, workspace } = await requireWorkspace();
  const collectionSlug = workspace.collectionForms[0]?.slug ?? workspace.slug;
  const wallSlug = workspace.walls[0]?.slug ?? workspace.slug;
  const plan = workspace.subscription?.plan ?? "FREE";

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              {workspace.name}
            </h1>
            <Badge variant={plan === "FREE" ? "default" : "gradient"}>{plan} Plan</Badge>
          </div>
          <p className="mt-1 text-sm text-muted">
            Signed in as {user.email}. Your workspace is provisioned and ready for Phase 2 features.
          </p>
        </div>
        <form action={signOutAction}>
          <Button type="submit" variant="outline">
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign out
          </Button>
        </form>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
              Customer Collection Link
            </CardTitle>
            <CardDescription>
              Share this link with real customers to collect email-verified reviews.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <code className="block overflow-x-auto rounded-xl border border-border bg-muted-surface px-4 py-3 text-sm font-mono">
              /r/{collectionSlug}
            </code>
            <p className="text-xs text-muted">
              Phase 2 will add the live customer submission form, email verification, and inbox
              moderation workflow here.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-success" aria-hidden="true" />
              Public Wall of Love
            </CardTitle>
            <CardDescription>
              Your hosted page for displaying approved, verified testimonials.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <code className="block overflow-x-auto rounded-xl border border-border bg-muted-surface px-4 py-3 text-sm font-mono">
              /w/{wallSlug}
            </code>
            <p className="text-xs text-muted">
              Phase 3 will add the Wall Builder, embed script, hosted wall page, and social image
              exporter.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button asChild variant="outline">
          <Link href="/">
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Back to Marketing Home
          </Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/pricing">View Plans &amp; Limits</Link>
        </Button>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <BrandLogo href="/dashboard" />
          <ThemeToggle />
        </div>
      </header>
      <main id="main-content" className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-5xl space-y-6 px-4 py-10 sm:px-6">
              <div className="h-10 w-64 animate-pulse rounded-xl bg-surface" />
              <div className="grid gap-6 md:grid-cols-2">
                <div className="h-48 animate-pulse rounded-2xl bg-surface" />
                <div className="h-48 animate-pulse rounded-2xl bg-surface" />
              </div>
            </div>
          }
        >
          <DashboardOverview />
        </Suspense>
      </main>
    </div>
  );
}
