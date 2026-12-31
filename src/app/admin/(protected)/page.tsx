import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { categories, posts, users } from "@/db/schema";
import { requireSession } from "@/lib/auth-guards";
import {
  deletePostAction,
  togglePostStatusAction,
} from "@/lib/admin-actions";

export const instant = false;

export default async function AdminPostsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireSession();
  const { status } = await searchParams;
  const filter =
    status === "draft" || status === "published" ? status : "all";

  const rows = await db
    .select({
      id: posts.id,
      title: posts.title,
      slug: posts.slug,
      status: posts.status,
      featured: posts.featured,
      publishedAt: posts.publishedAt,
      updatedAt: posts.updatedAt,
      categoryName: categories.name,
      authorName: users.name,
    })
    .from(posts)
    .leftJoin(categories, eq(posts.categoryId, categories.id))
    .leftJoin(users, eq(posts.authorId, users.id))
    .where(filter === "all" ? undefined : eq(posts.status, filter))
    .orderBy(desc(posts.updatedAt));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Articles</h1>
          <p className="text-sm text-neutral-600">
            Create, edit, publish, and manage news posts.
          </p>
        </div>
        <Link
          href="/admin/posts/new"
          className="px-4 py-2 rounded-md bg-[#C40000] hover:bg-[#a00000] text-white text-sm font-semibold transition-colors"
        >
          + New Post
        </Link>
      </div>

      <div className="flex items-center gap-2 text-sm font-medium">
        {(["all", "published", "draft"] as const).map((tab) => {
          const active = filter === tab;
          return (
            <Link
              key={tab}
              href={tab === "all" ? "/admin" : `/admin?status=${tab}`}
              className={`px-3.5 py-1.5 rounded-full capitalize border transition-colors ${
                active
                  ? "bg-black text-white border-black"
                  : "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100"
              }`}
            >
              {tab}
            </Link>
          );
        })}
      </div>

      <div className="bg-white border border-neutral-200 rounded-md overflow-x-auto">
        {rows.length === 0 ? (
          <div className="p-10 text-center text-neutral-600">
            No {filter === "all" ? "" : filter} posts yet. Click{" "}
            <Link
              href="/admin/posts/new"
              className="text-[#C40000] font-semibold underline"
            >
              + New Post
            </Link>{" "}
            to publish your first story.
          </div>
        ) : (
          <table className="w-full text-sm text-left">
            <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-700 uppercase text-xs tracking-wider">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {rows.map((post) => {
                const isPublished = post.status === "published";
                return (
                  <tr key={post.id} className="hover:bg-neutral-50">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-neutral-900">
                        {post.title}
                      </div>
                      <div className="text-xs text-neutral-500">
                        {post.featured && (
                          <span className="text-[#C40000] font-bold mr-2">
                            FEATURED
                          </span>
                        )}
                        By {post.authorName ?? "Unknown"}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-neutral-700">
                      {post.categoryName ?? "Uncategorized"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          isPublished
                            ? "bg-blue-50 text-[#0047AB]"
                            : "bg-neutral-100 text-neutral-600"
                        }`}
                      >
                        {isPublished ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-neutral-600 whitespace-nowrap">
                      {post.updatedAt.toLocaleDateString("en-NG", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          className="px-2.5 py-1 rounded border border-neutral-300 text-xs font-medium text-neutral-800 hover:bg-neutral-100"
                        >
                          Edit
                        </Link>
                        <form
                          action={togglePostStatusAction.bind(
                            null,
                            post.id,
                            isPublished ? "draft" : "published"
                          )}
                        >
                          <button
                            type="submit"
                            className="px-2.5 py-1 rounded border border-[#0047AB] text-xs font-medium text-[#0047AB] hover:bg-blue-50 cursor-pointer"
                          >
                            {isPublished ? "Unpublish" : "Publish"}
                          </button>
                        </form>
                        <form action={deletePostAction.bind(null, post.id)}>
                          <button
                            type="submit"
                            className="px-2.5 py-1 rounded border border-red-300 text-xs font-medium text-[#C40000] hover:bg-red-50 cursor-pointer"
                          >
                            Delete
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
