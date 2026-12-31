"use client";

import { useState } from "react";
import { upload } from "@vercel/blob/client";
import { ImagePlus, Loader2, X } from "lucide-react";

type Props = {
  initialUrl?: string | null;
  name?: string;
};

export function CoverImageUpload({
  initialUrl = "",
  name = "coverImageUrl",
}: Props) {
  const [url, setUrl] = useState(initialUrl || "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploading(true);

    try {
      const blob = await upload(`covers/${Date.now()}-${file.name}`, file, {
        access: "public",
        handleUploadUrl: "/api/upload",
      });
      setUrl(blob.url);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Upload failed. Check BLOB_READ_WRITE_TOKEN in .env.local."
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="space-y-3">
      <input type="hidden" name={name} value={url} />

      {url ? (
        <div className="relative rounded-md overflow-hidden border border-neutral-200 bg-neutral-50">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={url}
            alt="Cover preview"
            className="w-full max-h-64 object-cover"
          />
          <button
            type="button"
            onClick={() => setUrl("")}
            className="absolute top-2 right-2 p-1.5 rounded-full bg-black/75 text-white hover:bg-black"
            title="Remove cover image"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed border-neutral-300 rounded-md bg-neutral-50 hover:bg-neutral-100 cursor-pointer transition-colors">
          {uploading ? (
            <>
              <Loader2 className="w-6 h-6 animate-spin text-[#0047AB]" />
              <span className="text-sm text-neutral-600">Uploading image...</span>
            </>
          ) : (
            <>
              <ImagePlus className="w-6 h-6 text-neutral-500" />
              <span className="text-sm font-medium text-neutral-700">
                Click to upload cover photo
              </span>
              <span className="text-xs text-neutral-500">
                JPG, PNG, WebP, or GIF (max 10MB)
              </span>
            </>
          )}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={handleFileChange}
            disabled={uploading}
          />
        </label>
      )}

      {error && <p className="text-sm text-[#C40000]">{error}</p>}
    </div>
  );
}
