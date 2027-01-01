import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/public/SiteHeader";
import { SiteFooter } from "@/components/public/SiteFooter";

export const metadata: Metadata = {
  title: "Corrections Policy | National News Broadcast",
  description:
    "How National News Broadcast handles factual errors and updates.",
};

export const instant = false;

export default function CorrectionsPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <SiteHeader activeSlug="__corrections__" />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        <div className="flex items-center gap-3 border-b-2 border-[#C40000] pb-3">
          <span className="w-2.5 h-7 bg-[#C40000] inline-block" />
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-neutral-950">
            Corrections Policy
          </h1>
        </div>

        <div className="space-y-5 text-neutral-800 leading-relaxed text-sm sm:text-base">
          <p>
            <strong>National News Broadcast</strong>, published by{" "}
            <strong>[PUBLISHER]</strong>, aims to ensure that published reports
            are accurate and up to date.
          </p>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950">
              1. Reporting an Error
            </h2>
            <p>
              If you spot a factual error in any published article, please send
              the article headline, URL, and details of the issue to{" "}
              <a
                href="mailto:[EMAIL]"
                className="text-[#0047AB] hover:underline"
              >
                [EMAIL]
              </a>{" "}
              or write to [ADDRESS].
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950">
              2. How Corrections Are Applied
            </h2>
            <p>
              Authorized editors review reported issues promptly. When a
              correction is verified, the article is updated directly through
              the editorial admin panel (or unpublished if it requires further
              verification). Changes take effect on the live site immediately.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950">
              3. Publisher Details
            </h2>
            <p>
              Publisher: <strong>[PUBLISHER]</strong>
              <br />
              Email:{" "}
              <a
                href="mailto:[EMAIL]"
                className="text-[#0047AB] hover:underline"
              >
                [EMAIL]
              </a>
              <br />
              Address: [ADDRESS]
              <br />
              More info:{" "}
              <Link href="/contact" className="text-[#0047AB] hover:underline">
                Contact page
              </Link>
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
