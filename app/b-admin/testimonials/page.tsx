import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { TestimonialsManager } from "@/components/admin/TestimonialsManager";

export const metadata: Metadata = {
  title: "Admin Testimonials",
  robots: { index: false, follow: false },
};

export default function AdminTestimonialsPage() {
  return (
    <AdminShell title="Testimonials" description="Manage customer proof and ratings.">
      <TestimonialsManager />
    </AdminShell>
  );
}
