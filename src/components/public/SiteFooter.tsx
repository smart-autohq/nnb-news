import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-neutral-950 text-neutral-300 border-t-4 border-[#C40000] mt-12 sm:mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-sm">
        <div className="space-y-2">
          <h2 className="text-white font-bold text-base">
            National News Broadcast
          </h2>
          <p className="text-neutral-400 leading-relaxed">
            Delivering verified news, public statements, and national updates
            across Nigeria.
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-white font-bold uppercase tracking-wider text-xs">
            Navigation
          </h3>
          <ul className="space-y-1.5">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About Us
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="text-white font-bold uppercase tracking-wider text-xs">
            Editorial
          </h3>
          <p className="text-neutral-400">
            Official updates and press communications published by the editorial
            team.
          </p>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-xs text-neutral-500 flex flex-wrap items-center justify-between gap-2">
          <span>&copy; 2026 National News Broadcast. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
