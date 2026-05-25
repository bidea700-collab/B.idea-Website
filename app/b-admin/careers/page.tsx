import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { CareerApplicationsManager } from "@/components/admin/CareerApplicationsManager";
import { CareerJobsManager } from "@/components/admin/CareerJobsManager";

export const metadata: Metadata = {
  title: "Admin Careers",
  robots: { index: false, follow: false },
};

export default function AdminCareersPage() {
  return (
    <AdminShell title="Careers" description="Manage job openings and applications.">
      <div className="grid gap-10">
        <CareerJobsManager />
        <CareerApplicationsManager />
      </div>
    </AdminShell>
  );
}
