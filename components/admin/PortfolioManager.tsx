"use client";

import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import {
  fetchAdminRows,
  insertAdminRow,
  updateAdminRow,
} from "@/lib/supabase/adminAuth";
import type { PortfolioProjectRecord } from "@/types/admin";
import { AdminEmptyState } from "./AdminEmptyState";
import { PortfolioMediaManager } from "./PortfolioMediaManager";
import { StatusBadge } from "./StatusBadge";

type PortfolioFormState = {
  id?: string;
  title: string;
  slug: string;
  category: string;
  client_name: string;
  location: string;
  short_description: string;
  full_description: string;
  materials_used: string;
  service_type: string;
  cover_image: string;
  is_featured: boolean;
  is_published: boolean;
  completion_date: string;
};

const emptyPortfolioForm: PortfolioFormState = {
  title: "",
  slug: "",
  category: "",
  client_name: "",
  location: "",
  short_description: "",
  full_description: "",
  materials_used: "",
  service_type: "",
  cover_image: "",
  is_featured: false,
  is_published: false,
  completion_date: "",
};

const portfolioSelect = [
  "id",
  "title",
  "slug",
  "category",
  "client_name",
  "location",
  "short_description",
  "full_description",
  "materials_used",
  "service_type",
  "cover_image",
  "is_featured",
  "is_published",
  "completion_date",
  "created_at",
  "updated_at",
].join(",");

export function PortfolioManager() {
  const [projects, setProjects] = useState<PortfolioProjectRecord[]>([]);
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProjectRecord | null>(null);
  const [formState, setFormState] =
    useState<PortfolioFormState>(emptyPortfolioForm);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const applyProjectRows = useCallback((rows: PortfolioProjectRecord[]) => {
    setProjects(rows);
  }, []);

  const fetchProjects = useCallback(async () => {
    const query =
      statusFilter === "all"
        ? ""
        : `is_published=eq.${statusFilter === "published"}`;
    return fetchAdminRows<PortfolioProjectRecord>(
      "portfolio_projects",
      portfolioSelect,
      100,
      query,
    );
  }, [statusFilter]);

  useEffect(() => {
    let isActive = true;

    async function load() {
      const rows = await fetchProjects();

      if (!isActive) {
        return;
      }

      applyProjectRows(rows);
      setIsLoading(false);
    }

    load();

    return () => {
      isActive = false;
    };
  }, [applyProjectRows, fetchProjects, refreshKey]);

  const filteredProjects = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return projects;
    }

    return projects.filter((project) =>
      [
        project.title,
        project.slug,
        project.category,
        project.client_name,
        project.location,
        project.service_type,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [projects, search]);

  function handleFieldChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;
    const checked =
      event.target instanceof HTMLInputElement ? event.target.checked : false;

    setFormState((current) => ({
      ...current,
      [name]:
        name === "is_featured" || name === "is_published" ? checked : value,
      slug:
        name === "title" && !current.id
          ? createSlug(value)
          : name === "slug"
            ? createSlug(value)
            : current.slug,
    }));
  }

  function handleNewProject() {
    setSelectedProject(null);
    setFormState(emptyPortfolioForm);
    setMessage("");
  }

  function handleSelectProject(project: PortfolioProjectRecord) {
    setSelectedProject(project);
    setFormState(projectToFormState(project));
    setMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setMessage("");

    try {
      const payload = {
        title: formState.title,
        slug: formState.slug,
        category: formState.category,
        client_name: formState.client_name || null,
        location: formState.location || null,
        short_description: formState.short_description || null,
        full_description: formState.full_description || null,
        materials_used: formState.materials_used || null,
        service_type: formState.service_type || null,
        cover_image: formState.cover_image || null,
        is_featured: formState.is_featured,
        is_published: formState.is_published,
        completion_date: formState.completion_date || null,
      };

      if (formState.id) {
        await updateAdminRow("portfolio_projects", formState.id, payload);
        setMessage("Portfolio project updated.");
      } else {
        await insertAdminRow("portfolio_projects", payload);
        setMessage("Portfolio project created.");
      }

      const rows = await fetchProjects();
      applyProjectRows(rows);
      const nextProject =
        rows.find((row) => row.slug === payload.slug) ?? rows[0] ?? null;
      setSelectedProject(nextProject);
      setFormState(
        nextProject ? projectToFormState(nextProject) : emptyPortfolioForm,
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not save portfolio project.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="grid gap-8">
      <div className="grid gap-6 xl:grid-cols-[1fr_480px]">
        <section className="min-w-0 rounded-2xl border border-white/10 bg-[#111111] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Portfolio Projects
            </h2>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              Manage project details, categories, cover image paths, and
              visibility.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleNewProject}
              className="rounded-full bg-[#00D4FF] px-4 py-2 text-sm font-semibold text-[#050505] transition hover:bg-white"
            >
              New Project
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
            placeholder="Search project, category, client"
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
            <option value="all">All projects</option>
            <option value="published">Published</option>
            <option value="draft">Unpublished</option>
          </select>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          {isLoading ? (
            <p className="p-5 text-sm text-[#A7A7A7]">Loading projects...</p>
          ) : filteredProjects.length ? (
            <div className="divide-y divide-white/10">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleSelectProject(project)}
                  className={`grid w-full gap-3 px-5 py-4 text-left transition hover:bg-white/[0.04] md:grid-cols-[1fr_auto] ${
                    selectedProject?.id === project.id ? "bg-white/[0.05]" : ""
                  }`}
                >
                  <div>
                    <p className="font-semibold text-white">{project.title}</p>
                    <p className="mt-1 text-sm text-[#A7A7A7]">
                      {project.category} · /portfolio/{project.slug}
                    </p>
                  </div>
                  <StatusBadge
                    status={project.is_published ? "published" : "draft"}
                  />
                </button>
              ))}
            </div>
          ) : (
            <AdminEmptyState
              title="No portfolio projects found"
              description="Create the first project or adjust filters to find existing portfolio records."
            />
          )}
        </div>
        </section>

        <PortfolioEditor
          formState={formState}
          isSaving={isSaving}
          message={message}
          onChange={handleFieldChange}
          onSubmit={handleSubmit}
        />
      </div>

      <PortfolioMediaManager
        key={selectedProject?.id ?? "no-project"}
        project={selectedProject}
      />
    </div>
  );
}

function PortfolioEditor({
  formState,
  isSaving,
  message,
  onChange,
  onSubmit,
}: {
  formState: PortfolioFormState;
  isSaving: boolean;
  message: string;
  onChange: (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-white/10 bg-[#111111] p-6"
    >
      <h2 className="text-xl font-semibold text-white">
        {formState.id ? "Edit Project" : "New Project"}
      </h2>
      <div className="mt-6 grid gap-5">
        <AdminInput label="Title" name="title" value={formState.title} onChange={onChange} required />
        <AdminInput label="Slug" name="slug" value={formState.slug} onChange={onChange} required />
        <AdminInput label="Category" name="category" value={formState.category} onChange={onChange} required />
        <AdminInput label="Client Name" name="client_name" value={formState.client_name} onChange={onChange} />
        <AdminInput label="Location" name="location" value={formState.location} onChange={onChange} />
        <AdminInput label="Service Type" name="service_type" value={formState.service_type} onChange={onChange} />
        <AdminInput label="Cover Image Path" name="cover_image" value={formState.cover_image} onChange={onChange} />
        <AdminInput label="Completion Date" name="completion_date" type="date" value={formState.completion_date} onChange={onChange} />
        <AdminTextarea label="Short Description" name="short_description" value={formState.short_description} onChange={onChange} rows={3} />
        <AdminTextarea label="Full Description" name="full_description" value={formState.full_description} onChange={onChange} rows={6} />
        <AdminTextarea label="Materials Used" name="materials_used" value={formState.materials_used} onChange={onChange} rows={3} />
        <label className="flex items-center gap-3 text-sm font-medium text-[#DCDCDC]">
          <input name="is_featured" type="checkbox" checked={formState.is_featured} onChange={onChange} className="h-4 w-4 accent-[#00D4FF]" />
          Featured project
        </label>
        <label className="flex items-center gap-3 text-sm font-medium text-[#DCDCDC]">
          <input name="is_published" type="checkbox" checked={formState.is_published} onChange={onChange} className="h-4 w-4 accent-[#00D4FF]" />
          Published project
        </label>
      </div>

      {message ? <p className="mt-5 text-sm text-[#A7A7A7]">{message}</p> : null}

      <button
        type="submit"
        disabled={isSaving}
        className="mt-6 w-full rounded-full bg-[#00D4FF] px-5 py-3 text-sm font-semibold text-[#050505] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSaving ? "Saving..." : formState.id ? "Save Project" : "Create Project"}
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

function projectToFormState(project: PortfolioProjectRecord): PortfolioFormState {
  return {
    id: project.id,
    title: project.title,
    slug: project.slug,
    category: project.category,
    client_name: project.client_name ?? "",
    location: project.location ?? "",
    short_description: project.short_description ?? "",
    full_description: project.full_description ?? "",
    materials_used: project.materials_used ?? "",
    service_type: project.service_type ?? "",
    cover_image: project.cover_image ?? "",
    is_featured: project.is_featured,
    is_published: project.is_published,
    completion_date: project.completion_date ?? "",
  };
}

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
