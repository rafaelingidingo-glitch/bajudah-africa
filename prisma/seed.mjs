import crypto from "crypto";
import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const minerals = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "src/data/minerals.json"), "utf8")
);

async function main() {
  // 1. Seed BAJUDAH admin user (change this password after first sign-in).
  const adminEmail = process.env.ADMIN_EMAIL || "admin@bajudahafrica.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "Bajudah@2026!";
  const existingAdmin = await prisma.adminUser.findUnique({
    where: { email: adminEmail },
  });
  if (!existingAdmin) {
    await prisma.adminUser.create({
      data: {
        email: adminEmail,
        name: "BAJUDAH Administrator",
        passwordHash: hashPassword(adminPassword),
        role: "ADMIN",
      },
    });
    console.log("Seeded admin user:", adminEmail);
  } else {
    console.log("Admin user already exists:", adminEmail);
  }

  // 2. Seed the five published minerals.
  for (const mineral of minerals) {
    await prisma.mineral.upsert({
      where: { slug: mineral.slug },
      update: {},
      create: {
        slug: mineral.slug,
        name: mineral.name,
        shortDescription: mineral.shortDescription,
        fullDescription: mineral.fullDescription,
        image: mineral.image,
        imageAlt: mineral.imageAlt,
        gallery: mineral.gallery,
        specs: mineral.specs,
        published: mineral.published,
        sortOrder: mineral.sortOrder,
        seoTitle: mineral.seoTitle,
        seoDescription: mineral.seoDescription,
      },
    });
  }
  console.log(`Seeded ${minerals.length} minerals.`);
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
