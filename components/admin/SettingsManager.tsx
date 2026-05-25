"use client";

import { ChangeEvent, FormEvent, useCallback, useEffect, useState } from "react";
import {
  fetchAdminRows,
  insertAdminRow,
  updateAdminRow,
} from "@/lib/supabase/adminAuth";
import type { SiteSettingsRecord } from "@/types/admin";
import { AdminFileUploadField } from "./AdminFileUploadField";

type SettingsFormState = {
  id?: string;
  business_name: string;
  logo: string;
  phone: string;
  whatsapp_number: string;
  email: string;
  address: string;
  google_map_link: string;
  facebook_link: string;
  instagram_link: string;
  linkedin_link: string;
  youtube_link: string;
  footer_text: string;
  business_hours: string;
};

const emptySettingsForm: SettingsFormState = {
  business_name: "B.Idea",
  logo: "",
  phone: "",
  whatsapp_number: "",
  email: "",
  address: "",
  google_map_link: "",
  facebook_link: "",
  instagram_link: "",
  linkedin_link: "",
  youtube_link: "",
  footer_text: "",
  business_hours: "",
};

const settingsSelect = [
  "id",
  "business_name",
  "logo",
  "phone",
  "whatsapp_number",
  "email",
  "address",
  "google_map_link",
  "facebook_link",
  "instagram_link",
  "linkedin_link",
  "youtube_link",
  "footer_text",
  "business_hours",
  "created_at",
  "updated_at",
].join(",");

export function SettingsManager() {
  const [formState, setFormState] =
    useState<SettingsFormState>(emptySettingsForm);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const loadSettings = useCallback(async () => {
    const rows = await fetchAdminRows<SiteSettingsRecord>(
      "site_settings",
      settingsSelect,
      1,
    );
    const settings = rows[0];
    setFormState(settings ? settingsToFormState(settings) : emptySettingsForm);
  }, []);

  useEffect(() => {
    let isActive = true;

    async function load() {
      await loadSettings();

      if (!isActive) {
        return;
      }

      setIsLoading(false);
    }

    load();

    return () => {
      isActive = false;
    };
  }, [loadSettings, refreshKey]);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    setFormState((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);
    setMessage("");

    try {
      const payload = {
        business_name: formState.business_name,
        logo: formState.logo || null,
        phone: formState.phone || null,
        whatsapp_number: formState.whatsapp_number || null,
        email: formState.email || null,
        address: formState.address || null,
        google_map_link: formState.google_map_link || null,
        facebook_link: formState.facebook_link || null,
        instagram_link: formState.instagram_link || null,
        linkedin_link: formState.linkedin_link || null,
        youtube_link: formState.youtube_link || null,
        footer_text: formState.footer_text || null,
        business_hours: formState.business_hours || null,
      };

      if (formState.id) {
        await updateAdminRow("site_settings", formState.id, payload);
        setMessage("Site settings updated.");
      } else {
        await insertAdminRow("site_settings", payload);
        setMessage("Site settings created.");
      }

      await loadSettings();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not save settings.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-sm text-[#A7A7A7]">
        Loading site settings...
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-[#111111] p-6"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Site Settings</h2>
          <p className="mt-2 text-sm text-[#A7A7A7]">
            Manage business identity, contact details, address, social links,
            and footer content.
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

      <div className="mt-8 grid gap-8 xl:grid-cols-2">
        <div className="grid gap-5">
          <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-[#00D4FF]">
            Business
          </h3>
          <AdminInput label="Business Name" name="business_name" value={formState.business_name} onChange={handleChange} required />
          <AdminInput label="Logo Path" name="logo" value={formState.logo} onChange={handleChange} />
          <AdminFileUploadField
            bucket="site-assets"
            folder="brand"
            label="Upload Logo"
            accept="image/*,.svg"
            onUploaded={(path) =>
              setFormState((current) => ({ ...current, logo: path }))
            }
          />
          <AdminInput label="Phone" name="phone" value={formState.phone} onChange={handleChange} />
          <AdminInput label="WhatsApp Number" name="whatsapp_number" value={formState.whatsapp_number} onChange={handleChange} />
          <AdminInput label="Email" name="email" type="email" value={formState.email} onChange={handleChange} />
          <AdminTextarea label="Address" name="address" value={formState.address} onChange={handleChange} rows={4} />
          <AdminTextarea label="Business Hours" name="business_hours" value={formState.business_hours} onChange={handleChange} rows={3} />
        </div>

        <div className="grid gap-5">
          <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-[#00D4FF]">
            Links & Footer
          </h3>
          <AdminInput label="Google Map Link" name="google_map_link" value={formState.google_map_link} onChange={handleChange} />
          <AdminInput label="Facebook Link" name="facebook_link" value={formState.facebook_link} onChange={handleChange} />
          <AdminInput label="Instagram Link" name="instagram_link" value={formState.instagram_link} onChange={handleChange} />
          <AdminInput label="LinkedIn Link" name="linkedin_link" value={formState.linkedin_link} onChange={handleChange} />
          <AdminInput label="YouTube Link" name="youtube_link" value={formState.youtube_link} onChange={handleChange} />
          <AdminTextarea label="Footer Text" name="footer_text" value={formState.footer_text} onChange={handleChange} rows={5} />
        </div>
      </div>

      {message ? <p className="mt-6 text-sm text-[#A7A7A7]">{message}</p> : null}

      <button
        type="submit"
        disabled={isSaving}
        className="mt-8 rounded-full bg-[#00D4FF] px-6 py-3 text-sm font-semibold text-[#050505] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSaving ? "Saving..." : "Save Settings"}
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

function settingsToFormState(settings: SiteSettingsRecord): SettingsFormState {
  return {
    id: settings.id,
    business_name: settings.business_name,
    logo: settings.logo ?? "",
    phone: settings.phone ?? "",
    whatsapp_number: settings.whatsapp_number ?? "",
    email: settings.email ?? "",
    address: settings.address ?? "",
    google_map_link: settings.google_map_link ?? "",
    facebook_link: settings.facebook_link ?? "",
    instagram_link: settings.instagram_link ?? "",
    linkedin_link: settings.linkedin_link ?? "",
    youtube_link: settings.youtube_link ?? "",
    footer_text: settings.footer_text ?? "",
    business_hours: settings.business_hours ?? "",
  };
}
