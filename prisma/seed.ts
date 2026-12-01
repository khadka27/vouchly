import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const demoOwner = await prisma.user.upsert({
    where: { email: "maya@cedargrovesalon.example" },
    update: {},
    create: {
      email: "maya@cedargrovesalon.example",
      name: "Maya Lin",
      emailVerified: new Date(),
    },
  });

  const existingWorkspace = await prisma.workspace.findUnique({
    where: { slug: "cedar-grove-salon" },
  });

  if (!existingWorkspace) {
    const workspace = await prisma.workspace.create({
      data: {
        name: "Cedar Grove Salon & Spa",
        slug: "cedar-grove-salon",
        industry: "Salons & Spas",
        websiteUrl: "https://cedargrovesalon.example",
        brandColor: "#4F46E5",
        memberships: {
          create: {
            userId: demoOwner.id,
            role: "OWNER",
          },
        },
        subscription: {
          create: {
            plan: "PRO",
            status: "ACTIVE",
          },
        },
        collectionForms: {
          create: {
            slug: "cedar-grove-salon",
            title: "How was your visit to Cedar Grove Salon?",
            description:
              "Thank you for trusting us with your hair & skin care! Share an honest review to help neighbors in Austin discover us.",
            brandColor: "#4F46E5",
            thankYouTitle: "Thank you for sharing your story!",
            thankYouMessage:
              "We sent a quick verification email so your review earns the Verified Customer badge.",
            allowPhoto: true,
            allowVideo: true,
          },
        },
        walls: {
          create: {
            slug: "cedar-grove-salon",
            name: "Main Website Wall",
            headline: "Loved by 400+ Austin Guests",
            subheadline: "Every review below was submitted and email-verified by a real guest.",
            layout: "MASONRY",
            theme: "LIGHT",
            showPoweredBy: false,
          },
        },
      },
    });

    const sampleReviews = [
      {
        rating: 5,
        body: "Maya completely saved my balayage after a box-dye disaster. She walked me through every step, listened carefully, and the color still looks fresh eight weeks later.",
        authorName: "Elena Rodriguez",
        authorEmail: "elena.r@example.com",
        authorTitle: "Marketing Lead",
        authorCompany: "South Congress Dental",
        tags: ["Balayage", "Color"],
        featured: true,
        status: "APPROVED" as const,
        verifiedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12),
      },
      {
        rating: 5,
        body: "Booked a last-minute bridal trial for four bridesmaids and myself. Zero stress, right on schedule, and my updo survived an outdoor Texas wedding in July!",
        authorName: "Hannah Brooks",
        authorEmail: "hannah.b@example.com",
        authorTitle: "Bride",
        authorCompany: "Austin, TX",
        tags: ["Bridal", "Styling"],
        featured: true,
        status: "APPROVED" as const,
        verifiedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8),
      },
      {
        rating: 5,
        body: "Cleanest studio in town and super transparent pricing—no surprise add-ons at checkout. Already booked my next quarterly trim.",
        authorName: "Marcus Vance",
        authorEmail: "marcus.v@example.com",
        authorTitle: "Architect",
        authorCompany: "Vance Studio",
        tags: ["Haircut", "Service"],
        featured: false,
        status: "APPROVED" as const,
        verifiedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4),
      },
      {
        rating: 4,
        body: "Loved my keratin treatment! Parking on Saturday morning was a little tight, so arrive five minutes early, but the results are unbeatable.",
        authorName: "Priya Patel",
        authorEmail: "priya.p@example.com",
        authorTitle: "Product Designer",
        authorCompany: "Austin, TX",
        tags: ["Treatment"],
        featured: false,
        status: "PENDING" as const,
        verifiedAt: new Date(Date.now() - 1000 * 60 * 60 * 12),
      },
    ];

    for (const review of sampleReviews) {
      await prisma.testimonial.create({
        data: {
          workspaceId: workspace.id,
          source: "DIRECT_FORM",
          ...review,
        },
      });
    }
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
