"use client";

import { ChangeEvent, FormEvent, useCallback, useEffect, useState } from "react";
import {
  fetchAdminRows,
  insertAdminRow,
  updateAdminRow,
  uploadAdminFile,
} from "@/lib/supabase/adminAuth";
import type { PortfolioMediaRecord, PortfolioProjectRecord } from "@/types/admin";
import { AdminEmptyState } from "./AdminEmptyState";
import { StatusBadge } from "./StatusBadge";

type PortfolioMediaManagerProps = {
  project: PortfolioProjectRecord | null;
};

type MediaFormState = {
  id?: string;
  media_type: "image" | "video";
  media_url: string;
  alt_text: string;
  sort_order: string;
};

const emptyMediaForm: MediaFormState = {
  media_type: "image",
  media_url: "",
  alt_text: "",
  sort_order: "0",
};

const mediaSelect = [
  "id",
  "project_id",
  "media_type",
  "media_url",
  "alt_text",
  "sort_order",
  "created_at",
].join(",");

export function PortfolioMediaManager({ project }: PortfolioMediaManagerProps) {
  const [mediaItems, setMediaItems] = useState<PortfolioMediaRecord[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<PortfolioMediaRecord | null>(
    null,
  );
  const [formState, setFormState] = useState<MediaFormState>(emptyMediaForm);
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const applyMediaRows = useCallback((rows: PortfolioMediaRecord[]) => {
    setMediaItems(rows);
  }, []);

  const fetchMedia = useCallback(async () => {
    if (!project) {
      return [];
    }

    return fetchAdminRows<PortfolioMediaRecord>(
      "portfolio_media",
      mediaSelect,
      100,
      `project_id=eq.${project.id}`,
      "sort_order.asc",
    );
  }, [project]);

  useEffect(() => {
    let isActive = true;

    async function load() {
      setIsLoading(true);
      const rows = await fetchMedia();

      if (!isActive) {
        return;
      }

      applyMediaRows(rows);
      setIsLoading(false);
    }

    load();

    return () => {
      isActive = false;
    };
  }, [applyMediaRows, fetchMedia, refreshKey]);

  function handleNewMedia() {
    setSelectedMedia(null);
    setFormState(emptyMediaForm);
    setFile(null);
    setMessage("");
  }

  function handleSelectMedia(media: PortfolioMediaRecord) {
    setSelectedMedia(media);
    setFormState({
      id: media.id,
      media_type: media.media_type,
      media_url: media.media_url,
      alt_text: media.alt_text ?? "",
      sort_order: String(media.sort_order),
    });
    setFile(null);
    setMessage("");
  }

  function handleFieldChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;
    setFormState((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!project) {
      return;
    }

    setIsSaving(true);
    setMessage("");

    try {
      const uploadedPath = file
        ? await uploadAdminFile("portfolio-media", file, project.slug)
        : null;
      const mediaUrl = uploadedPath || formState.media_url;

      if (!mediaUrl) {
        throw new Error("Add a media URL/path or upload a media file.");
      }

      const payload = {
        project_id: project.id,
        media_type: formState.media_type,
        media_url: mediaUrl,
        alt_text: formState.alt_text || null,
        sort_order: Number(formState.sort_order) || 0,
      };

      if (formState.id) {
        await updateAdminRow("portfolio_media", formState.id, payload);
        setMessage("Media item updated.");
      } else {
        await insertAdminRow("portfolio_media", payload);
        setMessage("Media item added.");
      }

      handleNewMedia();
      const rows = await fetchMedia();
      applyMediaRows(rows);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not save media item.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  if (!project) {
    return (
      <AdminEmptyState
        title="Select a project"
        description="Choose or create a portfolio project before adding gallery media."
      />
    );
  }

  return (
    <section className="rounded-2xl border border-white/10 bg-[#111111] p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Project Media</h2>
          <p className="mt-2 text-sm text-[#A7A7A7]">
            Add images or videos for {project.title}.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleNewMedia}
            className="rounded-full bg-[#00D4FF] px-4 py-2 text-sm font-semibold text-[#050505] transition hover:bg-white"
          >
            New Media
          </button>
          <button
            type="button"
            onClick={() => setRefreshKey((current) => current + 1)}
            className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-[#00D4FF]"
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_420px]">
        <div className="overflow-hidden rounded-2xl border border-white/10">
          {isLoading ? (
            <p className="p-5 text-sm text-[#A7A7A7]">Loading media...</p>
          ) : mediaItems.length ? (
            <div className="divide-y divide-white/10">
              {mediaItems.map((media) => (
                <button
                  key={media.id}
                  type="button"
                  onClick={() => handleSelectMedia(media)}
                  className={`grid w-full gap-3 px-5 py-4 text-left transition hover:bg-white/[0.04] md:grid-cols-[1fr_auto] ${
                    selectedMedia?.id === media.id ? "bg-white/[0.05]" : ""
                  }`}
                >
                  <div>
                    <p className="break-all font-semibold text-white">
                      {media.media_url}
                    </p>
                    <p className="mt-1 text-sm text-[#A7A7A7]">
                      {media.alt_text || "No alt text"} | Order {media.sort_order}
                    </p>
                  </div>
                  <StatusBadge status={media.media_type} />
                </button>
              ))}
            </div>
          ) : (
            <AdminEmptyState
              title="No media yet"
              description="Add gallery images or videos for this portfolio project."
            />
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
        >
          <h3 className="text-lg font-semibold text-white">
            {formState.id ? "Edit Media" : "Add Media"}
          </h3>
          <div className="mt-5 grid gap-5">
            <label className="block text-sm font-medium text-[#DCDCDC]">
              Media Type
              <select
                name="media_type"
                value={formState.media_type}
                onChange={handleFieldChange}
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00D4FF]"
              >
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
            </label>
            <AdminInput
              label="Media URL / Path"
              name="media_url"
              value={formState.media_url}
              onChange={handleFieldChange}
              placeholder="portfolio-media/project/file.webp"
            />
            <label className="block text-sm font-medium text-[#DCDCDC]">
              Upload File
              <input
                type="file"
                accept="image/*,video/*"
                onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-[#A7A7A7] file:mr-4 file:rounded-full file:border-0 file:bg-[#00D4FF] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#050505]"
              />
            </label>
            <AdminInput
              label="Alt Text"
              name="alt_text"
              value={formState.alt_text}
              onChange={handleFieldChange}
            />
            <AdminInput
              label="Sort Order"
              name="sort_order"
              type="number"
              value={formState.sort_order}
              onChange={handleFieldChange}
            />
          </div>

          {message ? <p className="mt-5 text-sm text-[#A7A7A7]">{message}</p> : null}

          <button
            type="submit"
            disabled={isSaving}
            className="mt-6 w-full rounded-full bg-[#00D4FF] px-5 py-3 text-sm font-semibold text-[#050505] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? "Saving..." : formState.id ? "Save Media" : "Add Media"}
          </button>
        </form>
      </div>
    </section>
  );
}

function AdminInput({
  label,
  ...props
}: { label: string } & React.ComponentPropsWithoutRef<"input">) {
  return (
    <label className="block text-sm font-medium text-[#DCDCDC]">
      {label}
      <input
        {...props}
        className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6F6F6F] focus:border-[#00D4FF]"
      />
    </label>
  );
}
