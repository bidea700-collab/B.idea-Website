import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { PortfolioManager } from "@/components/admin/PortfolioManager";

export const metadata: Metadata = {
  title: "Admin Portfolio",
  robots: { index: false, follow: false },
};

export default function AdminPortfolioPage() {
  return (
    <AdminShell title="Portfolio" description="Manage project showcase content.">
      <PortfolioManager />
    </AdminShell>
  );
}
