import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { ServicesManager } from "@/components/admin/ServicesManager";

export const metadata: Metadata = {
  title: "Admin Services",
  robots: { index: false, follow: false },
};

export default function AdminServicesPage() {
  return (
    <AdminShell title="Services" description="Manage service page content.">
      <ServicesManager />
    </AdminShell>
  );
}
