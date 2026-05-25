"use client";

import { useState } from "react";
import { getAdminSignedFileUrl } from "@/lib/supabase/adminAuth";

type AdminPrivateFileActionProps = {
  bucket: string;
  path: string | null;
  label: string;
};

export function AdminPrivateFileAction({
  bucket,
  path,
  label,
}: AdminPrivateFileActionProps) {
  const [status, setStatus] = useState("");
  const [isOpening, setIsOpening] = useState(false);

  async function handleOpenFile() {
    if (!path) {
      return;
    }

    setIsOpening(true);
    setStatus("");

    try {
      const signedUrl = await getAdminSignedFileUrl(bucket, path);
      window.open(signedUrl, "_blank", "noopener,noreferrer");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not open file.");
    } finally {
      setIsOpening(false);
    }
  }

  if (!path) {
    return <span className="text-[#DCDCDC]">Not provided</span>;
  }

  return (
    <div className="grid gap-2">
      <span className="break-all text-[#DCDCDC]">{path}</span>
      <button
        type="button"
        onClick={handleOpenFile}
        disabled={isOpening}
        className="w-fit rounded-full border border-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#00D4FF] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isOpening ? "Opening..." : label}
      </button>
      {status ? <span className="text-xs text-[#FFC857]">{status}</span> : null}
    </div>
  );
}
