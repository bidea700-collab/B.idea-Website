"use client";

import { ChangeEvent, useCallback, useEffect, useMemo, useState } from "react";
import { fetchAdminRows, updateAdminRow } from "@/lib/supabase/adminAuth";
import type { CareerApplicationRecord } from "@/types/admin";
import { AdminEmptyState } from "./AdminEmptyState";
import { AdminPrivateFileAction } from "./AdminPrivateFileAction";
import { StatusBadge } from "./StatusBadge";

const applicationStatuses = [
  "new",
  "shortlisted",
  "interview scheduled",
  "rejected",
  "hired",
];

const applicationSelect = [
  "id",
  "job_id",
  "job_title",
  "job_slug",
  "full_name",
  "phone",
  "email",
  "experience",
  "resume_path",
  "portfolio_link",
  "message",
  "application_status",
  "admin_note",
  "created_at",
  "updated_at",
].join(",");

export function CareerApplicationsManager() {
  const [applications, setApplications] = useState<CareerApplicationRecord[]>(
    [],
  );
  const [selectedApplication, setSelectedApplication] =
    useState<CareerApplicationRecord | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const applyApplicationRows = useCallback(
    (rows: CareerApplicationRecord[]) => {
      setApplications(rows);
      setSelectedApplication((current) => {
        if (!current) {
          return rows[0] ?? null;
        }

        return rows.find((row) => row.id === current.id) ?? rows[0] ?? null;
      });
    },
    [],
  );

  const fetchApplications = useCallback(async () => {
    const query =
      statusFilter === "all"
        ? ""
        : `application_status=eq.${statusFilter}`;
    return fetchAdminRows<CareerApplicationRecord>(
      "career_applications",
      applicationSelect,
      100,
      query,
    );
  }, [statusFilter]);

  useEffect(() => {
    let isActive = true;

    async function load() {
      const rows = await fetchApplications();

      if (!isActive) {
        return;
      }

      applyApplicationRows(rows);
      setIsLoading(false);
    }

    load();

    return () => {
      isActive = false;
    };
  }, [applyApplicationRows, fetchApplications, refreshKey]);

  const filteredApplications = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return applications;
    }

    return applications.filter((application) =>
      [
        application.full_name,
        application.phone,
        application.email,
        application.job_title,
        application.experience,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [applications, search]);

  function handleDetailChange(
    event: ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    if (!selectedApplication) {
      return;
    }

    const { name, value } = event.target;
    setSelectedApplication({
      ...selectedApplication,
      [name]: value,
    });
  }

  async function handleSave() {
    if (!selectedApplication) {
      return;
    }

    setIsSaving(true);
    setMessage("");

    try {
      await updateAdminRow("career_applications", selectedApplication.id, {
        application_status: selectedApplication.application_status,
        admin_note: selectedApplication.admin_note,
      });
      applyApplicationRows(await fetchApplications());
      setMessage("Application updated.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not update application.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
      <section className="min-w-0 rounded-2xl border border-white/10 bg-[#111111] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-white">
              Career Applications
            </h2>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              Review applicants, resume paths, portfolio links, and hiring
              stages.
            </p>
          </div>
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

        <div className="mt-6 grid gap-4 md:grid-cols-[1fr_220px]">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search applicant, role, email, phone"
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
            <option value="all">All statuses</option>
            {applicationStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          {isLoading ? (
            <p className="p-5 text-sm text-[#A7A7A7]">
              Loading applications...
            </p>
          ) : filteredApplications.length ? (
            <div className="divide-y divide-white/10">
              {filteredApplications.map((application) => (
                <button
                  key={application.id}
                  type="button"
                  onClick={() => setSelectedApplication(application)}
                  className={`grid w-full gap-3 px-5 py-4 text-left transition hover:bg-white/[0.04] md:grid-cols-[1fr_1fr_auto] ${
                    selectedApplication?.id === application.id
                      ? "bg-white/[0.05]"
                      : ""
                  }`}
                >
                  <div>
                    <p className="font-semibold text-white">
                      {application.full_name}
                    </p>
                    <p className="mt-1 text-sm text-[#A7A7A7]">
                      {application.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#DCDCDC]">
                      {application.job_title}
                    </p>
                    <p className="mt-1 text-sm text-[#A7A7A7]">
                      {formatDate(application.created_at)}
                    </p>
                  </div>
                  <StatusBadge status={application.application_status} />
                </button>
              ))}
            </div>
          ) : (
            <AdminEmptyState
              title="No applications found"
              description="Career applications will appear here after Supabase is connected and candidates submit the career detail form."
            />
          )}
        </div>
      </section>

      <ApplicationDetailPanel
        application={selectedApplication}
        isSaving={isSaving}
        message={message}
        onChange={handleDetailChange}
        onSave={handleSave}
      />
    </div>
  );
}

function ApplicationDetailPanel({
  application,
  isSaving,
  message,
  onChange,
  onSave,
}: {
  application: CareerApplicationRecord | null;
  isSaving: boolean;
  message: string;
  onChange: (event: ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>) => void;
  onSave: () => void;
}) {
  if (!application) {
    return (
      <AdminEmptyState
        title="Select an application"
        description="Choose an applicant to review details, update status, and add hiring notes."
      />
    );
  }

  return (
    <aside className="rounded-2xl border border-white/10 bg-[#111111] p-6">
      <h2 className="text-xl font-semibold text-white">
        {application.full_name}
      </h2>
      <p className="mt-2 text-sm text-[#A7A7A7]">{application.job_title}</p>

      <div className="mt-6 grid gap-3 text-sm">
        <Detail label="Phone" value={application.phone} />
        <Detail label="Email" value={application.email} />
        <Detail label="Experience" value={application.experience} />
        <Detail
          label="Resume"
          value={
            <AdminPrivateFileAction
              bucket="career-resumes"
              path={application.resume_path}
              label="Open resume"
            />
          }
        />
        <Detail
          label="Portfolio"
          value={
            application.portfolio_link ? (
              <a
                href={application.portfolio_link}
                target="_blank"
                rel="noreferrer"
                className="break-all text-[#00D4FF] transition hover:text-white"
              >
                {application.portfolio_link}
              </a>
            ) : (
              "Not provided"
            )
          }
        />
      </div>

      <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-[#00D4FF]">
          Message
        </p>
        <p className="mt-3 text-sm leading-7 text-[#DCDCDC]">
          {application.message || "No message provided."}
        </p>
      </div>

      <label className="mt-6 block text-sm font-medium text-[#DCDCDC]">
        Application Status
        <select
          name="application_status"
          value={application.application_status}
          onChange={onChange}
          className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00D4FF]"
        >
          {applicationStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-5 block text-sm font-medium text-[#DCDCDC]">
        Admin Note
        <textarea
          name="admin_note"
          value={application.admin_note ?? ""}
          onChange={onChange}
          rows={5}
          className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00D4FF]"
        />
      </label>

      {message ? <p className="mt-4 text-sm text-[#A7A7A7]">{message}</p> : null}

      <button
        type="button"
        disabled={isSaving}
        onClick={onSave}
        className="mt-6 w-full rounded-full bg-[#00D4FF] px-5 py-3 text-sm font-semibold text-[#050505] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSaving ? "Saving..." : "Save Application"}
      </button>
    </aside>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[96px_1fr] gap-3 border-b border-white/10 pb-3">
      <span className="text-[#A7A7A7]">{label}</span>
      <span className="break-words text-[#DCDCDC]">{value || "Not provided"}</span>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}
