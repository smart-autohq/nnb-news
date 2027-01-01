import type { Metadata } from "next";
import { SiteHeader } from "@/components/public/SiteHeader";
import { SiteFooter } from "@/components/public/SiteFooter";

export const metadata: Metadata = {
  title: "Contact | National News Broadcast",
  description: "Contact the editorial team at National News Broadcast.",
};

export const instant = false;

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <SiteHeader activeSlug="__contact__" />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        <div className="flex items-center gap-3 border-b-2 border-[#0047AB] pb-3">
          <span className="w-2.5 h-7 bg-[#0047AB] inline-block" />
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-neutral-950">
            Contact Us
          </h1>
        </div>

        <div className="space-y-4 text-neutral-800 leading-relaxed text-base">
          <p>
            National News Broadcast is published by{" "}
            <strong>[PUBLISHER]</strong>. For editorial inquiries, press
            correspondence, corrections, or data protection requests, please
            contact us using the details below.
          </p>

          <div className="p-5 rounded-md border border-neutral-200 bg-neutral-50 space-y-2 text-sm sm:text-base">
            <p>
              <strong>Publisher:</strong> [PUBLISHER]
            </p>
            <p>
              <strong>Email:</strong>{" "}
              <a
                href="mailto:[EMAIL]"
                className="text-[#0047AB] hover:underline"
              >
                [EMAIL]
              </a>
            </p>
            <p>
              <strong>Address:</strong> [ADDRESS]
            </p>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
