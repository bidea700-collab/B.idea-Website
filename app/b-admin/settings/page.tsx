import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { SettingsManager } from "@/components/admin/SettingsManager";

export const metadata: Metadata = {
  title: "Admin Settings",
  robots: { index: false, follow: false },
};

export default function AdminSettingsPage() {
  return (
    <AdminShell title="Settings" description="Manage business-wide website settings.">
      <SettingsManager />
    </AdminShell>
  );
}
