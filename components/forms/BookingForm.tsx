"use client";

import { FormEvent, useState } from "react";
import { services } from "@/data/services";
import { trackEvent } from "@/lib/analytics/events";
import { insertPublicRow, isSupabaseConfigured } from "@/lib/supabase/browser";
import { idleFormStatus, type FormStatus } from "@/types/forms";
import { FormField } from "./FormField";

export function BookingForm() {
  const [status, setStatus] = useState<FormStatus>(idleFormStatus);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(idleFormStatus);

    if (!isSupabaseConfigured()) {
      setStatus({
        type: "error",
        message: "Add Supabase URL and anon key in .env.local to enable bookings.",
      });
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("company_website")) {
      return;
    }

    setIsSubmitting(true);

    try {
      await insertPublicRow("bookings", {
        full_name: formData.get("full_name"),
        phone: formData.get("phone"),
        email: formData.get("email"),
        service_required: formData.get("service_required"),
        preferred_date: formData.get("preferred_date"),
        preferred_time: formData.get("preferred_time"),
        location: formData.get("location"),
        message: formData.get("message"),
        booking_status: "pending",
      });

      form.reset();
      trackEvent("booking_form_submitted", {
        service_required: formData.get("service_required"),
      });
      setStatus({
        type: "success",
        message: "Booking request submitted. The team can confirm it after review.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong while submitting the booking request.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/[0.04] p-7"
    >
      <h2 className="text-2xl font-semibold text-white">Book a Discussion</h2>
      <p className="mt-3 text-sm leading-7 text-[#A7A7A7]">
        Request a consultation call, site visit, or project discussion slot.
      </p>

      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <FormField label="Full Name" name="full_name" required />
        <FormField label="Phone Number" name="phone" type="tel" required />
        <FormField label="Email" name="email" type="email" />
        <label className="block text-sm font-medium text-[#DCDCDC]">
          Service Required <span className="text-[#00D4FF]">*</span>
          <select
            name="service_required"
            required
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00D4FF]"
          >
            <option value="">Select service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </label>
        <FormField label="Preferred Date" name="preferred_date" type="date" required />
        <FormField label="Preferred Time" name="preferred_time" type="time" required />
        <div className="sm:col-span-2">
          <FormField label="Location" name="location" required />
        </div>
      </div>

      <div className="mt-5">
        <FormField label="Message" name="message" variant="textarea" />
      </div>

      {status.message ? (
        <p
          className={`mt-5 rounded-xl border px-4 py-3 text-sm ${
            status.type === "success"
              ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200"
              : "border-red-400/30 bg-red-400/10 text-red-200"
          }`}
        >
          {status.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-7 inline-flex rounded-full bg-[#D6A84F] px-6 py-3 text-sm font-semibold text-[#050505] transition hover:bg-[#FFC857] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Request Booking"}
      </button>
    </form>
  );
}
