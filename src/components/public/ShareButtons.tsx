"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";

type Props = {
  title: string;
  url: string;
};

export function ShareButtons({ title, url }: Props) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const whatsappUrl = `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  const xUrl = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-600 mr-1">
        <Share2 className="w-3.5 h-3.5" /> Share:
      </span>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 rounded text-xs font-semibold bg-[#25D366] text-white hover:opacity-90 transition-opacity"
      >
        WhatsApp
      </a>

      <a
        href={facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 rounded text-xs font-semibold bg-[#1877F2] text-white hover:opacity-90 transition-opacity"
      >
        Facebook
      </a>

      <a
        href={xUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 rounded text-xs font-semibold bg-black text-white hover:bg-neutral-800 transition-colors"
      >
        X
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1 px-3 py-1.5 rounded text-xs font-semibold border border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-100 cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-green-600" /> Copied
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5" /> Copy Link
          </>
        )}
      </button>
    </div>
  );
}
