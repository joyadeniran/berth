"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { sendGAEvent } from "@next/third-parties/google";
import { origin } from "@/lib/studio";

export function Share({ slug, title }: { slug: string; title: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const url = origin + "/work/" + slug;
  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        sendGAEvent("event", "share", {
          content_type: "campaign",
          item_id: slug,
          method: "native",
        });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 3000);
      sendGAEvent("event", "share", {
        content_type: "campaign",
        item_id: slug,
        method: "clipboard",
      });
    } catch {
      setStatus("manual");
    }
  }
  return (
    <div className="share">
      <button className="back" onClick={share} aria-live="polite">
        {status === "copied" ? (
          <>
            <Check size={18} /> Link copied
          </>
        ) : (
          <>
            <Share2 size={17} /> Share project
          </>
        )}
      </button>
      {status === "manual" && (
        <input
          aria-label="Project link"
          value={url}
          readOnly
          onFocus={(e) => e.target.select()}
          onClick={(e) => e.currentTarget.select()}
        />
      )}
    </div>
  );
}
