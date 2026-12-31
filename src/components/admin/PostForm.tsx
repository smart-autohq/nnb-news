"use client";

import Link from "next/link";
import { RichTextEditor } from "./RichTextEditor";
import { CoverImageUpload } from "./CoverImageUpload";

type CategoryOption = {
  id: string;
  name: string;
};

type TagOption = {
  id: string;
  name: string;
};

type PostValues = {
  title?: string;
  slug?: string;
  summary?: string;
  body?: string;
  coverImageUrl?: string | null;
  categoryId?: string | null;
  tagIds?: string[];
  status?: "draft" | "published";
  featured?: boolean;
};

type Props = {
  categories: CategoryOption[];
  tags?: TagOption[];
  initialValues?: PostValues;
  action: (formData: FormData) => Promise<void>;
  submitLabel: string;
};

export function PostForm({
  categories,
  tags = [],
  initialValues,
  action,
  submitLabel,
}: Props) {
  const selectedTagIds = new Set(initialValues?.tagIds ?? []);
  return (
    <form action={action} className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-semibold text-neutral-900 mb-1.5"
            >
              Headline *
            </label>
            <input
              id="title"
              name="title"
              required
              defaultValue={initialValues?.title ?? ""}
              placeholder="Enter article headline"
              className="w-full px-3.5 py-2.5 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
            />
          </div>

          <div>
            <label
              htmlFor="summary"
              className="block text-sm font-semibold text-neutral-900 mb-1.5"
            >
              Summary
            </label>
            <textarea
              id="summary"
              name="summary"
              rows={3}
              defaultValue={initialValues?.summary ?? ""}
              placeholder="Short 1–2 sentence summary shown on cards and the homepage"
              className="w-full px-3.5 py-2.5 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-neutral-900 mb-1.5">
              Article Body
            </label>
            <RichTextEditor initialValue={initialValues?.body ?? ""} />
          </div>
        </div>

        <div className="space-y-5">
          <div className="p-4 border border-neutral-200 rounded-md bg-white space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 border-b border-neutral-100 pb-2">
              Publishing
            </h3>

            <div>
              <label
                htmlFor="status"
                className="block text-sm font-medium text-neutral-800 mb-1"
              >
                Status
              </label>
              <select
                id="status"
                name="status"
                defaultValue={initialValues?.status ?? "draft"}
                className="w-full px-3 py-2 border border-neutral-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
              >
                <option value="draft">Draft (hidden)</option>
                <option value="published">Published (live)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="categoryId"
                className="block text-sm font-medium text-neutral-800 mb-1"
              >
                Category
              </label>
              <select
                id="categoryId"
                name="categoryId"
                defaultValue={initialValues?.categoryId ?? ""}
                className="w-full px-3 py-2 text-neutral-900 border border-neutral-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
              >
                <option value="">Uncategorized</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <input
                name="newCategoryName"
                placeholder="Or type a new category (admin)"
                className="mt-2 w-full px-3 py-1.5 text-xs text-neutral-900 bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-neutral-800 cursor-pointer">
              <input
                type="checkbox"
                name="featured"
                defaultChecked={initialValues?.featured ?? false}
                className="w-4 h-4 accent-[#C40000]"
              />
              Feature this story on the homepage
            </label>

            <div>
              <label
                htmlFor="slug"
                className="block text-xs font-medium text-neutral-600 mb-1"
              >
                Custom URL Slug (optional)
              </label>
              <input
                id="slug"
                name="slug"
                defaultValue={initialValues?.slug ?? ""}
                placeholder="auto-generated-from-title"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
              />
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-md bg-[#C40000] hover:bg-[#a00000] text-white font-semibold transition-colors cursor-pointer"
              >
                {submitLabel}
              </button>
              <Link
                href="/admin"
                className="w-full py-2 px-4 rounded-md border border-neutral-300 text-center text-sm font-medium text-neutral-700 hover:bg-neutral-50"
              >
                Cancel
              </Link>
            </div>
          </div>

          <div className="p-4 border border-neutral-200 rounded-md bg-white space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 border-b border-neutral-100 pb-2">
              Cover Image
            </h3>
            <CoverImageUpload initialUrl={initialValues?.coverImageUrl} />
          </div>

          <div className="p-4 border border-neutral-200 rounded-md bg-white space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 border-b border-neutral-100 pb-2">
              Tags
            </h3>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <label
                    key={tag.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-neutral-300 text-xs font-medium text-neutral-800 hover:bg-neutral-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name="tagIds"
                      value={tag.id}
                      defaultChecked={selectedTagIds.has(tag.id)}
                      className="accent-[#0047AB]"
                    />
                    {tag.name}
                  </label>
                ))}
              </div>
            )}
            <input
              name="newTags"
              placeholder="Add new tags (comma-separated, e.g. Abuja, Youth)"
              className="w-full px-3 py-1.5 text-xs text-neutral-900 bg-white border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#0047AB]"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
