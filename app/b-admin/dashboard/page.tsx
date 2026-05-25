import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminDashboardPage() {
  return (
    <AdminShell
      title="Dashboard"
      description="Overview of inquiries, bookings, content, and website activity."
    >
      <AdminDashboard />
    </AdminShell>
  );
}
