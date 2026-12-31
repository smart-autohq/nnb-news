import { requireSession } from "@/lib/auth-guards";
import { AdminNav } from "@/components/admin/AdminNav";

export const instant = false;

export default async function AdminProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = await requireSession();

  return (
    <div className="min-h-screen bg-neutral-50">
      <AdminNav user={user} />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>
    </div>
  );
}
