import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import type { UserRole } from "@/types/next-auth";

export type LiveSessionUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

async function fetchLiveUser(userId: string): Promise<LiveSessionUser | null> {
  const [user] = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
    })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  return user ?? null;
}

export async function requireSession(): Promise<{ user: LiveSessionUser }> {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/admin/login");
  }

  const liveUser = await fetchLiveUser(session.user.id);
  if (!liveUser) {
    redirect("/admin/login");
  }

  return { user: liveUser };
}

export async function requireRole(
  allowedRoles: UserRole[]
): Promise<{ user: LiveSessionUser }> {
  const { user } = await requireSession();
  if (!allowedRoles.includes(user.role)) {
    throw new Error("Forbidden: insufficient permissions for this action.");
  }
  return { user };
}

export async function requireAdmin(): Promise<{ user: LiveSessionUser }> {
  return requireRole(["admin"]);
}

export async function assertSessionForApi(): Promise<{
  user: LiveSessionUser;
} | null> {
  const session = await auth();
  if (!session?.user?.id) {
    return null;
  }
  const liveUser = await fetchLiveUser(session.user.id);
  if (!liveUser) {
    return null;
  }
  return { user: liveUser };
}

export async function assertAdminForApi(): Promise<{
  user: LiveSessionUser;
} | null> {
  const verified = await assertSessionForApi();
  if (!verified || verified.user.role !== "admin") {
    return null;
  }
  return verified;
}
