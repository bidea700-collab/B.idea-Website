"use client";

import { FormEvent, useState } from "react";
import {
  insertPublicRow,
  isSupabaseConfigured,
  uploadPublicFile,
} from "@/lib/supabase/browser";
import { trackEvent } from "@/lib/analytics/events";
import { idleFormStatus, type FormStatus } from "@/types/forms";
import { FormField } from "./FormField";

type CareerApplicationFormProps = {
  jobTitle: string;
  jobSlug: string;
};

export function CareerApplicationForm({
  jobTitle,
  jobSlug,
}: CareerApplicationFormProps) {
  const [status, setStatus] = useState<FormStatus>(idleFormStatus);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(idleFormStatus);

    if (!isSupabaseConfigured()) {
      setStatus({
        type: "error",
        message: "Add Supabase URL and anon key in .env.local to enable applications.",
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
      const resume = formData.get("resume");
      let resume_path: string | null = null;

      if (resume instanceof File && resume.size > 0) {
        resume_path = await uploadPublicFile(
          "career-resumes",
          resume,
          `applications/${jobSlug}`,
        );
      }

      await insertPublicRow("career_applications", {
        job_title: jobTitle,
        job_slug: jobSlug,
        full_name: formData.get("full_name"),
        phone: formData.get("phone"),
        email: formData.get("email"),
        experience: formData.get("experience"),
        portfolio_link: formData.get("portfolio_link"),
        message: formData.get("message"),
        resume_path,
        application_status: "new",
      });

      form.reset();
      trackEvent("career_application_submitted", {
        job_slug: jobSlug,
      });
      setStatus({
        type: "success",
        message: "Application submitted. B.Idea can review it after admin access is connected.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong while submitting the application.",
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
      <h2 className="text-2xl font-semibold text-white">Apply for this Role</h2>
      <p className="mt-3 text-sm leading-7 text-[#A7A7A7]">
        Submit your details and resume for the {jobTitle} opening.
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
        <FormField label="Email" name="email" type="email" required />
        <FormField label="Experience" name="experience" required />
        <FormField label="Portfolio Link" name="portfolio_link" type="url" />
        <label className="block text-sm font-medium text-[#DCDCDC]">
          Resume <span className="text-[#00D4FF]">*</span>
          <input
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            required
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-[#A7A7A7] file:mr-4 file:rounded-full file:border-0 file:bg-[#00D4FF] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#050505]"
          />
        </label>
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
        className="mt-7 inline-flex rounded-full bg-[#00D4FF] px-6 py-3 text-sm font-semibold text-[#050505] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}
