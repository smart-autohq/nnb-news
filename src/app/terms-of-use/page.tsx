import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/public/SiteHeader";
import { SiteFooter } from "@/components/public/SiteFooter";

export const metadata: Metadata = {
  title: "Terms of Use | National News Broadcast",
  description: "Terms of Use for National News Broadcast.",
};

export const instant = false;

export default function TermsOfUsePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <SiteHeader activeSlug="__terms__" />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        <div className="flex items-center gap-3 border-b-2 border-[#C40000] pb-3">
          <span className="w-2.5 h-7 bg-[#C40000] inline-block" />
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-neutral-950">
            Terms of Use
          </h1>
        </div>

        <div className="space-y-5 text-neutral-800 leading-relaxed text-sm sm:text-base">
          <p>
            By accessing <strong>National News Broadcast</strong>, published by{" "}
            <strong>[PUBLISHER]</strong>, you agree to these Terms of Use.
          </p>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950">
              1. Content &amp; Attribution
            </h2>
            <p>
              Articles, headlines, and media published on this site are provided
              for general informational purposes. You may share links to
              published articles using the provided share buttons or URL.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950">
              2. Acceptable Use
            </h2>
            <p>
              You agree not to attempt unauthorized access to the editorial
              admin panel, disrupt the website, or misuse the site&apos;s
              content or infrastructure.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950">
              3. External Links
            </h2>
            <p>
              Published articles and share buttons may link to external websites
              (such as WhatsApp, Facebook, or X). <strong>[PUBLISHER]</strong>{" "}
              is not responsible for the content or practices of external sites.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950">
              4. Contact &amp; Updates
            </h2>
            <p>
              These terms may be updated as the platform evolves. For questions,
              email{" "}
              <a
                href="mailto:[EMAIL]"
                className="text-[#0047AB] hover:underline"
              >
                [EMAIL]
              </a>{" "}
              or visit our{" "}
              <Link href="/contact" className="text-[#0047AB] hover:underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
