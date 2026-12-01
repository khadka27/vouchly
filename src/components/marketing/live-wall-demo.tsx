"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flag,
  LayoutGrid,
  List,
  Quote,
  Sparkles,
} from "lucide-react";
import { StarRating } from "@/components/shared/star-rating";
import { VerifiedBadge } from "@/components/shared/verified-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DemoLayout = "masonry" | "carousel" | "list" | "single";

interface DemoReview {
  id: string;
  authorName: string;
  authorRole: string;
  businessContext: string;
  rating: number;
  body: string;
  tag: string;
  date: string;
  initials: string;
  avatarBg: string;
}

const DEMO_REVIEWS: DemoReview[] = [
  {
    id: "1",
    authorName: "Elena Rodriguez",
    authorRole: "Verified Guest",
    businessContext: "Cedar Grove Salon • Austin, TX",
    rating: 5,
    body: "Maya completely rescued my balayage after a box-dye mishap. She explained every step up front and my hair still looks glossy two months later.",
    tag: "Salons",
    date: "Oct 14",
    initials: "ER",
    avatarBg: "bg-indigo-600",
  },
  {
    id: "2",
    authorName: "David Kowalski",
    authorRole: "Homeowner",
    businessContext: "Harbor Plumbing Co. • Seattle, WA",
    rating: 5,
    body: "Pipe burst under our kitchen sink at 7 AM. They arrived by 8:30, showed us the exact upfront quote before touching a wrench, and left the cabinet spotless.",
    tag: "Contractors",
    date: "Oct 22",
    initials: "DK",
    avatarBg: "bg-emerald-600",
  },
  {
    id: "3",
    authorName: "Dr. Hannah Kim",
    authorRole: "Patient",
    businessContext: "BrightSmile Dental • Denver, CO",
    rating: 5,
    body: "I avoided dentists for four years because of anxiety. The team checked in throughout my cleaning and explained every x-ray on screen. Night and day difference.",
    tag: "Dentists",
    date: "Nov 03",
    initials: "HK",
    avatarBg: "bg-violet-600",
  },
  {
    id: "4",
    authorName: "Marcus Vance",
    authorRole: "Member",
    businessContext: "Ironwood Fitness • Chicago, IL",
    rating: 5,
    body: "Small-group coaching where coaches actually fix your deadlift form instead of yelling at a stopwatch. Down 14 lbs and zero back pain.",
    tag: "Gyms",
    date: "Nov 09",
    initials: "MV",
    avatarBg: "bg-amber-600",
  },
  {
    id: "5",
    authorName: "Sofia Alvarez",
    authorRole: "Diner",
    businessContext: "La Mesa Bistro • Miami, FL",
    rating: 5,
    body: "Hosted our anniversary dinner on the patio. Handmade pasta was unreal and our server remembered my partner's shellfish allergy without us repeating it.",
    tag: "Restaurants",
    date: "Nov 15",
    initials: "SA",
    avatarBg: "bg-rose-600",
  },
  {
    id: "6",
    authorName: "Trevor Grant",
    authorRole: "Founder, Oakline Goods",
    businessContext: "Northstar Creative • Portland, OR",
    rating: 5,
    body: "Our Shopify redesign paid for itself in three weeks. Checkout conversion jumped from 1.9% to 3.1% after launching the new product pages.",
    tag: "Agencies",
    date: "Nov 19",
    initials: "TG",
    avatarBg: "bg-sky-600",
  },
];

const LAYOUT_OPTIONS: { id: DemoLayout; label: string; icon: React.ReactNode }[] = [
  { id: "masonry", label: "Masonry grid", icon: <LayoutGrid className="h-4 w-4" /> },
  { id: "carousel", label: "Carousel", icon: <Sparkles className="h-4 w-4" /> },
  { id: "list", label: "Compact list", icon: <List className="h-4 w-4" /> },
  { id: "single", label: "Hero quote", icon: <Quote className="h-4 w-4" /> },
];

export function LiveWallDemo() {
  const [layout, setLayout] = React.useState<DemoLayout>("masonry");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const prefersReducedMotion = useReducedMotion();

  const currentReview = DEMO_REVIEWS[activeIndex];

  return (
    <section id="demo" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-soft sm:p-8">
          <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="success">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Interactive Wall Preview
                </Badge>
                <span className="text-xs text-muted">Sample layouts &bull; 4.97 avg rating</span>
              </div>
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                See how your Wall of Love looks on any screen
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Wall layout preview">
              {LAYOUT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={layout === opt.id}
                  onClick={() => setLayout(opt.id)}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm",
                    layout === opt.id
                      ? "border-primary bg-primary-tint text-primary dark:text-indigo-300"
                      : "border-border bg-background text-muted hover:text-foreground"
                  )}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            {layout === "masonry" && (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {DEMO_REVIEWS.map((review, index) => (
                  <motion.article
                    key={review.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: index * 0.03 }}
                    className="flex flex-col justify-between rounded-2xl border border-border bg-background p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <StarRating rating={review.rating} />
                        <VerifiedBadge />
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-foreground">
                        &ldquo;{review.body}&rdquo;
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-border/70 pt-4">
                      <div
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white",
                          review.avatarBg
                        )}
                        aria-hidden="true"
                      >
                        {review.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {review.authorName}
                        </p>
                        <p className="truncate text-xs text-muted">{review.businessContext}</p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}

            {layout === "carousel" && (
              <div className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  {[
                    DEMO_REVIEWS[activeIndex % DEMO_REVIEWS.length],
                    DEMO_REVIEWS[(activeIndex + 1) % DEMO_REVIEWS.length],
                  ].map((review) => (
                    <article
                      key={review.id}
                      className="flex flex-col justify-between rounded-2xl border border-border bg-background p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <StarRating rating={review.rating} size="md" />
                          <VerifiedBadge />
                        </div>
                        <p className="mt-4 text-base leading-relaxed text-foreground">
                          &ldquo;{review.body}&rdquo;
                        </p>
                      </div>
                      <div className="mt-6 flex items-center gap-3 border-t border-border/70 pt-4">
                        <div
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white",
                            review.avatarBg
                          )}
                          aria-hidden="true"
                        >
                          {review.initials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            {review.authorName}
                          </p>
                          <p className="text-xs text-muted">{review.businessContext}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted">
                    Showing {activeIndex + 1} of {DEMO_REVIEWS.length} example customer stories
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label="Previous testimonial"
                      onClick={() =>
                        setActiveIndex(
                          (prev) => (prev - 1 + DEMO_REVIEWS.length) % DEMO_REVIEWS.length
                        )
                      }
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      aria-label="Next testimonial"
                      onClick={() => setActiveIndex((prev) => (prev + 1) % DEMO_REVIEWS.length)}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {layout === "list" && (
              <div className="divide-y divide-border rounded-2xl border border-border bg-background">
                {DEMO_REVIEWS.slice(0, 4).map((review) => (
                  <article
                    key={review.id}
                    className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <StarRating rating={review.rating} />
                        <span className="text-sm font-semibold text-foreground">
                          {review.authorName}
                        </span>
                        <VerifiedBadge />
                      </div>
                      <p className="text-sm leading-relaxed text-muted">&ldquo;{review.body}&rdquo;</p>
                    </div>
                    <span className="shrink-0 text-xs font-medium text-muted">
                      {review.businessContext}
                    </span>
                  </article>
                ))}
              </div>
            )}

            {layout === "single" && (
              <article className="mx-auto max-w-3xl rounded-2xl border border-border bg-background p-8 text-center sm:p-10">
                <div className="flex justify-center">
                  <StarRating rating={currentReview.rating} size="lg" />
                </div>
                <blockquote className="mt-5 font-heading text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">
                  &ldquo;{currentReview.body}&rdquo;
                </blockquote>
                <div className="mt-6 flex flex-col items-center gap-2">
                  <p className="text-sm font-bold text-foreground">{currentReview.authorName}</p>
                  <p className="text-xs text-muted">{currentReview.businessContext}</p>
                  <VerifiedBadge className="mt-1" />
                </div>
                <div className="mt-6 flex justify-center gap-2">
                  {DEMO_REVIEWS.slice(0, 4).map((r, idx) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View quote from ${r.authorName}`}
                      className={cn(
                        "h-3 w-3 rounded-full transition-colors cursor-pointer",
                        activeIndex === idx ? "bg-primary" : "bg-border hover:bg-muted"
                      )}
                    />
                  ))}
                </div>
              </article>
            )}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-border pt-4 text-xs text-muted sm:flex-row sm:items-center">
            <span>
              Example preview for illustration. Every live Vouchly wall displays only customer-submitted
              reviews.
            </span>
            <Link
              href="/report-abuse"
              className="inline-flex items-center gap-1.5 font-medium text-muted hover:text-foreground"
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              Report abuse
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
