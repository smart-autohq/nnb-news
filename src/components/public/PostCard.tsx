import Link from "next/link";

export type PublicPostSummary = {
  id: string;
  title: string;
  slug: string;
  summary: string;
  coverImageUrl: string | null;
  publishedAt: Date | null;
  categoryName: string | null;
  categorySlug: string | null;
};

export function PostCard({ post }: { post: PublicPostSummary }) {
  const dateLabel = post.publishedAt
    ? post.publishedAt.toLocaleDateString("en-NG", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <article className="group flex flex-col bg-white border border-neutral-200 rounded-md overflow-hidden hover:border-neutral-400 transition-colors">
      <Link href={`/news/${post.slug}`} className="block overflow-hidden bg-neutral-100 aspect-[16/10]">
        {post.coverImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverImageUrl}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-neutral-900 text-white text-xs font-bold uppercase tracking-widest px-4 text-center">
            National News Broadcast
          </div>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1 gap-2">
        <div className="flex items-center justify-between gap-2 text-xs">
          {post.categoryName && post.categorySlug ? (
            <Link
              href={`/category/${post.categorySlug}`}
              className="font-bold uppercase tracking-wider text-[#0047AB] hover:underline"
            >
              {post.categoryName}
            </Link>
          ) : (
            <span className="font-bold uppercase tracking-wider text-neutral-500">
              News
            </span>
          )}
          {dateLabel && (
            <time className="text-neutral-500">{dateLabel}</time>
          )}
        </div>

        <h3 className="text-lg font-bold text-neutral-950 leading-snug group-hover:text-[#C40000] transition-colors">
          <Link href={`/news/${post.slug}`}>{post.title}</Link>
        </h3>

        {post.summary && (
          <p className="text-sm text-neutral-600 line-clamp-2 leading-relaxed">
            {post.summary}
          </p>
        )}
      </div>
    </article>
  );
}
