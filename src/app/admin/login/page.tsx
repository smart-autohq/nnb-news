import Image from "next/image";
import { LoginForm } from "@/components/admin/LoginForm";

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-neutral-200 rounded-lg shadow-sm p-8 space-y-6">
        <div className="flex flex-col items-center text-center space-y-3">
          <Image
            src="/assets/logo.png"
            alt="National News Broadcast"
            width={220}
            height={70}
            className="h-14 w-auto object-contain"
            priority
          />
          <h1 className="text-xl font-bold text-neutral-900">
            Editorial Admin Sign In
          </h1>
          <p className="text-sm text-neutral-600">
            Authorized editors and administrators only.
          </p>
        </div>

        <LoginForm />
      </div>
    </div>
  );
}
