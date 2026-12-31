import Link from "next/link";
import Image from "next/image";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { categories } from "@/db/schema";

export async function SiteHeader({ activeSlug }: { activeSlug?: string }) {
  const allCategories = await db
    .select({ id: categories.id, name: categories.name, slug: categories.slug })
    .from(categories)
    .orderBy(asc(categories.name));

  const today = new Date().toLocaleDateString("en-NG", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <header className="bg-white border-b border-neutral-200 sticky top-0 z-40 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      {/* Top thin utility strip */}
      <div className="bg-neutral-950 text-white text-[11px] sm:text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-1.5 flex items-center justify-between gap-2">
          <span className="truncate">{today}</span>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/about"
              className="hover:text-neutral-300 transition-colors"
            >
              About
            </Link>
          </div>
        </div>
      </div>

      {/* Main white masthead with logo only (tagline is already in the logo) */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-center sm:justify-between">
          <Link href="/" className="inline-block">
            <Image
              src="/assets/logo.png"
              alt="National News Broadcast"
              width={280}
              height={90}
              className="h-12 sm:h-16 w-auto object-contain"
              priority
            />
          </Link>
        </div>
      </div>

      {/* Category navigation bar */}
      <nav
        aria-label="Primary categories"
        className="bg-white border-t border-neutral-200 border-b-[3px] border-b-[#C40000]"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 overflow-x-auto no-scrollbar">
          <ul className="flex items-center gap-0.5 sm:gap-2 whitespace-nowrap text-xs sm:text-sm font-bold uppercase tracking-wide">
            <li>
              <Link
                href="/"
                className={`inline-block px-2.5 sm:px-3 py-2.5 sm:py-3 border-b-2 transition-colors ${
                  !activeSlug
                    ? "text-[#C40000] border-[#C40000]"
                    : "text-neutral-900 border-transparent hover:text-[#C40000]"
                }`}
              >
                Home
              </Link>
            </li>
            {allCategories.map((cat) => {
              const active = activeSlug === cat.slug;
              return (
                <li key={cat.id}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className={`inline-block px-2.5 sm:px-3 py-2.5 sm:py-3 border-b-2 transition-colors ${
                      active
                        ? "text-[#0047AB] border-[#0047AB]"
                        : "text-neutral-900 border-transparent hover:text-[#0047AB]"
                    }`}
                  >
                    {cat.name}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/about"
                className={`inline-block px-2.5 sm:px-3 py-2.5 sm:py-3 border-b-2 transition-colors ${
                  activeSlug === "__about__"
                    ? "text-[#C40000] border-[#C40000]"
                    : "text-neutral-900 border-transparent hover:text-[#C40000]"
                }`}
              >
                About
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
