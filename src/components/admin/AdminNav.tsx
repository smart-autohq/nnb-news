import Link from "next/link";
import Image from "next/image";
import { logoutAction } from "@/lib/admin-actions";
import type { LiveSessionUser } from "@/lib/auth-guards";

export function AdminNav({ user }: { user: LiveSessionUser }) {
  return (
    <header className="bg-white border-b-2 border-[#C40000] sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top row: Logo + User / Sign out */}
        <div className="py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-6 min-w-0">
            <Link href="/admin" className="shrink-0">
              <Image
                src="/assets/logo.png"
                alt="National News Broadcast"
                width={150}
                height={48}
                className="h-9 sm:h-10 w-auto object-contain"
                priority
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-5 text-sm font-semibold">
              <Link
                href="/admin"
                className="text-neutral-800 hover:text-[#C40000] transition-colors"
              >
                Posts
              </Link>
              <Link
                href="/admin/posts/new"
                className="text-neutral-800 hover:text-[#C40000] transition-colors"
              >
                New Post
              </Link>
              {user.role === "admin" && (
                <>
                  <Link
                    href="/admin/categories"
                    className="text-neutral-800 hover:text-[#0047AB] transition-colors"
                  >
                    Categories
                  </Link>
                  <Link
                    href="/admin/tags"
                    className="text-neutral-800 hover:text-[#0047AB] transition-colors"
                  >
                    Tags
                  </Link>
                  <Link
                    href="/admin/users"
                    className="text-neutral-800 hover:text-[#0047AB] transition-colors"
                  >
                    Users
                  </Link>
                </>
              )}
              <Link
                href="/"
                target="_blank"
                className="text-neutral-500 hover:text-black transition-colors"
              >
                View Site
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 text-sm shrink-0">
            <div className="text-right hidden sm:block">
              <p className="font-semibold text-neutral-900 leading-tight">
                {user.name}
              </p>
              <p className="text-[11px] uppercase tracking-wide text-[#0047AB] font-bold">
                {user.role}
              </p>
            </div>
            <form action={logoutAction}>
              <button
                type="submit"
                className="px-3 py-1.5 rounded-md border border-neutral-300 text-xs sm:text-sm text-neutral-700 hover:bg-neutral-100 font-medium cursor-pointer"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>

        {/* Mobile nav: clean single-line scrollable strip */}
        <nav
          aria-label="Admin navigation"
          className="md:hidden border-t border-neutral-100 -mx-4 px-4 overflow-x-auto no-scrollbar"
        >
          <div className="flex items-center gap-4 py-2.5 whitespace-nowrap text-xs font-semibold">
            <Link
              href="/admin"
              className="text-neutral-800 hover:text-[#C40000] transition-colors"
            >
              Posts
            </Link>
            <Link
              href="/admin/posts/new"
              className="text-neutral-800 hover:text-[#C40000] transition-colors"
            >
              New Post
            </Link>
            {user.role === "admin" && (
              <>
                <Link
                  href="/admin/categories"
                  className="text-neutral-800 hover:text-[#0047AB] transition-colors"
                >
                  Categories
                </Link>
                <Link
                  href="/admin/tags"
                  className="text-neutral-800 hover:text-[#0047AB] transition-colors"
                >
                  Tags
                </Link>
                <Link
                  href="/admin/users"
                  className="text-neutral-800 hover:text-[#0047AB] transition-colors"
                >
                  Users
                </Link>
              </>
            )}
            <Link
              href="/"
              target="_blank"
              className="text-neutral-500 hover:text-black transition-colors"
            >
              View Site
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
