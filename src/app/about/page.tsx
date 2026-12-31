import type { Metadata } from "next";
import { SiteHeader } from "@/components/public/SiteHeader";
import { SiteFooter } from "@/components/public/SiteFooter";

export const metadata: Metadata = {
  title: "About | National News Broadcast",
  description:
    "About National News Broadcast — Nigeria's Most Credible News Platform.",
};

export const instant = false;

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <SiteHeader activeSlug="__about__" />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        <div className="flex items-center gap-3 border-b-2 border-[#C40000] pb-3">
          <span className="w-2.5 h-7 bg-[#C40000] inline-block" />
          <h1 className="text-3xl font-extrabold uppercase tracking-tight text-neutral-950">
            About Us
          </h1>
        </div>

        <div className="space-y-4 text-neutral-800 leading-relaxed text-base sm:text-lg">
          <p>
            <strong>National News Broadcast</strong> is an independent digital
            news and communications platform delivering timely, verified updates
            on politics, governance, economy, infrastructure, and official press
            releases across Nigeria.
          </p>
          <p>
            Our editorial team is committed to clear, factual reporting that
            keeps citizens informed about public activities, policy initiatives,
            and community developments.
          </p>
          <p className="font-semibold text-[#0047AB]">
            Credibility. Accuracy. Public Service.
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
