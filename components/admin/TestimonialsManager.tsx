"use client";

import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import {
  fetchAdminRows,
  insertAdminRow,
  updateAdminRow,
} from "@/lib/supabase/adminAuth";
import type { TestimonialRecord } from "@/types/admin";
import { AdminEmptyState } from "./AdminEmptyState";
import { AdminFileUploadField } from "./AdminFileUploadField";
import { StatusBadge } from "./StatusBadge";

type TestimonialFormState = {
  id?: string;
  client_name: string;
  client_business: string;
  project_type: string;
  rating: string;
  testimonial_text: string;
  image: string;
  is_published: boolean;
};

const emptyTestimonialForm: TestimonialFormState = {
  client_name: "",
  client_business: "",
  project_type: "",
  rating: "5",
  testimonial_text: "",
  image: "",
  is_published: false,
};

const testimonialSelect = [
  "id",
  "client_name",
  "client_business",
  "project_type",
  "rating",
  "testimonial_text",
  "image",
  "is_published",
  "created_at",
  "updated_at",
].join(",");

export function TestimonialsManager() {
  const [testimonials, setTestimonials] = useState<TestimonialRecord[]>([]);
  const [selectedTestimonial, setSelectedTestimonial] =
    useState<TestimonialRecord | null>(null);
  const [formState, setFormState] =
    useState<TestimonialFormState>(emptyTestimonialForm);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const applyTestimonialRows = useCallback((rows: TestimonialRecord[]) => {
    setTestimonials(rows);
  }, []);

  const fetchTestimonials = useCallback(async () => {
    const query =
      statusFilter === "all"
        ? ""
        : `is_published=eq.${statusFilter === "published"}`;
    return fetchAdminRows<TestimonialRecord>(
      "testimonials",
      testimonialSelect,
      100,
      query,
    );
  }, [statusFilter]);

  useEffect(() => {
    let isActive = true;

    async function load() {
      const rows = await fetchTestimonials();

      if (!isActive) {
        return;
      }

      applyTestimonialRows(rows);
      setIsLoading(false);
    }

    load();

    return () => {
      isActive = false;
    };
  }, [applyTestimonialRows, fetchTestimonials, refreshKey]);

  const filteredTestimonials = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return testimonials;
    }

    return testimonials.filter((testimonial) =>
      [
        testimonial.client_name,
        testimonial.client_business,
        testimonial.project_type,
        testimonial.testimonial_text,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [testimonials, search]);

  function handleFieldChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    const checked =
      event.target instanceof HTMLInputElement ? event.target.checked : false;

    setFormState((current) => ({
      ...current,
      [name]: name === "is_published" ? checked : value,
    }));
  }

  function handleNewTestimonial() {
    setSelectedTestimonial(null);
    setFormState(emptyTestimonialForm);
    setMessage("");
  }

  function handleSelectTestimonial(testimonial: TestimonialRecord) {
    setSelectedTestimonial(testimonial);
    setFormState(testimonialToFormState(testimonial));
    setMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setMessage("");

    try {
      const rating = Number(formState.rating);

      if (Number.isNaN(rating) || rating < 1 || rating > 5) {
        throw new Error("Rating must be between 1 and 5.");
      }

      const payload = {
        client_name: formState.client_name,
        client_business: formState.client_business || null,
        project_type: formState.project_type || null,
        rating,
        testimonial_text: formState.testimonial_text,
        image: formState.image || null,
        is_published: formState.is_published,
      };

      if (formState.id) {
        await updateAdminRow("testimonials", formState.id, payload);
        setMessage("Testimonial updated.");
      } else {
        await insertAdminRow("testimonials", payload);
        setMessage("Testimonial created.");
      }

      const rows = await fetchTestimonials();
      applyTestimonialRows(rows);
      const nextTestimonial =
        rows.find(
          (row) =>
            row.client_name === payload.client_name &&
            row.testimonial_text === payload.testimonial_text,
        ) ??
        rows[0] ??
        null;
      setSelectedTestimonial(nextTestimonial);
      setFormState(
        nextTestimonial
          ? testimonialToFormState(nextTestimonial)
          : emptyTestimonialForm,
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not save testimonial.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_440px]">
      <section className="min-w-0 rounded-2xl border border-white/10 bg-[#111111] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Testimonials</h2>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              Manage customer proof, ratings, images, and publish status.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleNewTestimonial}
              className="rounded-full bg-[#00D4FF] px-4 py-2 text-sm font-semibold text-[#050505] transition hover:bg-white"
            >
              New Testimonial
            </button>
            <button
              type="button"
              onClick={() => {
                setIsLoading(true);
                setRefreshKey((current) => current + 1);
              }}
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-[#00D4FF]"
            >
              Refresh
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-[1fr_180px]">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search client, business, project"
            className="rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6F6F6F] focus:border-[#00D4FF]"
          />
          <select
            value={statusFilter}
            onChange={(event) => {
              setIsLoading(true);
              setStatusFilter(event.target.value);
            }}
            className="rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00D4FF]"
          >
            <option value="all">All</option>
            <option value="published">Published</option>
            <option value="draft">Unpublished</option>
          </select>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          {isLoading ? (
            <p className="p-5 text-sm text-[#A7A7A7]">
              Loading testimonials...
            </p>
          ) : filteredTestimonials.length ? (
            <div className="divide-y divide-white/10">
              {filteredTestimonials.map((testimonial) => (
                <button
                  key={testimonial.id}
                  type="button"
                  onClick={() => handleSelectTestimonial(testimonial)}
                  className={`grid w-full gap-3 px-5 py-4 text-left transition hover:bg-white/[0.04] md:grid-cols-[1fr_auto] ${
                    selectedTestimonial?.id === testimonial.id
                      ? "bg-white/[0.05]"
                      : ""
                  }`}
                >
                  <div>
                    <p className="font-semibold text-white">
                      {testimonial.client_name}
                    </p>
                    <p className="mt-1 text-sm text-[#A7A7A7]">
                      {testimonial.client_business || "Business not provided"} ·{" "}
                      {testimonial.rating || 0}/5
                    </p>
                  </div>
                  <StatusBadge
                    status={testimonial.is_published ? "published" : "draft"}
                  />
                </button>
              ))}
            </div>
          ) : (
            <AdminEmptyState
              title="No testimonials found"
              description="Create the first testimonial or adjust filters to find existing customer proof."
            />
          )}
        </div>
      </section>

      <TestimonialEditor
        formState={formState}
        onUploadedPath={(path) =>
          setFormState((current) => ({ ...current, image: path }))
        }
        isSaving={isSaving}
        message={message}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

function TestimonialEditor({
  formState,
  isSaving,
  message,
  onChange,
  onUploadedPath,
  onSubmit,
}: {
  formState: TestimonialFormState;
  isSaving: boolean;
  message: string;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onUploadedPath: (path: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-white/10 bg-[#111111] p-6"
    >
      <h2 className="text-xl font-semibold text-white">
        {formState.id ? "Edit Testimonial" : "New Testimonial"}
      </h2>
      <div className="mt-6 grid gap-5">
        <AdminInput label="Client Name" name="client_name" value={formState.client_name} onChange={onChange} required />
        <AdminInput label="Client Business" name="client_business" value={formState.client_business} onChange={onChange} />
        <AdminInput label="Project Type" name="project_type" value={formState.project_type} onChange={onChange} />
        <AdminInput label="Rating" name="rating" type="number" min="1" max="5" value={formState.rating} onChange={onChange} />
        <AdminInput label="Image Path" name="image" value={formState.image} onChange={onChange} />
        <AdminFileUploadField
          bucket="testimonial-images"
          folder={slugify(formState.client_name || "testimonials")}
          label="Upload Testimonial Image"
          onUploaded={onUploadedPath}
        />
        <AdminTextarea label="Testimonial Text" name="testimonial_text" value={formState.testimonial_text} onChange={onChange} required rows={6} />
        <label className="flex items-center gap-3 text-sm font-medium text-[#DCDCDC]">
          <input name="is_published" type="checkbox" checked={formState.is_published} onChange={onChange} className="h-4 w-4 accent-[#00D4FF]" />
          Published testimonial
        </label>
      </div>

      {message ? <p className="mt-5 text-sm text-[#A7A7A7]">{message}</p> : null}

      <button
        type="submit"
        disabled={isSaving}
        className="mt-6 w-full rounded-full bg-[#00D4FF] px-5 py-3 text-sm font-semibold text-[#050505] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSaving ? "Saving..." : formState.id ? "Save Testimonial" : "Create Testimonial"}
      </button>
    </form>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function AdminInput({
  label,
  ...props
}: { label: string } & React.ComponentPropsWithoutRef<"input">) {
  return (
    <label className="block text-sm font-medium text-[#DCDCDC]">
      {label}
      <input {...props} className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6F6F6F] focus:border-[#00D4FF]" />
    </label>
  );
}

function AdminTextarea({
  label,
  ...props
}: { label: string } & React.ComponentPropsWithoutRef<"textarea">) {
  return (
    <label className="block text-sm font-medium text-[#DCDCDC]">
      {label}
      <textarea {...props} className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6F6F6F] focus:border-[#00D4FF]" />
    </label>
  );
}

function testimonialToFormState(
  testimonial: TestimonialRecord,
): TestimonialFormState {
  return {
    id: testimonial.id,
    client_name: testimonial.client_name,
    client_business: testimonial.client_business ?? "",
    project_type: testimonial.project_type ?? "",
    rating: String(testimonial.rating ?? 5),
    testimonial_text: testimonial.testimonial_text,
    image: testimonial.image ?? "",
    is_published: testimonial.is_published,
  };
}
