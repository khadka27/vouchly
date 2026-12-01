import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { SITE_META } from "@/lib/plans";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  businessName: z.string().trim().max(120).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000),
  website: z.string().max(0).optional(), // honeypot
});

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`contact:${ip}`, { limit: 5, windowMs: 60_000 * 10 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many messages sent. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid form data." },
      { status: 400 }
    );
  }

  if (parsed.data.website) {
    // Honeypot tripped; return success silently
    return NextResponse.json({ ok: true });
  }

  if (process.env.RESEND_API_KEY) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "Vouchly <hello@vouchly.app>",
      to: SITE_META.supportEmail,
      replyTo: parsed.data.email,
      subject: `[Vouchly Contact] ${parsed.data.name}${
        parsed.data.businessName ? ` (${parsed.data.businessName})` : ""
      }`,
      text: `From: ${parsed.data.name} <${parsed.data.email}>\nBusiness: ${
        parsed.data.businessName || "N/A"
      }\n\n${parsed.data.message}`,
    });
  } else if (process.env.NODE_ENV !== "production") {
    console.info("[Vouchly Dev Contact]", parsed.data);
  }

  return NextResponse.json({ ok: true });
}
