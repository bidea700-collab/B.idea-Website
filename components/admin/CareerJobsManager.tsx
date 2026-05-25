"use client";

import { ChangeEvent, FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import {
  fetchAdminRows,
  insertAdminRow,
  updateAdminRow,
} from "@/lib/supabase/adminAuth";
import type { CareerRecord } from "@/types/admin";
import { AdminEmptyState } from "./AdminEmptyState";
import { StatusBadge } from "./StatusBadge";

type CareerJobFormState = {
  id?: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  job_type: string;
  experience_required: string;
  salary_range: string;
  job_description: string;
  requirements: string;
  is_active: boolean;
};

const emptyCareerJobForm: CareerJobFormState = {
  title: "",
  slug: "",
  department: "",
  location: "",
  job_type: "Full-time",
  experience_required: "",
  salary_range: "",
  job_description: "",
  requirements: "",
  is_active: true,
};

const careerSelect = [
  "id",
  "title",
  "slug",
  "department",
  "location",
  "job_type",
  "experience_required",
  "salary_range",
  "job_description",
  "requirements",
  "is_active",
  "created_at",
  "updated_at",
].join(",");

export function CareerJobsManager() {
  const [jobs, setJobs] = useState<CareerRecord[]>([]);
  const [selectedJob, setSelectedJob] = useState<CareerRecord | null>(null);
  const [formState, setFormState] =
    useState<CareerJobFormState>(emptyCareerJobForm);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const applyJobRows = useCallback((rows: CareerRecord[]) => {
    setJobs(rows);
  }, []);

  const fetchJobs = useCallback(async () => {
    const query =
      statusFilter === "all" ? "" : `is_active=eq.${statusFilter === "active"}`;
    return fetchAdminRows<CareerRecord>("careers", careerSelect, 100, query);
  }, [statusFilter]);

  useEffect(() => {
    let isActive = true;

    async function load() {
      const rows = await fetchJobs();

      if (!isActive) {
        return;
      }

      applyJobRows(rows);
      setIsLoading(false);
    }

    load();

    return () => {
      isActive = false;
    };
  }, [applyJobRows, fetchJobs, refreshKey]);

  const filteredJobs = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return jobs;
    }

    return jobs.filter((job) =>
      [
        job.title,
        job.slug,
        job.department,
        job.location,
        job.job_type,
        job.experience_required,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [jobs, search]);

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

  function handleNewJob() {
    setSelectedJob(null);
    setFormState(emptyCareerJobForm);
    setMessage("");
  }

  function handleSelectJob(job: CareerRecord) {
    setSelectedJob(job);
    setFormState(jobToFormState(job));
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
        department: formState.department || null,
        location: formState.location || null,
        job_type: formState.job_type || null,
        experience_required: formState.experience_required || null,
        salary_range: formState.salary_range || null,
        job_description: formState.job_description,
        requirements: formState.requirements || null,
        is_active: formState.is_active,
      };

      if (formState.id) {
        await updateAdminRow("careers", formState.id, payload);
        setMessage("Job opening updated.");
      } else {
        await insertAdminRow("careers", payload);
        setMessage("Job opening created.");
      }

      const rows = await fetchJobs();
      applyJobRows(rows);
      const nextJob =
        rows.find((row) => row.slug === payload.slug) ?? rows[0] ?? null;
      setSelectedJob(nextJob);
      setFormState(nextJob ? jobToFormState(nextJob) : emptyCareerJobForm);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not save job opening.",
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
            <h2 className="text-xl font-semibold text-white">Job Openings</h2>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              Create, edit, activate, and deactivate career openings.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleNewJob}
              className="rounded-full bg-[#00D4FF] px-4 py-2 text-sm font-semibold text-[#050505] transition hover:bg-white"
            >
              New Job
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
            placeholder="Search title, department, location"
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
            <option value="all">All jobs</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          {isLoading ? (
            <p className="p-5 text-sm text-[#A7A7A7]">Loading jobs...</p>
          ) : filteredJobs.length ? (
            <div className="divide-y divide-white/10">
              {filteredJobs.map((job) => (
                <button
                  key={job.id}
                  type="button"
                  onClick={() => handleSelectJob(job)}
                  className={`grid w-full gap-3 px-5 py-4 text-left transition hover:bg-white/[0.04] md:grid-cols-[1fr_auto] ${
                    selectedJob?.id === job.id ? "bg-white/[0.05]" : ""
                  }`}
                >
                  <div>
                    <p className="font-semibold text-white">{job.title}</p>
                    <p className="mt-1 text-sm text-[#A7A7A7]">
                      {job.department || "Department"} · {job.location || "Location"}
                    </p>
                  </div>
                  <StatusBadge status={job.is_active ? "active" : "inactive"} />
                </button>
              ))}
            </div>
          ) : (
            <AdminEmptyState
              title="No job openings found"
              description="Create the first job opening or adjust the filters to see existing career records."
            />
          )}
        </div>
      </section>

      <CareerJobEditor
        formState={formState}
        isSaving={isSaving}
        message={message}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

function CareerJobEditor({
  formState,
  isSaving,
  message,
  onChange,
  onSubmit,
}: {
  formState: CareerJobFormState;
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
        {formState.id ? "Edit Job" : "New Job"}
      </h2>

      <div className="mt-6 grid gap-5">
        <AdminInput label="Title" name="title" value={formState.title} onChange={onChange} required />
        <AdminInput label="Slug" name="slug" value={formState.slug} onChange={onChange} required />
        <AdminInput label="Department" name="department" value={formState.department} onChange={onChange} />
        <AdminInput label="Location" name="location" value={formState.location} onChange={onChange} />
        <AdminInput label="Job Type" name="job_type" value={formState.job_type} onChange={onChange} />
        <AdminInput label="Experience Required" name="experience_required" value={formState.experience_required} onChange={onChange} />
        <AdminInput label="Salary Range" name="salary_range" value={formState.salary_range} onChange={onChange} />
        <AdminTextarea label="Job Description" name="job_description" value={formState.job_description} onChange={onChange} required rows={6} />
        <AdminTextarea label="Requirements" name="requirements" value={formState.requirements} onChange={onChange} rows={5} />
        <label className="flex items-center gap-3 text-sm font-medium text-[#DCDCDC]">
          <input
            name="is_active"
            type="checkbox"
            checked={formState.is_active}
            onChange={onChange}
            className="h-4 w-4 accent-[#00D4FF]"
          />
          Active job opening
        </label>
      </div>

      {message ? <p className="mt-5 text-sm text-[#A7A7A7]">{message}</p> : null}

      <button
        type="submit"
        disabled={isSaving}
        className="mt-6 w-full rounded-full bg-[#00D4FF] px-5 py-3 text-sm font-semibold text-[#050505] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSaving ? "Saving..." : formState.id ? "Save Job" : "Create Job"}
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

function jobToFormState(job: CareerRecord): CareerJobFormState {
  return {
    id: job.id,
    title: job.title,
    slug: job.slug,
    department: job.department ?? "",
    location: job.location ?? "",
    job_type: job.job_type ?? "",
    experience_required: job.experience_required ?? "",
    salary_range: job.salary_range ?? "",
    job_description: job.job_description,
    requirements: job.requirements ?? "",
    is_active: job.is_active,
  };
}

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
