import type { Metadata } from "next";
import { SiteHeader } from "@/components/public/SiteHeader";
import { SiteFooter } from "@/components/public/SiteFooter";

export const metadata: Metadata = {
  title: "About | National News Broadcast",
  description:
    "About National News Broadcast, published by [PUBLISHER].",
};

export const instant = false;

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <SiteHeader activeSlug="__about__" />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        <div className="flex items-center gap-3 border-b-2 border-[#C40000] pb-3">
          <span className="w-2.5 h-7 bg-[#C40000] inline-block" />
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-neutral-950">
            About Us
          </h1>
        </div>

        <div className="space-y-4 text-neutral-800 leading-relaxed text-base sm:text-lg">
          <p>
            <strong>National News Broadcast</strong> is a digital news and
            communications platform published by <strong>[PUBLISHER]</strong>.
          </p>
          <p>
            The platform publishes news articles, updates, and public statements
            organized by category. Content is managed and published by
            authorized editors and administrators through a private editorial
            admin panel.
          </p>
          <p>
            National News Broadcast does not offer public user accounts,
            comments, newsletters, or video hosting in this version.
          </p>
          <p className="text-sm text-neutral-600 pt-2 border-t border-neutral-200">
            Publisher: <strong>[PUBLISHER]</strong>
            <br />
            Address: [ADDRESS]
            <br />
            Email:{" "}
            <a
              href="mailto:[EMAIL]"
              className="text-[#0047AB] hover:underline"
            >
              [EMAIL]
            </a>
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
