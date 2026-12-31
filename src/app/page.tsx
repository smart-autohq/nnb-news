import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { categories, posts } from "@/db/schema";
import { SiteHeader } from "@/components/public/SiteHeader";
import { SiteFooter } from "@/components/public/SiteFooter";
import { PostCard } from "@/components/public/PostCard";

export const instant = false;

export default async function HomePage() {
  const publishedPosts = await db
    .select({
      id: posts.id,
      title: posts.title,
      slug: posts.slug,
      summary: posts.summary,
      coverImageUrl: posts.coverImageUrl,
      featured: posts.featured,
      publishedAt: posts.publishedAt,
      categoryName: categories.name,
      categorySlug: categories.slug,
    })
    .from(posts)
    .leftJoin(categories, eq(posts.categoryId, categories.id))
    .where(eq(posts.status, "published"))
    .orderBy(desc(posts.publishedAt))
    .limit(13);

  const hero = publishedPosts.find((p) => p.featured) ?? publishedPosts[0];
  const latestPosts = hero
    ? publishedPosts.filter((p) => p.id !== hero.id).slice(0, 12)
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <SiteHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-10 sm:space-y-12">
        {hero ? (
          <section aria-label="Featured story">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-b border-neutral-200 pb-10">
              <div className="lg:col-span-7">
                <Link
                  href={`/news/${hero.slug}`}
                  className="block overflow-hidden rounded-md bg-neutral-100 aspect-[16/10]"
                >
                  {hero.coverImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={hero.coverImageUrl}
                      alt={hero.title}
                      className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-neutral-950 text-white text-sm font-bold uppercase tracking-widest">
                      National News Broadcast
                    </div>
                  )}
                </Link>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider">
                  <span className="px-2.5 py-1 bg-[#C40000] text-white rounded-sm">
                    Featured
                  </span>
                  {hero.categoryName && hero.categorySlug && (
                    <Link
                      href={`/category/${hero.categorySlug}`}
                      className="text-[#0047AB] hover:underline"
                    >
                      {hero.categoryName}
                    </Link>
                  )}
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold text-neutral-950 leading-tight">
                  <Link
                    href={`/news/${hero.slug}`}
                    className="hover:text-[#C40000] transition-colors"
                  >
                    {hero.title}
                  </Link>
                </h1>

                {hero.summary && (
                  <p className="text-base text-neutral-700 leading-relaxed">
                    {hero.summary}
                  </p>
                )}

                <div className="flex items-center justify-between pt-2">
                  {hero.publishedAt && (
                    <time className="text-xs text-neutral-500 font-medium">
                      {hero.publishedAt.toLocaleDateString("en-NG", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </time>
                  )}
                  <Link
                    href={`/news/${hero.slug}`}
                    className="text-sm font-bold text-[#0047AB] hover:underline"
                  >
                    Read Full Story &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="py-16 text-center border border-dashed border-neutral-300 rounded-md bg-neutral-50">
            <h1 className="text-2xl font-bold text-neutral-900 mb-2">
              Welcome to National News Broadcast
            </h1>
            <p className="text-neutral-600">
              No published stories yet. Check back soon for the latest news and updates.
            </p>
          </section>
        )}

        {latestPosts.length > 0 && (
          <section aria-label="Latest news" className="space-y-6">
            <div className="flex items-center gap-3 border-b-2 border-neutral-950 pb-2">
              <span className="w-2.5 h-6 bg-[#C40000] inline-block" />
              <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-neutral-950">
                Latest News
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
