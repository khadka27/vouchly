"use client";

import * as React from "react";
import Link from "next/link";
import { Mail, ArrowRight, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { signInWithEmail, signInWithGoogle } from "@/app/(auth)/actions";

interface AuthFormProps {
  mode: "login" | "signup";
  googleEnabled: boolean;
  callbackUrl?: string;
}

export function AuthForm({ mode, googleEnabled, callbackUrl = "/dashboard" }: AuthFormProps) {
  const [email, setEmail] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function handleEmailSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      const formData = new FormData();
      formData.set("email", email);
      formData.set("callbackUrl", callbackUrl);
      const res = await signInWithEmail(formData);
      if (res && "error" in res && res.error) {
        setError(res.error);
        toast.error(res.error);
      }
    } catch {
      // NextAuth redirects throw NEXT_REDIRECT on success, otherwise show generic message
    } finally {
      setPending(false);
    }
  }

  return (
    <Card className="w-full max-w-md border-border bg-surface">
      <CardHeader className="space-y-2 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-tint text-primary dark:text-indigo-300">
          <ShieldCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <CardTitle className="text-2xl">
          {mode === "signup" ? "Start collecting real reviews" : "Welcome back to Vouchly"}
        </CardTitle>
        <CardDescription>
          {mode === "signup"
            ? "Create your free workspace in 30 seconds. No credit card required."
            : "Sign in with Google or a secure one-click email link."}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {googleEnabled ? (
          <form action={() => signInWithGoogle(callbackUrl)}>
            <Button type="submit" variant="outline" className="w-full" size="lg">
              <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
                />
              </svg>
              Continue with Google
            </Button>
          </form>
        ) : (
          <div className="rounded-xl border border-border bg-muted-surface/60 px-4 py-3 text-xs text-muted">
            Google Sign-In activates automatically once <code className="font-mono">AUTH_GOOGLE_ID</code>{" "}
            and <code className="font-mono">AUTH_GOOGLE_SECRET</code> are configured.
          </div>
        )}

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-border" />
          <span className="mx-3 shrink-0 text-xs font-medium uppercase tracking-wider text-muted">
            Or continue with email
          </span>
          <div className="flex-grow border-t border-border" />
        </div>

        <form onSubmit={handleEmailSubmit} className="space-y-4" noValidate>
          <div className="space-y-2">
            <Label htmlFor="email">Work email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@yourbusiness.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={error ? "true" : "false"}
              required
            />
            {error && (
              <p role="alert" className="text-xs font-medium text-danger">
                {error}
              </p>
            )}
          </div>

          <Button type="submit" variant="gradient" size="lg" className="w-full" disabled={pending}>
            <Mail className="h-4 w-4" aria-hidden="true" />
            {pending ? "Sending magic link..." : "Send sign-in link"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>

        <p className="text-center text-xs leading-relaxed text-muted">
          By continuing, you agree to our{" "}
          <Link href="/terms" className="font-medium text-primary hover:underline">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/acceptable-use" className="font-medium text-primary hover:underline">
            Acceptable Use Policy
          </Link>{" "}
          (no fake reviews, ever).
        </p>

        <div className="border-t border-border pt-4 text-center text-sm text-muted">
          {mode === "signup" ? (
            <>
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-primary hover:underline">
                Sign in
              </Link>
            </>
          ) : (
            <>
              New to Vouchly?{" "}
              <Link href="/signup" className="font-semibold text-primary hover:underline">
                Start free
              </Link>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
