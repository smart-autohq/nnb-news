import { notFound } from "next/navigation";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { categories, posts } from "@/db/schema";
import { SiteHeader } from "@/components/public/SiteHeader";
import { SiteFooter } from "@/components/public/SiteFooter";
import { PostCard } from "@/components/public/PostCard";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [cat] = await db
    .select({ name: categories.name })
    .from(categories)
    .where(eq(categories.slug, slug))
    .limit(1);

  if (!cat) {
    return { title: "Category Not Found | National News Broadcast" };
  }

  return {
    title: `${cat.name} | National News Broadcast`,
    description: `Latest ${cat.name} news and updates from National News Broadcast.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [category] = await db
    .select()
    .from(categories)
    .where(eq(categories.slug, slug))
    .limit(1);

  if (!category) {
    notFound();
  }

  const rows = await db
    .select({
      id: posts.id,
      title: posts.title,
      slug: posts.slug,
      summary: posts.summary,
      coverImageUrl: posts.coverImageUrl,
      publishedAt: posts.publishedAt,
      categoryName: categories.name,
      categorySlug: categories.slug,
    })
    .from(posts)
    .leftJoin(categories, eq(posts.categoryId, categories.id))
    .where(
      and(eq(posts.categoryId, category.id), eq(posts.status, "published"))
    )
    .orderBy(desc(posts.publishedAt));

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <SiteHeader activeSlug={category.slug} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
        <div className="flex items-center gap-3 border-b-2 border-[#0047AB] pb-3">
          <span className="w-2.5 h-7 bg-[#0047AB] inline-block" />
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-neutral-950">
            {category.name}
          </h1>
        </div>

        {rows.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-neutral-300 rounded-md bg-neutral-50 text-neutral-600">
            No published stories in <strong>{category.name}</strong> yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rows.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
