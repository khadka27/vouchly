import { describe, expect, it } from "vitest";
import { slugify, formatRating } from "@/lib/utils";
import { PLANS, SITE_META } from "@/lib/plans";
import { checkRateLimit } from "@/lib/rate-limit";

describe("Vouchly core utilities & plans", () => {
  it("keeps meta title under 60 chars and description under 160 chars", () => {
    expect(SITE_META.title.length).toBeLessThanOrEqual(60);
    expect(SITE_META.description.length).toBeLessThanOrEqual(160);
  });

  it("slugifies business names cleanly", () => {
    expect(slugify("Cedar Grove Salon & Spa!")).toBe("cedar-grove-salon-spa");
    expect(slugify("  Harbor Plumbing Co.  ")).toBe("harbor-plumbing-co");
  });

  it("formats star ratings cleanly", () => {
    expect(formatRating(4.95)).toBe("5.0");
    expect(formatRating(4.82)).toBe("4.8");
  });

  it("enforces expected plan limits", () => {
    expect(PLANS.FREE.limits.walls).toBe(1);
    expect(PLANS.FREE.limits.testimonials).toBe(15);
    expect(PLANS.FREE.limits.removeBadge).toBe(false);
    expect(PLANS.PRO.limits.videoTestimonials).toBe(true);
    expect(PLANS.BUSINESS.limits.apiAccess).toBe(true);
  });

  it("rate limits requests after exceeding the window threshold", () => {
    const key = `test-key-${Date.now()}`;
    expect(checkRateLimit(key, { limit: 2, windowMs: 10_000 }).allowed).toBe(true);
    expect(checkRateLimit(key, { limit: 2, windowMs: 10_000 }).allowed).toBe(true);
    expect(checkRateLimit(key, { limit: 2, windowMs: 10_000 }).allowed).toBe(false);
  });
});
