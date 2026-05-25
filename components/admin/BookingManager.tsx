"use client";

import { ChangeEvent, useCallback, useEffect, useMemo, useState } from "react";
import { fetchAdminRows, updateAdminRow } from "@/lib/supabase/adminAuth";
import type { BookingRecord } from "@/types/admin";
import { AdminEmptyState } from "./AdminEmptyState";
import { StatusBadge } from "./StatusBadge";

const bookingStatuses = ["pending", "confirmed", "cancelled", "completed"];

const bookingSelect = [
  "id",
  "full_name",
  "phone",
  "email",
  "service_required",
  "preferred_date",
  "preferred_time",
  "location",
  "message",
  "booking_status",
  "admin_note",
  "created_at",
  "updated_at",
].join(",");

export function BookingManager() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<BookingRecord | null>(
    null,
  );
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const applyBookingRows = useCallback((rows: BookingRecord[]) => {
    setBookings(rows);
    setSelectedBooking((current) => {
      if (!current) {
        return rows[0] ?? null;
      }

      return rows.find((row) => row.id === current.id) ?? rows[0] ?? null;
    });
  }, []);

  const fetchBookings = useCallback(async () => {
    const query =
      statusFilter === "all" ? "" : `booking_status=eq.${statusFilter}`;
    return fetchAdminRows<BookingRecord>(
      "bookings",
      bookingSelect,
      100,
      query,
    );
  }, [statusFilter]);

  useEffect(() => {
    let isActive = true;

    async function load() {
      const rows = await fetchBookings();

      if (!isActive) {
        return;
      }

      applyBookingRows(rows);
      setIsLoading(false);
    }

    load();

    return () => {
      isActive = false;
    };
  }, [applyBookingRows, fetchBookings, refreshKey]);

  const filteredBookings = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return bookings;
    }

    return bookings.filter((booking) =>
      [
        booking.full_name,
        booking.phone,
        booking.email,
        booking.service_required,
        booking.location,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [bookings, search]);

  function handleDetailChange(
    event: ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    if (!selectedBooking) {
      return;
    }

    const { name, value } = event.target;
    setSelectedBooking({
      ...selectedBooking,
      [name]: value,
    });
  }

  async function handleSave() {
    if (!selectedBooking) {
      return;
    }

    setIsSaving(true);
    setMessage("");

    try {
      await updateAdminRow("bookings", selectedBooking.id, {
        booking_status: selectedBooking.booking_status,
        admin_note: selectedBooking.admin_note,
      });
      applyBookingRows(await fetchBookings());
      setMessage("Booking updated.");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not update booking.",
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
            <h2 className="text-xl font-semibold text-white">All Bookings</h2>
            <p className="mt-2 text-sm text-[#A7A7A7]">
              Confirm, cancel, complete, and note project discussions.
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
            {bookingStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          {isLoading ? (
            <p className="p-5 text-sm text-[#A7A7A7]">Loading bookings...</p>
          ) : filteredBookings.length ? (
            <div className="divide-y divide-white/10">
              {filteredBookings.map((booking) => (
                <button
                  key={booking.id}
                  type="button"
                  onClick={() => setSelectedBooking(booking)}
                  className={`grid w-full gap-3 px-5 py-4 text-left transition hover:bg-white/[0.04] md:grid-cols-[1fr_1fr_auto] ${
                    selectedBooking?.id === booking.id ? "bg-white/[0.05]" : ""
                  }`}
                >
                  <div>
                    <p className="font-semibold text-white">
                      {booking.full_name}
                    </p>
                    <p className="mt-1 text-sm text-[#A7A7A7]">
                      {booking.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#DCDCDC]">
                      {booking.service_required}
                    </p>
                    <p className="mt-1 text-sm text-[#A7A7A7]">
                      {formatDate(booking.preferred_date)} at{" "}
                      {booking.preferred_time}
                    </p>
                  </div>
                  <StatusBadge status={booking.booking_status} />
                </button>
              ))}
            </div>
          ) : (
            <AdminEmptyState
              title="No bookings found"
              description="Consultation and site visit requests will appear here after Supabase is connected and visitors submit booking forms."
            />
          )}
        </div>
      </section>

      <BookingDetailPanel
        booking={selectedBooking}
        isSaving={isSaving}
        message={message}
        onChange={handleDetailChange}
        onSave={handleSave}
      />
    </div>
  );
}

function BookingDetailPanel({
  booking,
  isSaving,
  message,
  onChange,
  onSave,
}: {
  booking: BookingRecord | null;
  isSaving: boolean;
  message: string;
  onChange: (event: ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>) => void;
  onSave: () => void;
}) {
  if (!booking) {
    return (
      <AdminEmptyState
        title="Select a booking"
        description="Choose a request from the list to view customer details, update status, and add admin notes."
      />
    );
  }

  return (
    <aside className="rounded-2xl border border-white/10 bg-[#111111] p-6">
      <h2 className="text-xl font-semibold text-white">{booking.full_name}</h2>
      <p className="mt-2 text-sm text-[#A7A7A7]">{booking.service_required}</p>

      <div className="mt-6 grid gap-3 text-sm">
        <Detail label="Phone" value={booking.phone} />
        <Detail label="Email" value={booking.email} />
        <Detail label="Date" value={formatDate(booking.preferred_date)} />
        <Detail label="Time" value={booking.preferred_time} />
        <Detail label="Location" value={booking.location} />
      </div>

      <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-[#00D4FF]">
          Message
        </p>
        <p className="mt-3 text-sm leading-7 text-[#DCDCDC]">
          {booking.message || "No message provided."}
        </p>
      </div>

      <label className="mt-6 block text-sm font-medium text-[#DCDCDC]">
        Booking Status
        <select
          name="booking_status"
          value={booking.booking_status}
          onChange={onChange}
          className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00D4FF]"
        >
          {bookingStatuses.map((status) => (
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
          value={booking.admin_note ?? ""}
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
        {isSaving ? "Saving..." : "Save Booking"}
      </button>
    </aside>
  );
}

function Detail({ label, value }: { label: string; value: string | null }) {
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
