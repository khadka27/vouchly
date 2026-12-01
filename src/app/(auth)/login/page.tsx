import type { Metadata } from "next";
import { Suspense } from "react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Vouchly account to manage customer testimonials and Walls of Love.",
  alternates: { canonical: "/login" },
};

async function LoginContent({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const params = await searchParams;
  const googleEnabled = Boolean(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET);
  return <AuthForm mode="login" googleEnabled={googleEnabled} callbackUrl={params.callbackUrl} />;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center justify-between px-4 py-4 sm:px-8">
        <BrandLogo />
        <ThemeToggle />
      </header>
      <main id="main-content" className="flex flex-1 items-center justify-center px-4 py-12">
        <Suspense fallback={<div className="h-96 w-full max-w-md animate-pulse rounded-2xl bg-surface" />}>
          <LoginContent searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}
