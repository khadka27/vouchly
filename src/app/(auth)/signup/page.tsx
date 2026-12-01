import type { Metadata } from "next";
import { BrandLogo } from "@/components/shared/brand-logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Start Free",
  description: "Create your free Vouchly account and launch your first Wall of Love in minutes.",
  alternates: { canonical: "/signup" },
};

export default function SignupPage() {
  const googleEnabled = Boolean(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET);
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center justify-between px-4 py-4 sm:px-8">
        <BrandLogo />
        <ThemeToggle />
      </header>
      <main id="main-content" className="flex flex-1 items-center justify-center px-4 py-12">
        <AuthForm mode="signup" googleEnabled={googleEnabled} />
      </main>
    </div>
  );
}
