import { asc } from "drizzle-orm";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { requireAdmin } from "@/lib/auth-guards";
import {
  createCategoryAction,
  deleteCategoryAction,
  renameCategoryAction,
} from "@/lib/admin-actions";

export const instant = false;

export default async function AdminCategoriesPage() {
  await requireAdmin();

  const rows = await db
    .select()
    .from(categories)
    .orderBy(asc(categories.name));

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Categories</h1>
        <p className="text-sm text-neutral-600">
          Admin only. Organize news stories into sections.
        </p>
      </div>

      <form
        action={createCategoryAction}
        className="flex flex-col sm:flex-row gap-3 p-4 bg-white border border-neutral-200 rounded-md"
      >
        <input
          name="name"
          required
          placeholder="New category name (e.g. Health)"
          className="flex-1 px-3.5 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-[#0047AB] hover:bg-[#003580] text-white text-sm font-semibold cursor-pointer"
        >
          Add Category
        </button>
      </form>

      <div className="bg-white border border-neutral-200 rounded-md divide-y divide-neutral-200">
        {rows.map((cat) => (
          <div
            key={cat.id}
            className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <form
              action={renameCategoryAction.bind(null, cat.id)}
              className="flex-1 flex items-center gap-2"
            >
              <input
                name="name"
                defaultValue={cat.name}
                required
                className="flex-1 px-3 py-1.5 text-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
              />
              <button
                type="submit"
                className="px-3 py-1.5 text-xs font-semibold rounded border border-neutral-300 text-neutral-800 hover:bg-neutral-100 cursor-pointer"
              >
                Rename
              </button>
            </form>

            <div className="flex items-center gap-3">
              <span className="text-xs text-neutral-500 font-mono">
                /{cat.slug}
              </span>
              <form action={deleteCategoryAction.bind(null, cat.id)}>
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs font-semibold rounded border border-red-300 text-[#C40000] hover:bg-red-50 cursor-pointer"
                >
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
