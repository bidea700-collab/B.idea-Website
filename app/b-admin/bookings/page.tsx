import type { Metadata } from "next";
import { BookingManager } from "@/components/admin/BookingManager";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Admin Bookings",
  robots: { index: false, follow: false },
};

export default function AdminBookingsPage() {
  return (
    <AdminShell
      title="Bookings"
      description="Manage consultation and site visit requests."
    >
      <BookingManager />
    </AdminShell>
  );
}
