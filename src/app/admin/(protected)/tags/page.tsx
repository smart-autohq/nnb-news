import { asc } from "drizzle-orm";
import { db } from "@/db";
import { tags } from "@/db/schema";
import { requireAdmin } from "@/lib/auth-guards";
import {
  createTagAction,
  deleteTagAction,
  renameTagAction,
} from "@/lib/admin-actions";

export const instant = false;

export default async function AdminTagsPage() {
  await requireAdmin();

  const rows = await db.select().from(tags).orderBy(asc(tags.name));

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Tags</h1>
        <p className="text-sm text-neutral-600">
          Admin only. Create and manage tags for articles.
        </p>
      </div>

      <form
        action={createTagAction}
        className="flex flex-col sm:flex-row gap-3 p-4 bg-white border border-neutral-200 rounded-md"
      >
        <input
          name="name"
          required
          placeholder="New tag name (e.g. Abuja, Budget 2026)"
          className="flex-1 px-3.5 py-2 text-neutral-900 bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-[#0047AB] hover:bg-[#003580] text-white text-sm font-semibold cursor-pointer"
        >
          Add Tag
        </button>
      </form>

      <div className="bg-white border border-neutral-200 rounded-md divide-y divide-neutral-200">
        {rows.length === 0 ? (
          <div className="p-8 text-center text-sm text-neutral-500">
            No tags yet. Add your first tag above.
          </div>
        ) : (
          rows.map((tag) => (
            <div
              key={tag.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <form
                action={renameTagAction.bind(null, tag.id)}
                className="flex-1 flex items-center gap-2"
              >
                <input
                  name="name"
                  defaultValue={tag.name}
                  required
                  className="flex-1 px-3 py-1.5 text-sm text-neutral-900 bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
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
                  #{tag.slug}
                </span>
                <form action={deleteTagAction.bind(null, tag.id)}>
                  <button
                    type="submit"
                    className="px-3 py-1.5 text-xs font-semibold rounded border border-red-300 text-[#C40000] hover:bg-red-50 cursor-pointer"
                  >
                    Remove
                  </button>
                </form>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
