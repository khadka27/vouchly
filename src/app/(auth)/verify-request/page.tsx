import type { Metadata } from "next";
import Link from "next/link";
import { MailCheck, ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Check Your Email",
  description: "We sent a secure sign-in link to your email address.",
};

export default function VerifyRequestPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center justify-between px-4 py-4 sm:px-8">
        <BrandLogo />
      </header>
      <main id="main-content" className="flex flex-1 items-center justify-center px-4 py-12">
        <Card className="w-full max-w-md text-center">
          <CardHeader className="space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-tint text-primary dark:text-indigo-300">
              <MailCheck className="h-7 w-7" aria-hidden="true" />
            </div>
            <CardTitle className="text-2xl">Check your inbox</CardTitle>
            <CardDescription>
              We sent a one-click sign-in link to your email. Click the link to open your Vouchly
              dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="rounded-xl bg-muted-surface px-4 py-3 text-xs text-muted">
              Didn&apos;t see it? Check your spam folder, or try again with a different email.
            </p>
            <Button asChild variant="outline" className="w-full">
              <Link href="/login">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to sign in
              </Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
