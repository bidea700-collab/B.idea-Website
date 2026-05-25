"use client";

import { ChangeEvent, useCallback, useEffect, useMemo, useState } from "react";
import { fetchAdminRows, updateAdminRow } from "@/lib/supabase/adminAuth";
import type { InquiryRecord } from "@/types/admin";
import { AdminEmptyState } from "./AdminEmptyState";
import { AdminPrivateFileAction } from "./AdminPrivateFileAction";
import { StatusBadge } from "./StatusBadge";

const leadStatuses = [
  "new",
  "contacted",
  "quoted",
  "converted",
  "lost",
  "follow-up required",
];

const inquirySelect = [
  "id",
  "full_name",
  "phone",
  "whatsapp_number",
  "email",
  "company_name",
  "service_required",
  "project_location",
  "approximate_size",
  "budget_range",
  "message",
  "reference_file_path",
  "lead_status",
  "admin_note",
  "created_at",
  "updated_at",
].join(",");

export function InquiryManager() {
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryRecord | null>(
    null,
  );
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const applyInquiryRows = useCallback((rows: InquiryRecord[]) => {
    setInquiries(rows);
    setSelectedInquiry((current) => {
      if (!current) {
        return rows[0] ?? null;
      }

      return rows.find((row) => row.id === current.id) ?? rows[0] ?? null;
    });
  }, []);

  const fetchInquiries = useCallback(async () => {
    const query =
      statusFilter === "all" ? "" : `lead_status=eq.${statusFilter}`;
    return fetchAdminRows<InquiryRecord>(
      "inquiries",
      inquirySelect,
      100,
      query,
    );
  }, [statusFilter]);

  useEffect(() => {
    let isActive = true;

    async function load() {
      const rows = await fetchInquiries();

      if (!isActive) {
        return;
      }

      applyInquiryRows(rows);
      setIsLoading(false);
    }

    load();

    return () => {
      isActive = false;
    };
  }, [applyInquiryRows, fetchInquiries, refreshKey]);

  const filteredInquiries = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return inquiries;
    }

    return inquiries.filter((inquiry) =>
      [
        inquiry.full_name,
        inquiry.phone,
        inquiry.email,
        inquiry.company_name,
        inquiry.service_required,
        inquiry.project_location,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [inquiries, search]);

  function handleDetailChange(
    event: ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    if (!selectedInquiry) {
      return;
    }

    const { name, value } = event.target;
    setSelectedInquiry({
      ...selectedInquiry,
      [name]: value,
    });
  }

  async function handleSave() {
    if (!selectedInquiry) {
      return;
    }

    setIsSaving(true);
    setMessage("");

    try {
      await updateAdminRow("inquiries", selectedInquiry.id, {
        lead_status: selectedInquiry.lead_status,
        admin_note: selectedInquiry.admin_note,
      });
      applyInquiryRows(await fetchInquiries());
      setMessage("Inquiry updated.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not update inquiry.",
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
            <h2 className="text-xl font-semibold text-white">All Inquiries</h2>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              Review quote requests and move leads through the sales pipeline.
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
            placeholder="Search name, phone, service, location"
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
            {leadStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          {isLoading ? (
            <p className="p-5 text-sm text-[#A7A7A7]">Loading inquiries...</p>
          ) : filteredInquiries.length ? (
            <div className="divide-y divide-white/10">
              {filteredInquiries.map((inquiry) => (
                <button
                  key={inquiry.id}
                  type="button"
                  onClick={() => setSelectedInquiry(inquiry)}
                  className={`grid w-full gap-3 px-5 py-4 text-left transition hover:bg-white/[0.04] md:grid-cols-[1fr_1fr_auto] ${
                    selectedInquiry?.id === inquiry.id ? "bg-white/[0.05]" : ""
                  }`}
                >
                  <div>
                    <p className="font-semibold text-white">
                      {inquiry.full_name}
                    </p>
                    <p className="mt-1 text-sm text-[#A7A7A7]">
                      {inquiry.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#DCDCDC]">
                      {inquiry.service_required}
                    </p>
                    <p className="mt-1 text-sm text-[#A7A7A7]">
                      {formatDate(inquiry.created_at)}
                    </p>
                  </div>
                  <StatusBadge status={inquiry.lead_status} />
                </button>
              ))}
            </div>
          ) : (
            <AdminEmptyState
              title="No inquiries found"
              description="Submitted contact and quote forms will appear here after Supabase is connected and public submissions are received."
            />
          )}
        </div>
      </section>

      <InquiryDetailPanel
        inquiry={selectedInquiry}
        isSaving={isSaving}
        message={message}
        onChange={handleDetailChange}
        onSave={handleSave}
      />
    </div>
  );
}

function InquiryDetailPanel({
  inquiry,
  isSaving,
  message,
  onChange,
  onSave,
}: {
  inquiry: InquiryRecord | null;
  isSaving: boolean;
  message: string;
  onChange: (event: ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>) => void;
  onSave: () => void;
}) {
  if (!inquiry) {
    return (
      <AdminEmptyState
        title="Select an inquiry"
        description="Choose a lead from the list to view customer details, update status, and add admin notes."
      />
    );
  }

  return (
    <aside className="rounded-2xl border border-white/10 bg-[#111111] p-6">
      <h2 className="text-xl font-semibold text-white">{inquiry.full_name}</h2>
      <p className="mt-2 text-sm text-[#A7A7A7]">{inquiry.service_required}</p>

      <div className="mt-6 grid gap-3 text-sm">
        <Detail label="Phone" value={inquiry.phone} />
        <Detail label="WhatsApp" value={inquiry.whatsapp_number} />
        <Detail label="Email" value={inquiry.email} />
        <Detail label="Company" value={inquiry.company_name} />
        <Detail label="Location" value={inquiry.project_location} />
        <Detail label="Size" value={inquiry.approximate_size} />
        <Detail label="Budget" value={inquiry.budget_range} />
        <Detail
          label="Reference"
          value={
            <AdminPrivateFileAction
              bucket="inquiry-references"
              path={inquiry.reference_file_path}
              label="Open reference"
            />
          }
        />
      </div>

      <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-[#00D4FF]">
          Message
        </p>
        <p className="mt-3 text-sm leading-7 text-[#DCDCDC]">
          {inquiry.message}
        </p>
      </div>

      <label className="mt-6 block text-sm font-medium text-[#DCDCDC]">
        Lead Status
        <select
          name="lead_status"
          value={inquiry.lead_status}
          onChange={onChange}
          className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00D4FF]"
        >
          {leadStatuses.map((status) => (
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
          value={inquiry.admin_note ?? ""}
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
        {isSaving ? "Saving..." : "Save Inquiry"}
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
