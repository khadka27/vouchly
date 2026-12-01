import "server-only";
import { db } from "@/lib/db";
import { slugify } from "@/lib/utils";

async function createUniqueSlug(baseName: string): Promise<string> {
  const base = slugify(baseName) || "my-business";
  let candidate = base;
  let counter = 1;

  while (true) {
    const [ws, cf, wall] = await Promise.all([
      db.workspace.findUnique({ where: { slug: candidate }, select: { id: true } }),
      db.collectionForm.findUnique({ where: { slug: candidate }, select: { id: true } }),
      db.wall.findUnique({ where: { slug: candidate }, select: { id: true } }),
    ]);
    if (!ws && !cf && !wall) return candidate;
    counter += 1;
    candidate = `${base}-${counter}`;
  }
}

export async function ensureUserWorkspace(user: {
  id: string;
  email?: string | null;
  name?: string | null;
}) {
  const existing = await db.membership.findFirst({
    where: { userId: user.id },
    include: {
      workspace: {
        include: {
          subscription: true,
          collectionForms: { take: 1 },
          walls: { take: 1 },
        },
      },
    },
    orderBy: { createdAt: "asc" },
  });

  if (existing) {
    return existing.workspace;
  }

  const fallbackName =
    user.name?.trim() ||
    (user.email ? user.email.split("@")[0].replace(/[._-]/g, " ") : "My Business");
  const businessName =
    fallbackName.charAt(0).toUpperCase() + fallbackName.slice(1) + " Studio";
  const slug = await createUniqueSlug(fallbackName);

  const workspace = await db.workspace.create({
    data: {
      name: businessName,
      slug,
      memberships: {
        create: {
          userId: user.id,
          role: "OWNER",
        },
      },
      subscription: {
        create: {
          plan: "FREE",
          status: "ACTIVE",
        },
      },
      collectionForms: {
        create: {
          slug,
          title: `Share your experience with ${businessName}`,
          description:
            "Thank you for choosing us! Your honest review helps future customers feel confident.",
        },
      },
      walls: {
        create: {
          slug,
          name: "Main Wall of Love",
          headline: `What customers say about ${businessName}`,
          subheadline: "Real, email-verified reviews from our customers.",
        },
      },
    },
    include: {
      subscription: true,
      collectionForms: { take: 1 },
      walls: { take: 1 },
    },
  });

  return workspace;
}
