import { config } from "dotenv";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

config({ path: ".env.local" });

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("Error: DATABASE_URL is not set in .env.local");
  process.exit(1);
}

const sql = neon(databaseUrl);
const db = drizzle(sql, { schema });

const DEFAULT_CATEGORIES = [
  { name: "Politics", slug: "politics" },
  { name: "Governance", slug: "governance" },
  { name: "Economy", slug: "economy" },
  { name: "Infrastructure", slug: "infrastructure" },
  { name: "Press Releases", slug: "press-releases" },
  { name: "Opinion", slug: "opinion" },
];

async function withRetry<T>(fn: () => Promise<T>, retries = 3): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        console.log(`Connection hiccup (attempt ${attempt}/${retries}), retrying...`);
        await new Promise((r) => setTimeout(r, 1500));
      }
    }
  }
  throw lastError;
}

async function seed() {
  console.log("Seeding categories...");
  await withRetry(() =>
    db
      .insert(schema.categories)
      .values(DEFAULT_CATEGORIES)
      .onConflictDoNothing({ target: schema.categories.slug })
  );

  const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  const adminName = process.env.SEED_ADMIN_NAME?.trim() || "Chief Editor";

  if (adminEmail && adminPassword) {
    const existing = await withRetry(() =>
      db
        .select({ id: schema.users.id })
        .from(schema.users)
        .where(eq(schema.users.email, adminEmail))
        .limit(1)
    );

    if (existing.length === 0) {
      const passwordHash = await bcrypt.hash(adminPassword, 12);
      await withRetry(() =>
        db.insert(schema.users).values({
          name: adminName,
          email: adminEmail,
          passwordHash,
          role: "admin",
        })
      );
      console.log(`Created admin user: ${adminEmail}`);
    } else {
      console.log(`Admin user already exists: ${adminEmail}`);
    }
  } else {
    console.log(
      "Skipping admin user creation (set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env.local to seed one)."
    );
  }

  console.log("Seed complete.");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
