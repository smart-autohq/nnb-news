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
            Published by [PUBLISHER].
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="text-white font-bold uppercase tracking-wider text-xs">
            Information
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
            <li>
              <Link
                href="/contact"
                className="hover:text-white transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="text-white font-bold uppercase tracking-wider text-xs">
            Policies
          </h3>
          <ul className="space-y-1.5">
            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms-of-use"
                className="hover:text-white transition-colors"
              >
                Terms of Use
              </Link>
            </li>
            <li>
              <Link
                href="/corrections-policy"
                className="hover:text-white transition-colors"
              >
                Corrections Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-xs text-neutral-500 flex flex-wrap items-center justify-between gap-2">
          <span>&copy; 2026 [PUBLISHER]. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
