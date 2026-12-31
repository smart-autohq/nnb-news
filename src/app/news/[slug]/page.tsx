import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { and, desc, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { categories, posts, users } from "@/db/schema";
import { sanitizePostHtml } from "@/lib/sanitize";
import { SiteHeader } from "@/components/public/SiteHeader";
import { SiteFooter } from "@/components/public/SiteFooter";
import { ShareButtons } from "@/components/public/ShareButtons";
import { PostCard } from "@/components/public/PostCard";

export const instant = false;

function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.AUTH_URL ||
    "http://localhost:3000"
  ).replace(/\/$/, "");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const [post] = await db
    .select({
      title: posts.title,
      summary: posts.summary,
      coverImageUrl: posts.coverImageUrl,
      publishedAt: posts.publishedAt,
    })
    .from(posts)
    .where(and(eq(posts.slug, slug), eq(posts.status, "published")))
    .limit(1);

  if (!post) {
    return {
      title: "Article Not Found | National News Broadcast",
    };
  }

  const siteUrl = getSiteUrl();
  const articleUrl = `${siteUrl}/news/${slug}`;
  const imageUrl = post.coverImageUrl || `${siteUrl}/assets/logo.png`;
  const description =
    post.summary || "Read the full story on National News Broadcast.";

  return {
    title: `${post.title} | National News Broadcast`,
    description,
    openGraph: {
      type: "article",
      url: articleUrl,
      title: post.title,
      description,
      siteName: "National News Broadcast",
      publishedTime: post.publishedAt?.toISOString(),
      images: [
        {
          url: imageUrl,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [post] = await db
    .select({
      id: posts.id,
      title: posts.title,
      slug: posts.slug,
      summary: posts.summary,
      body: posts.body,
      coverImageUrl: posts.coverImageUrl,
      publishedAt: posts.publishedAt,
      categoryId: posts.categoryId,
      categoryName: categories.name,
      categorySlug: categories.slug,
      authorName: users.name,
    })
    .from(posts)
    .leftJoin(categories, eq(posts.categoryId, categories.id))
    .leftJoin(users, eq(posts.authorId, users.id))
    .where(and(eq(posts.slug, slug), eq(posts.status, "published")))
    .limit(1);

  // Strictly block drafts or unknown slugs
  if (!post) {
    notFound();
  }

  const related = await db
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
    .where(and(eq(posts.status, "published"), ne(posts.id, post.id)))
    .orderBy(desc(posts.publishedAt))
    .limit(3);

  const safeBody = sanitizePostHtml(post.body);
  const articleUrl = `${getSiteUrl()}/news/${post.slug}`;
  const publishedDate = post.publishedAt
    ? post.publishedAt.toLocaleDateString("en-NG", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <SiteHeader activeSlug={post.categorySlug ?? undefined} />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8 sm:space-y-10">
        <article className="space-y-6">
          <div className="space-y-3">
            {post.categoryName && post.categorySlug && (
              <Link
                href={`/category/${post.categorySlug}`}
                className="inline-block px-2.5 py-1 bg-[#0047AB] text-white text-xs font-bold uppercase tracking-wider rounded-sm"
              >
                {post.categoryName}
              </Link>
            )}

            <h1 className="text-2xl sm:text-4xl font-extrabold text-neutral-950 leading-tight">
              {post.title}
            </h1>

            {post.summary && (
              <p className="text-lg text-neutral-700 leading-relaxed font-medium">
                {post.summary}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-neutral-200 text-xs sm:text-sm text-neutral-600">
              <div className="flex flex-wrap items-center gap-3">
                <span>
                  By{" "}
                  <strong className="text-neutral-900">
                    {post.authorName ?? "Editorial Desk"}
                  </strong>
                </span>
                {publishedDate && (
                  <>
                    <span className="text-neutral-300">|</span>
                    <time>{publishedDate}</time>
                  </>
                )}
              </div>

              <ShareButtons title={post.title} url={articleUrl} />
            </div>
          </div>

          {post.coverImageUrl && (
            <figure className="overflow-hidden rounded-md bg-neutral-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.coverImageUrl}
                alt={post.title}
                className="w-full max-h-[520px] object-cover"
              />
            </figure>
          )}

          <div
            className="text-neutral-900 text-base sm:text-lg leading-relaxed space-y-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-6 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-5 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-4 [&_blockquote]:border-[#C40000] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-neutral-700 [&_a]:text-[#0047AB] [&_a]:underline"
            dangerouslySetInnerHTML={{ __html: safeBody }}
          />

          <div className="pt-6 border-t border-neutral-200">
            <ShareButtons title={post.title} url={articleUrl} />
          </div>
        </article>

        {related.length > 0 && (
          <section className="space-y-5 pt-6 border-t-2 border-neutral-950">
            <h2 className="text-xl font-extrabold uppercase tracking-tight text-neutral-950">
              More Stories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((item) => (
                <PostCard key={item.id} post={item} />
              ))}
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
