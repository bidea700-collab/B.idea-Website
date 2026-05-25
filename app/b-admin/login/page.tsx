import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#050505] px-6 py-12 text-white">
      <LoginForm />
    </main>
  );
}
