"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { del } from "@vercel/blob";
import { eq, inArray } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/db";
import { categories, posts, postTags, tags, users } from "@/db/schema";
import { requireAdmin, requireSession } from "@/lib/auth-guards";
import { sanitizePostHtml } from "@/lib/sanitize";
import { slugify } from "@/lib/slug";
import { signOut } from "@/auth";

const postSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(200),
  slug: z.string().trim().optional(),
  summary: z.string().trim().max(600).default(""),
  body: z.string().default(""),
  coverImageUrl: z
    .string()
    .trim()
    .refine(
      (val) => !val || val.startsWith("https://") || val.startsWith("/"),
      "Cover image URL must be a valid https URL"
    )
    .optional(),
  categoryId: z.string().uuid().optional().or(z.literal("")),
  status: z.enum(["draft", "published"]).default("draft"),
  featured: z.boolean().default(false),
});

async function deleteBlobIfManaged(url?: string | null) {
  if (!url || !process.env.BLOB_READ_WRITE_TOKEN) return;
  if (!url.includes(".public.blob.vercel-storage.com")) return;
  try {
    await del(url);
  } catch (err) {
    console.error("Failed to delete old Vercel Blob:", err);
  }
}

async function resolveInlineCategory(
  formData: FormData,
  fallbackCategoryId: string | undefined,
  role: "admin" | "editor"
): Promise<string | null> {
  const newCategoryName = String(formData.get("newCategoryName") ?? "").trim();
  if (!newCategoryName || role !== "admin") {
    return fallbackCategoryId || null;
  }

  const slug = slugify(newCategoryName);
  if (!slug) return fallbackCategoryId || null;

  await db
    .insert(categories)
    .values({ name: newCategoryName, slug })
    .onConflictDoNothing({ target: categories.slug });

  const [cat] = await db
    .select({ id: categories.id })
    .from(categories)
    .where(eq(categories.slug, slug))
    .limit(1);

  return cat?.id ?? (fallbackCategoryId || null);
}

async function resolveInlineTagIds(formData: FormData): Promise<string[]> {
  const existingIds = formData
    .getAll("tagIds")
    .map(String)
    .filter((id) => id.length > 0);

  const rawNewTags = String(formData.get("newTags") ?? "");
  const newTagNames = rawNewTags
    .split(",")
    .map((t) => t.trim())
    .filter((t) => t.length >= 2)
    .slice(0, 15);

  if (newTagNames.length === 0) {
    return Array.from(new Set(existingIds));
  }

  const newTagRows = newTagNames
    .map((name) => ({ name, slug: slugify(name) }))
    .filter((t) => t.slug.length > 0);

  if (newTagRows.length > 0) {
    await db
      .insert(tags)
      .values(newTagRows)
      .onConflictDoNothing({ target: tags.slug });

    const createdTags = await db
      .select({ id: tags.id })
      .from(tags)
      .where(
        inArray(
          tags.slug,
          newTagRows.map((t) => t.slug)
        )
      );

    existingIds.push(...createdTags.map((t) => t.id));
  }

  return Array.from(new Set(existingIds));
}

export async function logoutAction() {
  await signOut({ redirectTo: "/admin/login" });
}

export async function createPostAction(formData: FormData) {
  const { user } = await requireSession();

  const parsed = postSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug") || undefined,
    summary: formData.get("summary") ?? "",
    body: formData.get("body") ?? "",
    coverImageUrl: formData.get("coverImageUrl") || undefined,
    categoryId: formData.get("categoryId") ?? "",
    status: formData.get("status") === "published" ? "published" : "draft",
    featured: formData.get("featured") === "on",
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid post data");
  }

  const baseSlug = slugify(parsed.data.slug || parsed.data.title) || "post";
  let finalSlug = baseSlug;
  const existing = await db
    .select({ id: posts.id })
    .from(posts)
    .where(eq(posts.slug, baseSlug))
    .limit(1);
  if (existing.length > 0) {
    finalSlug = `${baseSlug}-${Date.now().toString(36)}`;
  }

  const categoryId = await resolveInlineCategory(
    formData,
    parsed.data.categoryId,
    user.role
  );

  const now = new Date();
  const [inserted] = await db
    .insert(posts)
    .values({
      title: parsed.data.title,
      slug: finalSlug,
      summary: parsed.data.summary,
      body: sanitizePostHtml(parsed.data.body),
      coverImageUrl: parsed.data.coverImageUrl || null,
      categoryId,
      authorId: user.id,
      status: parsed.data.status,
      featured: parsed.data.featured,
      publishedAt: parsed.data.status === "published" ? now : null,
      createdAt: now,
      updatedAt: now,
    })
    .returning({ id: posts.id });

  const tagIds = await resolveInlineTagIds(formData);
  if (inserted && tagIds.length > 0) {
    await db
      .insert(postTags)
      .values(tagIds.map((tagId) => ({ postId: inserted.id, tagId })))
      .onConflictDoNothing();
  }

  revalidatePath("/admin");
  revalidatePath("/");
  redirect("/admin");
}

export async function updatePostAction(postId: string, formData: FormData) {
  const { user } = await requireSession();

  const parsed = postSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug") || undefined,
    summary: formData.get("summary") ?? "",
    body: formData.get("body") ?? "",
    coverImageUrl: formData.get("coverImageUrl") || undefined,
    categoryId: formData.get("categoryId") ?? "",
    status: formData.get("status") === "published" ? "published" : "draft",
    featured: formData.get("featured") === "on",
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid post data");
  }

  const [existing] = await db
    .select({
      id: posts.id,
      slug: posts.slug,
      publishedAt: posts.publishedAt,
      coverImageUrl: posts.coverImageUrl,
    })
    .from(posts)
    .where(eq(posts.id, postId))
    .limit(1);

  if (!existing) {
    throw new Error("Post not found");
  }

  const nextCoverImageUrl = parsed.data.coverImageUrl || null;
  if (existing.coverImageUrl && existing.coverImageUrl !== nextCoverImageUrl) {
    await deleteBlobIfManaged(existing.coverImageUrl);
  }

  const newSlug = parsed.data.slug
    ? slugify(parsed.data.slug) || existing.slug
    : existing.slug;

  const now = new Date();
  const nextPublishedAt =
    parsed.data.status === "published"
      ? existing.publishedAt ?? now
      : null;

  const categoryId = await resolveInlineCategory(
    formData,
    parsed.data.categoryId,
    user.role
  );

  await db
    .update(posts)
    .set({
      title: parsed.data.title,
      slug: newSlug,
      summary: parsed.data.summary,
      body: sanitizePostHtml(parsed.data.body),
      coverImageUrl: parsed.data.coverImageUrl || null,
      categoryId,
      status: parsed.data.status,
      featured: parsed.data.featured,
      publishedAt: nextPublishedAt,
      updatedAt: now,
    })
    .where(eq(posts.id, postId));

  const tagIds = await resolveInlineTagIds(formData);
  await db.delete(postTags).where(eq(postTags.postId, postId));
  if (tagIds.length > 0) {
    await db
      .insert(postTags)
      .values(tagIds.map((tagId) => ({ postId, tagId })))
      .onConflictDoNothing();
  }

  revalidatePath("/admin");
  revalidatePath("/");
  redirect("/admin");
}

export async function togglePostStatusAction(
  postId: string,
  nextStatus: "draft" | "published"
) {
  await requireSession();
  const now = new Date();

  await db
    .update(posts)
    .set({
      status: nextStatus,
      publishedAt: nextStatus === "published" ? now : null,
      updatedAt: now,
    })
    .where(eq(posts.id, postId));

  revalidatePath("/admin");
  revalidatePath("/");
}

export async function deletePostAction(postId: string) {
  await requireSession();
  const [existing] = await db
    .select({ coverImageUrl: posts.coverImageUrl })
    .from(posts)
    .where(eq(posts.id, postId))
    .limit(1);

  await db.delete(posts).where(eq(posts.id, postId));
  await deleteBlobIfManaged(existing?.coverImageUrl);
  revalidatePath("/admin");
  revalidatePath("/");
}

// ---------- Admin-only: Categories ----------

const categorySchema = z.object({
  name: z.string().trim().min(2, "Category name is required").max(80),
});

export async function createCategoryAction(formData: FormData) {
  await requireAdmin();
  const parsed = categorySchema.safeParse({ name: formData.get("name") });
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid category");
  }

  const slug = slugify(parsed.data.name);
  if (!slug) throw new Error("Invalid category name");

  await db
    .insert(categories)
    .values({ name: parsed.data.name, slug })
    .onConflictDoNothing({ target: categories.slug });

  revalidatePath("/admin/categories");
  revalidatePath("/");
}

export async function renameCategoryAction(categoryId: string, formData: FormData) {
  await requireAdmin();
  const parsed = categorySchema.safeParse({ name: formData.get("name") });
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid category");
  }

  const slug = slugify(parsed.data.name);
  await db
    .update(categories)
    .set({ name: parsed.data.name, slug })
    .where(eq(categories.id, categoryId));

  revalidatePath("/admin/categories");
  revalidatePath("/");
}

export async function deleteCategoryAction(categoryId: string) {
  await requireAdmin();
  await db.delete(categories).where(eq(categories.id, categoryId));
  revalidatePath("/admin/categories");
  revalidatePath("/");
}

// ---------- Admin-only: Tags ----------

const tagSchema = z.object({
  name: z.string().trim().min(2, "Tag name is required").max(60),
});

export async function createTagAction(formData: FormData) {
  await requireAdmin();
  const parsed = tagSchema.safeParse({ name: formData.get("name") });
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid tag");
  }

  const slug = slugify(parsed.data.name);
  if (!slug) throw new Error("Invalid tag name");

  await db
    .insert(tags)
    .values({ name: parsed.data.name, slug })
    .onConflictDoNothing({ target: tags.slug });

  revalidatePath("/admin/tags");
  revalidatePath("/admin/posts/new");
}

export async function renameTagAction(tagId: string, formData: FormData) {
  await requireAdmin();
  const parsed = tagSchema.safeParse({ name: formData.get("name") });
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid tag");
  }

  const slug = slugify(parsed.data.name);
  await db
    .update(tags)
    .set({ name: parsed.data.name, slug })
    .where(eq(tags.id, tagId));

  revalidatePath("/admin/tags");
}

export async function deleteTagAction(tagId: string) {
  await requireAdmin();
  await db.delete(tags).where(eq(tags.id, tagId));
  revalidatePath("/admin/tags");
}

// ---------- Admin-only: Users ----------

const createUserSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Valid email required").toLowerCase(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["admin", "editor"]).default("editor"),
});

export async function createUserAction(formData: FormData) {
  await requireAdmin();
  const parsed = createUserSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: formData.get("role") === "admin" ? "admin" : "editor",
  });

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid user data");
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  await db.insert(users).values({
    name: parsed.data.name,
    email: parsed.data.email,
    passwordHash,
    role: parsed.data.role,
  });

  revalidatePath("/admin/users");
}

export async function updateUserRoleAction(
  userId: string,
  role: "admin" | "editor"
) {
  const { user: current } = await requireAdmin();
  if (current.id === userId && role !== "admin") {
    throw new Error("You cannot remove your own admin role.");
  }

  await db.update(users).set({ role }).where(eq(users.id, userId));
  revalidatePath("/admin/users");
}

export async function deleteUserAction(userId: string) {
  const { user: current } = await requireAdmin();
  if (current.id === userId) {
    throw new Error("You cannot delete your own account.");
  }

  await db.delete(users).where(eq(users.id, userId));
  revalidatePath("/admin/users");
}
