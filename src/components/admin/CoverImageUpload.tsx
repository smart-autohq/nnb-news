"use client";

import { useState } from "react";
import { upload } from "@vercel/blob/client";
import { ImagePlus, Loader2, X } from "lucide-react";

type Props = {
  initialUrl?: string | null;
  name?: string;
};

const UPLOAD_TIMEOUT_MS = 30_000;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

async function stripExifByReencoding(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Could not process image in browser.");
  }

  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();

  const outputType = file.type === "image/png" ? "image/png" : file.type === "image/webp" ? "image/webp" : "image/jpeg";
  const quality = outputType === "image/png" ? undefined : 0.9;

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, outputType, quality)
  );

  if (!blob) {
    throw new Error("Failed to re-encode image.");
  }

  return new File([blob], file.name, { type: outputType });
}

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

    if (!ALLOWED_TYPES.has(file.type)) {
      setError("Only JPG, PNG, and WebP images are allowed.");
      e.target.value = "";
      return;
    }

    setError(null);
    setUploading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      controller.abort();
    }, UPLOAD_TIMEOUT_MS);

    try {
      const cleanFile = await stripExifByReencoding(file);
      const blob = await upload(`covers/${cleanFile.name}`, cleanFile, {
        access: "public",
        handleUploadUrl: "/api/upload",
        abortSignal: controller.signal,
      });
      setUrl(blob.url);
    } catch (err) {
      console.error("Cover image upload failed:", err);

      if (controller.signal.aborted) {
        setError(
          "Upload timed out after 30 seconds. Check your internet connection or Vercel Blob store configuration."
        );
      } else if (err instanceof Error) {
        const msg = err.message || "";
        if (
          msg.toLowerCase().includes("cors") ||
          msg.toLowerCase().includes("failed to fetch")
        ) {
          setError(
            "Upload blocked by network/CORS error. Confirm your Vercel Blob store is set to Public (matching access: 'public') and BLOB_READ_WRITE_TOKEN is set in Vercel."
          );
        } else {
          setError(msg);
        }
      } else {
        setError(
          "Upload failed. Check BLOB_READ_WRITE_TOKEN and ensure your Vercel Blob store is Public."
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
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
                JPG, PNG, or WebP only (max 10MB, EXIF stripped)
              </span>
            </>
          )}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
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
