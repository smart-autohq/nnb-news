import { notFound } from "next/navigation";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { categories, posts } from "@/db/schema";
import { requireSession } from "@/lib/auth-guards";
import { updatePostAction } from "@/lib/admin-actions";
import { PostForm } from "@/components/admin/PostForm";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireSession();
  const { id } = await params;

  const [post] = await db
    .select()
    .from(posts)
    .where(eq(posts.id, id))
    .limit(1);

  if (!post) {
    notFound();
  }

  const allCategories = await db
    .select({ id: categories.id, name: categories.name })
    .from(categories)
    .orderBy(asc(categories.name));

  const boundUpdateAction = updatePostAction.bind(null, post.id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Edit Post</h1>
        <p className="text-sm text-neutral-600">
          Update the article details, cover photo, or publishing status.
        </p>
      </div>

      <PostForm
        categories={allCategories}
        initialValues={{
          title: post.title,
          slug: post.slug,
          summary: post.summary,
          body: post.body,
          coverImageUrl: post.coverImageUrl,
          categoryId: post.categoryId,
          status: post.status,
          featured: post.featured,
        }}
        action={boundUpdateAction}
        submitLabel="Update Post"
      />
    </div>
  );
}
