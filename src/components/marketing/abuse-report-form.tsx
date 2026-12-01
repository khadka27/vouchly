"use client";

import * as React from "react";
import { CheckCircle2, Flag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

const REASONS = [
  { value: "FAKE_OR_FABRICATED", label: "Suspected fake or fabricated testimonial" },
  { value: "INCENTIVIZED_UNDISCLOSED", label: "Undisclosed paid or incentivized review" },
  { value: "IMPERSONATION", label: "Customer impersonation or stolen identity" },
  { value: "HARASSMENT_OR_HATE", label: "Harassment, hate speech, or private info" },
  { value: "SPAM", label: "Spam or promotional links" },
  { value: "OTHER", label: "Other Acceptable Use violation" },
] as const;

export function AbuseReportForm({
  defaultTargetUrl = "",
  defaultWallId = "",
  defaultTestimonialId = "",
}: {
  defaultTargetUrl?: string;
  defaultWallId?: string;
  defaultTestimonialId?: string;
}) {
  const [submittedId, setSubmittedId] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/abuse-reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reporterEmail: data.get("reporterEmail"),
          targetUrl: data.get("targetUrl"),
          reason: data.get("reason"),
          details: data.get("details"),
          wallId: defaultWallId || undefined,
          testimonialId: defaultTestimonialId || undefined,
          website: data.get("website"),
        }),
      });
      const json = (await response.json()) as { error?: string; id?: string };
      if (!response.ok) {
        const msg = json.error || "Unable to submit report.";
        setError(msg);
        toast.error(msg);
        return;
      }

      setSubmittedId(json.id || "submitted");
      toast.success("Abuse report submitted to our Trust & Safety team.");
      form.reset();
    } catch {
      setError("Network error. Please try again.");
      toast.error("Network error. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (submittedId) {
    return (
      <Card>
        <CardContent className="space-y-4 p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-success">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="font-heading text-xl font-bold text-foreground">Report logged</h2>
          <p className="text-sm text-muted">
            Reference <code className="font-mono text-foreground">{submittedId}</code>. Our Trust
            &amp; Safety team reviews every report within 2 business days.
          </p>
          <Button type="button" variant="outline" onClick={() => setSubmittedId(null)}>
            Submit another report
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6 sm:p-8">
        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          <div className="hidden" aria-hidden="true">
            <label htmlFor="abuse-website">Website</label>
            <input id="abuse-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reporterEmail">Your email address</Label>
            <Input
              id="reporterEmail"
              name="reporterEmail"
              type="email"
              placeholder="you@example.com"
              required
            />
            <p className="text-xs text-muted">
              Used only to follow up on this investigation. Never shared with the business owner.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="targetUrl">Wall URL or business page</Label>
            <Input
              id="targetUrl"
              name="targetUrl"
              defaultValue={defaultTargetUrl}
              placeholder="https://vouchly.app/w/business-name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Reason for report</Label>
            <select
              id="reason"
              name="reason"
              defaultValue="FAKE_OR_FABRICATED"
              className="flex min-h-11 w-full rounded-xl border border-border bg-surface px-4 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {REASONS.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="details">Details &amp; evidence</Label>
            <Textarea
              id="details"
              name="details"
              placeholder="Please explain which testimonial violates our policy and any helpful context..."
              required
            />
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-danger">
              {error}
            </p>
          )}

          <Button type="submit" variant="danger" size="lg" className="w-full" disabled={pending}>
            <Flag className="h-4 w-4" aria-hidden="true" />
            {pending ? "Submitting report..." : "Submit abuse report"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
