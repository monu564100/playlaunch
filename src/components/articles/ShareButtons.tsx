"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

export function ShareButtons({
  url,
  title,
}: {
  url: string;
  title: string;
}) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B6577]">
        <Share2 className="h-3.5 w-3.5" />
        <span>Share:</span>
      </span>
      <a
        href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-xl border border-[#E6EAF2] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#25D366] hover:bg-[#ECFDF5]"
      >
        WhatsApp
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-xl border border-[#E6EAF2] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#1D56E0]"
      >
        LinkedIn
      </a>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-xl border border-[#E6EAF2] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#1D56E0]"
      >
        X / Twitter
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6EAF2] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1220] transition-colors hover:border-[#1D56E0]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#00754B]" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-[#5B6577]" />
            <span>Copy link</span>
          </>
        )}
      </button>
    </div>
  );
}
