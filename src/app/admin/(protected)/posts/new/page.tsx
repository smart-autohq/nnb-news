import { asc } from "drizzle-orm";
import { db } from "@/db";
import { categories, tags } from "@/db/schema";
import { requireSession } from "@/lib/auth-guards";
import { createPostAction } from "@/lib/admin-actions";
import { PostForm } from "@/components/admin/PostForm";

export const instant = false;

export default async function NewPostPage() {
  await requireSession();
  const [allCategories, allTags] = await Promise.all([
    db
      .select({ id: categories.id, name: categories.name })
      .from(categories)
      .orderBy(asc(categories.name)),
    db.select({ id: tags.id, name: tags.name }).from(tags).orderBy(asc(tags.name)),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Create New Post</h1>
        <p className="text-sm text-neutral-600">
          Write your article, upload a cover photo, and save as draft or publish live.
        </p>
      </div>

      <PostForm
        categories={allCategories}
        tags={allTags}
        action={createPostAction}
        submitLabel="Save Post"
      />
    </div>
  );
}
