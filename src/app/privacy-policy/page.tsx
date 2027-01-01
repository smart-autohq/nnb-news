import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/public/SiteHeader";
import { SiteFooter } from "@/components/public/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy Policy | National News Broadcast",
  description:
    "Privacy Policy for National News Broadcast in line with the Nigeria Data Protection Act 2023.",
};

export const instant = false;

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <SiteHeader activeSlug="__privacy__" />

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
        <div className="flex items-center gap-3 border-b-2 border-[#0047AB] pb-3">
          <span className="w-2.5 h-7 bg-[#0047AB] inline-block" />
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-neutral-950">
            Privacy Policy
          </h1>
        </div>

        <div className="space-y-5 text-neutral-800 leading-relaxed text-sm sm:text-base">
          <p>
            <strong>National News Broadcast</strong> is published by{" "}
            <strong>[PUBLISHER]</strong>, which acts as the data controller for
            this website under the{" "}
            <strong>Nigeria Data Protection Act 2023 (NDPA 2023)</strong>.
          </p>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950">
              1. Information for Public Readers
            </h2>
            <p>
              Public visitors can read articles without creating an account.
              This website does not include public sign-up, comments, contact
              forms, newsletters, or built-in analytics tracking.
            </p>
            <p>
              When you open a share button (WhatsApp, Facebook, or X), you are
              taken to that external platform, which is governed by its own
              privacy policy.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950">
              2. Data Stored for Authorized Staff &amp; Security
            </h2>
            <p>
              For authorized editors and administrators who sign in to the admin
              panel, the database stores:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Staff accounts:</strong> full name, email address,
                bcrypt-hashed password, role (admin or editor), and account
                creation timestamp.
              </li>
              <li>
                <strong>Login security logs:</strong> for failed sign-in
                attempts, a temporary key combining the email address and IP
                address, attempt count, and expiry timestamp (used solely to
                limit repeated failed login attempts for 15 minutes).
              </li>
              <li>
                <strong>Editorial content:</strong> article title, slug,
                summary, sanitized HTML body, cover image URL, category, tags,
                author reference, status, featured flag, and timestamps.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950">
              3. Cookies &amp; Local Storage
            </h2>
            <p>
              This website uses only essential cookies required for
              authentication and security of the editorial admin panel (managed
              by Auth.js). It does not use advertising or third-party tracking
              cookies. Your browser stores a small preference flag in local
              storage if you dismiss the essential-cookies notice.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950">
              4. Cover Image Uploads
            </h2>
            <p>
              Only signed-in staff can upload cover images. Before upload, the
              browser re-encodes JPG, PNG, and WebP images to remove embedded
              EXIF metadata. Uploaded files are stored publicly in Vercel Blob
              and their URL is saved in the database.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-neutral-950">
              5. Your Rights Under the NDPA 2023
            </h2>
            <p>
              Under the Nigeria Data Protection Act 2023, you may request access
              to, correction of, or deletion of personal data held about you, or
              raise a concern regarding how your data is handled.
            </p>
            <p>
              To exercise your rights, contact <strong>[PUBLISHER]</strong> at{" "}
              <a
                href="mailto:[EMAIL]"
                className="text-[#0047AB] hover:underline"
              >
                [EMAIL]
              </a>{" "}
              or at [ADDRESS]. See also our{" "}
              <Link
                href="/contact"
                className="text-[#0047AB] hover:underline"
              >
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
