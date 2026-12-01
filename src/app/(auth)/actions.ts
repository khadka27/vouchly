"use server";

import { z } from "zod";
import { signIn, signOut } from "@/auth";

const magicLinkSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  callbackUrl: z.string().optional(),
});

export async function signInWithEmail(formData: FormData) {
  const parsed = magicLinkSchema.safeParse({
    email: formData.get("email"),
    callbackUrl: formData.get("callbackUrl") || "/dashboard",
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || "Invalid email address." };
  }

  await signIn("resend", {
    email: parsed.data.email,
    redirectTo: parsed.data.callbackUrl || "/dashboard",
  });

  return { ok: true };
}

export async function signInWithGoogle(callbackUrl = "/dashboard") {
  await signIn("google", { redirectTo: callbackUrl });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
