"use client";

import { FormEvent, useState } from "react";
import { services } from "@/data/services";
import {
  insertPublicRow,
  isSupabaseConfigured,
  uploadPublicFile,
} from "@/lib/supabase/browser";
import { trackEvent } from "@/lib/analytics/events";
import { idleFormStatus, type FormStatus } from "@/types/forms";
import { FormField } from "./FormField";

export function InquiryForm() {
  const [status, setStatus] = useState<FormStatus>(idleFormStatus);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(idleFormStatus);

    if (!isSupabaseConfigured()) {
      setStatus({
        type: "error",
        message: "Add Supabase URL and anon key in .env.local to enable submissions.",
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
      const referenceFile = formData.get("reference_file");
      let referenceFilePath: string | null = null;

      if (referenceFile instanceof File && referenceFile.size > 0) {
        referenceFilePath = await uploadPublicFile(
          "inquiry-references",
          referenceFile,
          "public-inquiries",
        );
      }

      await insertPublicRow("inquiries", {
        full_name: formData.get("full_name"),
        phone: formData.get("phone"),
        whatsapp_number: formData.get("whatsapp_number"),
        email: formData.get("email"),
        company_name: formData.get("company_name"),
        service_required: formData.get("service_required"),
        project_location: formData.get("project_location"),
        approximate_size: formData.get("approximate_size"),
        budget_range: formData.get("budget_range"),
        message: formData.get("message"),
        reference_file_path: referenceFilePath,
        lead_status: "new",
      });

      form.reset();
      trackEvent("inquiry_form_submitted", {
        service_required: formData.get("service_required"),
      });
      setStatus({
        type: "success",
        message: "Inquiry submitted. B.Idea can review it from Supabase once admin is connected.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong while submitting the inquiry.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#00D4FF]/20 bg-[#111111] p-7"
    >
      <h2 className="text-2xl font-semibold text-white">Request a Quote</h2>
      <p className="mt-3 text-sm leading-7 text-[#A7A7A7]">
        Share the project basics so the team can understand the site, material,
        and display requirement.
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
        <FormField label="WhatsApp Number" name="whatsapp_number" type="tel" />
        <FormField label="Email" name="email" type="email" />
        <FormField label="Company Name" name="company_name" />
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
        <FormField label="Project Location" name="project_location" />
        <FormField label="Approximate Size" name="approximate_size" />
        <FormField label="Budget Range" name="budget_range" />
        <label className="block text-sm font-medium text-[#DCDCDC]">
          Reference Image
          <input
            name="reference_file"
            type="file"
            accept="image/*,.pdf"
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-[#A7A7A7] file:mr-4 file:rounded-full file:border-0 file:bg-[#00D4FF] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#050505]"
          />
        </label>
      </div>

      <div className="mt-5">
        <FormField
          label="Project Message"
          name="message"
          variant="textarea"
          required
        />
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
        className="mt-7 inline-flex rounded-full bg-[#00D4FF] px-6 py-3 text-sm font-semibold text-[#050505] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Submit Inquiry"}
      </button>
    </form>
  );
}
