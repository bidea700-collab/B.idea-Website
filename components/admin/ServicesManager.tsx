"use client";

import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import {
  fetchAdminRows,
  insertAdminRow,
  updateAdminRow,
} from "@/lib/supabase/adminAuth";
import type { ServiceRecord } from "@/types/admin";
import { AdminEmptyState } from "./AdminEmptyState";
import { AdminFileUploadField } from "./AdminFileUploadField";
import { StatusBadge } from "./StatusBadge";

type ServiceFormState = {
  id?: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string;
  category: string;
  featured_image: string;
  faqsText: string;
  is_active: boolean;
  seo_title: string;
  seo_description: string;
};

const emptyServiceForm: ServiceFormState = {
  title: "",
  slug: "",
  short_description: "",
  full_description: "",
  category: "",
  featured_image: "",
  faqsText: "[]",
  is_active: true,
  seo_title: "",
  seo_description: "",
};

const serviceSelect = [
  "id",
  "title",
  "slug",
  "short_description",
  "full_description",
  "category",
  "featured_image",
  "faqs",
  "is_active",
  "seo_title",
  "seo_description",
  "created_at",
  "updated_at",
].join(",");

export function ServicesManager() {
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [selectedService, setSelectedService] = useState<ServiceRecord | null>(
    null,
  );
  const [formState, setFormState] =
    useState<ServiceFormState>(emptyServiceForm);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const applyServiceRows = useCallback((rows: ServiceRecord[]) => {
    setServices(rows);
  }, []);

  const fetchServices = useCallback(async () => {
    const query =
      statusFilter === "all" ? "" : `is_active=eq.${statusFilter === "active"}`;
    return fetchAdminRows<ServiceRecord>("services", serviceSelect, 100, query);
  }, [statusFilter]);

  useEffect(() => {
    let isActive = true;

    async function load() {
      const rows = await fetchServices();

      if (!isActive) {
        return;
      }

      applyServiceRows(rows);
      setIsLoading(false);
    }

    load();

    return () => {
      isActive = false;
    };
  }, [applyServiceRows, fetchServices, refreshKey]);

  const filteredServices = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return services;
    }

    return services.filter((service) =>
      [
        service.title,
        service.slug,
        service.category,
        service.short_description,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [services, search]);

  function handleFieldChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;
    const checked =
      event.target instanceof HTMLInputElement ? event.target.checked : false;

    setFormState((current) => ({
      ...current,
      [name]: name === "is_active" ? checked : value,
      slug:
        name === "title" && !current.id
          ? createSlug(value)
          : name === "slug"
            ? createSlug(value)
            : current.slug,
    }));
  }

  function handleNewService() {
    setSelectedService(null);
    setFormState(emptyServiceForm);
    setMessage("");
  }

  function handleSelectService(service: ServiceRecord) {
    setSelectedService(service);
    setFormState(serviceToFormState(service));
    setMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setMessage("");

    try {
      const faqs = JSON.parse(formState.faqsText || "[]");

      if (!Array.isArray(faqs)) {
        throw new Error("FAQs must be a JSON array.");
      }

      const payload = {
        title: formState.title,
        slug: formState.slug,
        short_description: formState.short_description,
        full_description: formState.full_description,
        category: formState.category || null,
        featured_image: formState.featured_image || null,
        faqs,
        is_active: formState.is_active,
        seo_title: formState.seo_title || null,
        seo_description: formState.seo_description || null,
      };

      if (formState.id) {
        await updateAdminRow("services", formState.id, payload);
        setMessage("Service updated.");
      } else {
        await insertAdminRow("services", payload);
        setMessage("Service created.");
      }

      const rows = await fetchServices();
      applyServiceRows(rows);
      if (!formState.id) {
        const created = rows.find((row) => row.slug === payload.slug);
        const nextService = created ?? rows[0] ?? null;
        setSelectedService(nextService);
        setFormState(
          nextService ? serviceToFormState(nextService) : emptyServiceForm,
        );
      } else {
        const updated = rows.find((row) => row.id === formState.id);
        if (updated) {
          setSelectedService(updated);
          setFormState(serviceToFormState(updated));
        }
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not save service.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_460px]">
      <section className="min-w-0 rounded-2xl border border-white/10 bg-[#111111] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">Service Library</h2>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              Manage service content, active status, FAQs, and SEO fields.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleNewService}
              className="rounded-full bg-[#00D4FF] px-4 py-2 text-sm font-semibold text-[#050505] transition hover:bg-white"
            >
              New Service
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
            placeholder="Search title, slug, category"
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
            <option value="all">All services</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          {isLoading ? (
            <p className="p-5 text-sm text-[#A7A7A7]">Loading services...</p>
          ) : filteredServices.length ? (
            <div className="divide-y divide-white/10">
              {filteredServices.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => handleSelectService(service)}
                  className={`grid w-full gap-3 px-5 py-4 text-left transition hover:bg-white/[0.04] md:grid-cols-[1fr_auto] ${
                    selectedService?.id === service.id ? "bg-white/[0.05]" : ""
                  }`}
                >
                  <div>
                    <p className="font-semibold text-white">{service.title}</p>
                    <p className="mt-1 text-sm text-[#A7A7A7]">
                      /services/{service.slug}
                    </p>
                  </div>
                  <StatusBadge status={service.is_active ? "active" : "inactive"} />
                </button>
              ))}
            </div>
          ) : (
            <AdminEmptyState
              title="No services found"
              description="Create the first service or adjust the filters to see existing service records."
            />
          )}
        </div>
      </section>

      <ServiceEditor
        formState={formState}
        onUploadedPath={(path) =>
          setFormState((current) => ({ ...current, featured_image: path }))
        }
        isSaving={isSaving}
        message={message}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

function ServiceEditor({
  formState,
  isSaving,
  message,
  onChange,
  onUploadedPath,
  onSubmit,
}: {
  formState: ServiceFormState;
  isSaving: boolean;
  message: string;
  onChange: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => void;
  onUploadedPath: (path: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-white/10 bg-[#111111] p-6"
    >
      <h2 className="text-xl font-semibold text-white">
        {formState.id ? "Edit Service" : "New Service"}
      </h2>
      <p className="mt-2 text-sm text-[#A7A7A7]">
        Keep slugs lowercase and unique. FAQs should stay as a JSON array.
      </p>

      <div className="mt-6 grid gap-5">
        <AdminInput label="Title" name="title" value={formState.title} onChange={onChange} required />
        <AdminInput label="Slug" name="slug" value={formState.slug} onChange={onChange} required />
        <AdminInput label="Category" name="category" value={formState.category} onChange={onChange} />
        <AdminInput label="Featured Image Path" name="featured_image" value={formState.featured_image} onChange={onChange} />
        <AdminFileUploadField
          bucket="site-assets"
          folder={formState.slug || "services"}
          label="Upload Featured Image"
          onUploaded={onUploadedPath}
        />
        <AdminTextarea label="Short Description" name="short_description" value={formState.short_description} onChange={onChange} required rows={3} />
        <AdminTextarea label="Full Description" name="full_description" value={formState.full_description} onChange={onChange} required rows={6} />
        <AdminTextarea label="FAQs JSON" name="faqsText" value={formState.faqsText} onChange={onChange} rows={7} />
        <AdminInput label="SEO Title" name="seo_title" value={formState.seo_title} onChange={onChange} />
        <AdminTextarea label="SEO Description" name="seo_description" value={formState.seo_description} onChange={onChange} rows={3} />
        <label className="flex items-center gap-3 text-sm font-medium text-[#DCDCDC]">
          <input
            name="is_active"
            type="checkbox"
            checked={formState.is_active}
            onChange={onChange}
            className="h-4 w-4 accent-[#00D4FF]"
          />
          Active service
        </label>
      </div>

      {message ? <p className="mt-5 text-sm text-[#A7A7A7]">{message}</p> : null}

      <button
        type="submit"
        disabled={isSaving}
        className="mt-6 w-full rounded-full bg-[#00D4FF] px-5 py-3 text-sm font-semibold text-[#050505] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSaving ? "Saving..." : formState.id ? "Save Service" : "Create Service"}
      </button>
    </form>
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

function AdminTextarea({
  label,
  ...props
}: { label: string } & React.ComponentPropsWithoutRef<"textarea">) {
  return (
    <label className="block text-sm font-medium text-[#DCDCDC]">
      {label}
      <textarea
        {...props}
        className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6F6F6F] focus:border-[#00D4FF]"
      />
    </label>
  );
}

function serviceToFormState(service: ServiceRecord): ServiceFormState {
  return {
    id: service.id,
    title: service.title,
    slug: service.slug,
    short_description: service.short_description,
    full_description: service.full_description,
    category: service.category ?? "",
    featured_image: service.featured_image ?? "",
    faqsText: JSON.stringify(service.faqs ?? [], null, 2),
    is_active: service.is_active,
    seo_title: service.seo_title ?? "",
    seo_description: service.seo_description ?? "",
  };
}

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
