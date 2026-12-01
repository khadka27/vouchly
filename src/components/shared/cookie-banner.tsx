"use client";

import * as React from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "vouchly_cookie_consent";
const CONSENT_EVENT = "vouchly-cookie-consent-change";

function subscribeConsent(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getConsentSnapshot(): boolean {
  try {
    return !window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return false;
  }
}

export function CookieBanner() {
  const visible = React.useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    () => false
  );

  function saveConsent(status: "accepted" | "essential_only") {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ status, updatedAt: new Date().toISOString() })
      );
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // Ignore storage errors
    }
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-2xl border border-border bg-surface p-4 shadow-soft sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-tint text-primary dark:text-indigo-300">
            <Cookie className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="space-y-1 text-xs leading-relaxed text-muted sm:text-sm">
            <p className="font-medium text-foreground">Cookie &amp; Analytics Consent</p>
            <p>
              We use essential cookies for sign-in and security, plus optional privacy-friendly
              analytics to improve Vouchly. Read our{" "}
              <Link href="/privacy" className="font-medium text-primary underline underline-offset-2">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => saveConsent("essential_only")}
          >
            Essential only
          </Button>
          <Button type="button" size="sm" onClick={() => saveConsent("accepted")}>
            Accept analytics
          </Button>
          <button
            type="button"
            onClick={() => saveConsent("essential_only")}
            aria-label="Dismiss cookie banner"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-muted hover:bg-muted-surface hover:text-foreground cursor-pointer sm:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
