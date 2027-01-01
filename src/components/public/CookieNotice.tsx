"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "nnb_essential_cookies_ack";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) {
        setVisible(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  function dismiss() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-sm z-50 bg-neutral-950 text-white border border-neutral-800 rounded-lg shadow-lg p-4 text-xs leading-relaxed"
    >
      <p className="text-neutral-200">
        This site uses only essential cookies for admin sign-in and security.
        Read our{" "}
        <Link
          href="/privacy-policy"
          className="underline text-blue-300 hover:text-blue-200"
        >
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={dismiss}
          className="px-3 py-1 rounded bg-[#C40000] hover:bg-[#a00000] text-white font-semibold cursor-pointer"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
