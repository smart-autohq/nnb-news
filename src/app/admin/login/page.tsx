import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/admin/LoginForm";

export default function AdminLoginPage() {
  return (
    <div className="relative min-h-screen bg-neutral-50 flex flex-col items-center justify-center px-4 py-12 overflow-hidden">
      {/* Subtle animated brand accent orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#C40000]/10 blur-3xl animate-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#0047AB]/10 blur-3xl animate-pulse"
      />

      <div className="relative w-full max-w-md animate-fade-up">
        <div className="bg-white border border-neutral-200 rounded-xl shadow-lg overflow-hidden">
          {/* Bold brand gradient top bar */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#C40000] via-black to-[#0047AB]" />

          <div className="p-8 space-y-6">
            <div className="flex flex-col items-center text-center space-y-3">
              <Image
                src="/assets/logo.png"
                alt="National News Broadcast"
                width={230}
                height={74}
                className="h-14 w-auto object-contain transition-transform duration-300 hover:scale-[1.03]"
                priority
              />

              <div className="space-y-1">
                <h1 className="text-xl font-extrabold text-neutral-950 tracking-tight">
                  Editorial Admin Sign In
                </h1>
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0047AB]" />
                  Authorized editors and administrators only
                </p>
              </div>
            </div>

            <LoginForm />

            <div className="pt-2 border-t border-neutral-100 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-[#C40000] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to homepage
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
