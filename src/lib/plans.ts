export type PlanId = "FREE" | "PRO" | "BUSINESS";

export interface PlanDefinition {
  id: PlanId;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number; // billed yearly per month equivalent
  yearlyTotal: number;
  popular?: boolean;
  cta: string;
  limits: {
    walls: number; // -1 for unlimited
    testimonials: number; // -1 for unlimited
    videoTestimonials: boolean;
    removeBadge: boolean;
    customDomain: boolean;
    teamMembers: number;
    apiAccess: boolean;
    whiteLabel: boolean;
  };
  features: string[];
}

export const PLANS: Record<PlanId, PlanDefinition> = {
  FREE: {
    id: "FREE",
    name: "Free",
    tagline: "Everything you need to start collecting real customer love.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    yearlyTotal: 0,
    cta: "Start free",
    limits: {
      walls: 1,
      testimonials: 15,
      videoTestimonials: false,
      removeBadge: false,
      customDomain: false,
      teamMembers: 1,
      apiAccess: false,
      whiteLabel: false,
    },
    features: [
      "1 Wall of Love & 1 collection link",
      "Up to 15 approved text & photo testimonials",
      "Email-confirmed Verified Customer badge",
      "QR code & email request templates",
      "Embeddable widget (< 15 KB) & hosted /w/ page",
      "Includes subtle \"Powered by Vouchly\" badge",
    ],
  },
  PRO: {
    id: "PRO",
    name: "Pro",
    tagline: "For growing small businesses that want unlimited social proof.",
    monthlyPrice: 19,
    yearlyPrice: 15,
    yearlyTotal: 180,
    popular: true,
    cta: "Start 14-day free trial",
    limits: {
      walls: -1,
      testimonials: -1,
      videoTestimonials: true,
      removeBadge: true,
      customDomain: true,
      teamMembers: 1,
      apiAccess: false,
      whiteLabel: false,
    },
    features: [
      "Unlimited Walls of Love & unlimited testimonials",
      "Video testimonial uploads (up to 90s HD)",
      "Remove \"Powered by Vouchly\" badge",
      "Custom domain for your hosted Wall of Love",
      "Social share PNG image exporter (1:1, 4:5, 9:16)",
      "Google Business Profile verified import",
      "Priority email support",
    ],
  },
  BUSINESS: {
    id: "BUSINESS",
    name: "Business",
    tagline: "Built for multi-location businesses, agencies, and teams.",
    monthlyPrice: 49,
    yearlyPrice: 39,
    yearlyTotal: 468,
    cta: "Start Business trial",
    limits: {
      walls: -1,
      testimonials: -1,
      videoTestimonials: true,
      removeBadge: true,
      customDomain: true,
      teamMembers: 10,
      apiAccess: true,
      whiteLabel: true,
    },
    features: [
      "Everything in Pro, plus up to 10 team members",
      "Full white-label collection & wall experience",
      "REST API keys & real-time webhooks",
      "Automated email follow-up reminders",
      "Bulk CSV/JSON export & compliance logs",
      "Dedicated onboarding for agencies & franchises",
    ],
  },
};

export const SITE_META = {
  name: "Vouchly",
  title: "Vouchly: Testimonial Wall for Small Businesses",
  description:
    "Collect real customer testimonials and show them on a beautiful Wall of Love. Easy to set up, free to start, built for US small businesses.",
  tagline: "Real reviews. Real customers. One beautiful wall.",
  h1: "Collect Real Testimonials and Turn Them Into Sales",
  subheadline:
    "Send one link, approve the best reviews, and embed a Wall of Love on your website in minutes.",
  supportEmail: "hello@vouchly.app",
  abuseEmail: "trust@vouchly.app",
};
