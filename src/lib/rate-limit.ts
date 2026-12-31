import { eq } from "drizzle-orm";
import { db } from "@/db";
import { loginAttempts } from "@/db/schema";

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function normalizeKey(email: string, ip?: string): string {
  return `${email.trim().toLowerCase()}::${ip?.trim() || "unknown"}`;
}

export async function checkLoginRateLimit(
  email: string,
  ip?: string
): Promise<{
  allowed: boolean;
  retryAfterSeconds: number;
}> {
  const key = normalizeKey(email, ip);
  const now = new Date();

  const [record] = await db
    .select({
      count: loginAttempts.count,
      resetAt: loginAttempts.resetAt,
    })
    .from(loginAttempts)
    .where(eq(loginAttempts.key, key))
    .limit(1);

  if (!record || now >= record.resetAt) {
    if (record) {
      await db.delete(loginAttempts).where(eq(loginAttempts.key, key));
    }
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (record.count >= MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil(
        (record.resetAt.getTime() - now.getTime()) / 1000
      ),
    };
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

export async function recordFailedLogin(
  email: string,
  ip?: string
): Promise<void> {
  const key = normalizeKey(email, ip);
  const now = new Date();
  const nextReset = new Date(now.getTime() + WINDOW_MS);

  const [record] = await db
    .select({
      count: loginAttempts.count,
      resetAt: loginAttempts.resetAt,
    })
    .from(loginAttempts)
    .where(eq(loginAttempts.key, key))
    .limit(1);

  if (!record || now >= record.resetAt) {
    await db
      .insert(loginAttempts)
      .values({ key, count: 1, resetAt: nextReset, updatedAt: now })
      .onConflictDoUpdate({
        target: loginAttempts.key,
        set: { count: 1, resetAt: nextReset, updatedAt: now },
      });
    return;
  }

  await db
    .update(loginAttempts)
    .set({ count: record.count + 1, updatedAt: now })
    .where(eq(loginAttempts.key, key));
}

export async function clearLoginRateLimit(
  email: string,
  ip?: string
): Promise<void> {
  const key = normalizeKey(email, ip);
  await db.delete(loginAttempts).where(eq(loginAttempts.key, key));
}
