import type { Metadata } from "next";
import { BlogManager } from "@/components/admin/BlogManager";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Admin Blogs",
  robots: { index: false, follow: false },
};

export default function AdminBlogsPage() {
  return (
    <AdminShell title="Blogs" description="Create and manage SEO blog posts.">
      <BlogManager />
    </AdminShell>
  );
}
