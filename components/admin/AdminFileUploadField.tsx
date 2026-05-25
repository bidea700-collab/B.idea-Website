"use client";

import { ChangeEvent, useState } from "react";
import { uploadAdminFile } from "@/lib/supabase/adminAuth";

type AdminFileUploadFieldProps = {
  bucket: string;
  folder: string;
  label: string;
  accept?: string;
  onUploaded: (path: string) => void;
};

export function AdminFileUploadField({
  bucket,
  folder,
  label,
  accept = "image/*",
  onUploaded,
}: AdminFileUploadFieldProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setIsUploading(true);
    setMessage("");

    try {
      const path = await uploadAdminFile(bucket, file, folder);
      onUploaded(path);
      setMessage("Uploaded and path applied.");
      event.target.value = "";
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not upload file.");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <label className="block text-sm font-medium text-[#DCDCDC]">
      {label}
      <input
        type="file"
        accept={accept}
        disabled={isUploading}
        onChange={handleFileChange}
        className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-[#A7A7A7] file:mr-4 file:rounded-full file:border-0 file:bg-[#00D4FF] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#050505] disabled:cursor-not-allowed disabled:opacity-60"
      />
      {message ? <span className="mt-2 block text-xs text-[#A7A7A7]">{message}</span> : null}
    </label>
  );
}
