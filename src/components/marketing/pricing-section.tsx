"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { PLANS, type PlanId } from "@/lib/plans";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const PLAN_ORDER: PlanId[] = ["FREE", "PRO", "BUSINESS"];

export function PricingSection({ showHeader = true }: { showHeader?: boolean }) {
  const [yearly, setYearly] = React.useState(true);

  return (
    <section id="pricing" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {showHeader && (
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="default" className="mb-4">
              Simple, transparent pricing
            </Badge>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Start free, upgrade as your reviews grow
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              Every plan includes email-verified customer badges, FTC-compliant collection, and fast
              embeds with zero layout shift.
            </p>
          </div>
        )}

        <div className="mt-10 flex items-center justify-center gap-3">
          <span
            className={cn(
              "text-sm font-medium",
              !yearly ? "text-foreground" : "text-muted"
            )}
          >
            Monthly
          </span>
          <Switch
            checked={yearly}
            onCheckedChange={setYearly}
            aria-label="Toggle annual billing"
          />
          <span
            className={cn(
              "text-sm font-medium",
              yearly ? "text-foreground" : "text-muted"
            )}
          >
            Yearly
          </span>
          <Badge variant="success">Save 20%</Badge>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {PLAN_ORDER.map((planId) => {
            const plan = PLANS[planId];
            const displayPrice = yearly ? plan.yearlyPrice : plan.monthlyPrice;
            const isPopular = Boolean(plan.popular);

            return (
              <div
                key={plan.id}
                className={cn(
                  "relative flex flex-col rounded-2xl border bg-surface p-8 shadow-soft transition-shadow",
                  isPopular
                    ? "border-primary ring-2 ring-primary/20"
                    : "border-border"
                )}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-8">
                    <Badge variant="gradient" className="shadow-sm">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Most popular
                    </Badge>
                  </div>
                )}

                <div className="space-y-2">
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    {plan.name}
                  </h3>
                  <p className="min-h-10 text-sm text-muted">{plan.tagline}</p>
                </div>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-heading text-4xl font-extrabold tracking-tight text-foreground">
                    ${displayPrice}
                  </span>
                  <span className="text-sm text-muted">
                    / month{yearly && displayPrice > 0 ? ", billed yearly" : ""}
                  </span>
                </div>
                {yearly && plan.yearlyTotal > 0 ? (
                  <p className="mt-1 text-xs text-muted">
                    ${plan.yearlyTotal} billed once per year
                  </p>
                ) : (
                  <p className="mt-1 text-xs text-muted">
                    {displayPrice === 0 ? "Free forever, no credit card needed" : "Cancel anytime"}
                  </p>
                )}

                <Button
                  asChild
                  variant={isPopular ? "gradient" : "outline"}
                  size="lg"
                  className="mt-6 w-full"
                >
                  <Link href={`/signup?plan=${plan.id.toLowerCase()}`}>{plan.cta}</Link>
                </Button>

                <ul className="mt-8 flex-1 space-y-3 border-t border-border pt-6 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-foreground">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
