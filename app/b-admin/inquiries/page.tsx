import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { InquiryManager } from "@/components/admin/InquiryManager";

export const metadata: Metadata = {
  title: "Admin Inquiries",
  robots: { index: false, follow: false },
};

export default function AdminInquiriesPage() {
  return (
    <AdminShell title="Inquiries" description="Manage contact and quote leads.">
      <InquiryManager />
    </AdminShell>
  );
}
