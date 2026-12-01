import { NextResponse } from "next/server";
import { z } from "zod";
import { AbuseReportReason } from "@prisma/client";
import { db } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const abuseReportSchema = z.object({
  reporterEmail: z.string().trim().email("Please enter a valid email address."),
  targetUrl: z
    .string()
    .trim()
    .min(3, "Please provide the Wall URL or business slug.")
    .max(500),
  reason: z.nativeEnum(AbuseReportReason),
  details: z
    .string()
    .trim()
    .min(15, "Please describe the issue (at least 15 characters).")
    .max(2000),
  testimonialId: z.string().trim().optional(),
  wallId: z.string().trim().optional(),
  website: z.string().max(0).optional(), // honeypot
});

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`abuse:${ip}`, { limit: 5, windowMs: 60_000 * 15 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many reports submitted. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = abuseReportSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Please check your report details." },
      { status: 400 }
    );
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const report = await db.abuseReport.create({
    data: {
      reporterEmail: parsed.data.reporterEmail,
      targetUrl: parsed.data.targetUrl,
      reason: parsed.data.reason,
      details: parsed.data.details,
      testimonialId: parsed.data.testimonialId || undefined,
      wallId: parsed.data.wallId || undefined,
    },
    select: { id: true },
  });

  return NextResponse.json({ ok: true, id: report.id }, { status: 201 });
}
