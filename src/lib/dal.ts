import "server-only";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { ensureUserWorkspace } from "@/lib/workspace";

export async function getOptionalSession() {
  return auth();
}

export async function requireUser() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true, image: true },
  });

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function requireWorkspace() {
  const user = await requireUser();
  const workspace = await ensureUserWorkspace(user);
  return { user, workspace };
}
