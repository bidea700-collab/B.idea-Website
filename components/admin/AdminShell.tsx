"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import {
  clearStoredAdminSession,
  fetchAdminProfile,
  getStoredAdminSession,
  type AdminProfile,
} from "@/lib/supabase/adminAuth";
import { isSupabaseConfigured } from "@/lib/supabase/browser";

const adminNavItems = [
  { label: "Dashboard", href: "/b-admin/dashboard" },
  { label: "Inquiries", href: "/b-admin/inquiries" },
  { label: "Bookings", href: "/b-admin/bookings" },
  { label: "Portfolio", href: "/b-admin/portfolio" },
  { label: "Services", href: "/b-admin/services" },
  { label: "Blogs", href: "/b-admin/blogs" },
  { label: "Testimonials", href: "/b-admin/testimonials" },
  { label: "Careers", href: "/b-admin/careers" },
  { label: "Settings", href: "/b-admin/settings" },
];

type AdminShellProps = {
  children: ReactNode;
  title: string;
  description?: string;
};

export function AdminShell({ children, title, description }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [status, setStatus] = useState<"checking" | "ready" | "blocked">(
    "checking",
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function checkAccess() {
      if (!isSupabaseConfigured()) {
        setMessage("Add Supabase keys in .env.local to enable admin access.");
        setStatus("blocked");
        return;
      }

      const session = getStoredAdminSession();

      if (!session) {
        router.replace("/b-admin/login");
        return;
      }

      try {
        const adminProfile = await fetchAdminProfile(session);
        setProfile(adminProfile);
        setStatus("ready");
      } catch (error) {
        clearStoredAdminSession();
        setMessage(
          error instanceof Error
            ? error.message
            : "Unable to verify admin access.",
        );
        setStatus("blocked");
      }
    }

    checkAccess();
  }, [router]);

  function handleSignOut() {
    clearStoredAdminSession();
    router.replace("/b-admin/login");
  }

  if (status === "checking") {
    return (
      <main className="grid min-h-screen place-items-center bg-[#050505] px-6 text-white">
        <p className="text-sm text-[#A7A7A7]">Checking admin access...</p>
      </main>
    );
  }

  if (status === "blocked") {
    return (
      <main className="grid min-h-screen place-items-center bg-[#050505] px-6 text-white">
        <div className="max-w-md rounded-2xl border border-white/10 bg-[#111111] p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#00D4FF]">
            Admin Access
          </p>
          <h1 className="mt-4 text-3xl font-semibold">Setup required</h1>
          <p className="mt-4 text-sm leading-7 text-[#A7A7A7]">{message}</p>
          <Link
            href="/b-admin/login"
            className="mt-7 inline-flex rounded-full bg-[#00D4FF] px-5 py-3 text-sm font-semibold text-[#050505]"
          >
            Go to Login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#050505] text-[#F5F5F5]">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-b border-white/10 bg-[#0B0B0B] px-6 py-6 lg:border-b-0 lg:border-r">
          <Link href="/" className="text-xl font-semibold text-white">
            B.Idea
          </Link>
          <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#00D4FF]">
            Admin Panel
          </p>
          <nav className="mt-8 grid gap-2 text-sm">
            {adminNavItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-4 py-3 transition ${
                    isActive
                      ? "bg-[#00D4FF] text-[#050505]"
                      : "text-[#A7A7A7] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <section className="min-w-0">
          <header className="flex flex-col gap-4 border-b border-white/10 px-6 py-6 sm:flex-row sm:items-center sm:justify-between lg:px-10">
            <div>
              <h1 className="text-3xl font-semibold text-white">{title}</h1>
              {description ? (
                <p className="mt-2 text-sm text-[#A7A7A7]">{description}</p>
              ) : null}
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right text-sm">
                <p className="font-semibold text-white">{profile?.full_name}</p>
                <p className="text-[#A7A7A7]">{profile?.role}</p>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-[#00D4FF]"
              >
                Sign Out
              </button>
            </div>
          </header>
          <div className="px-6 py-8 lg:px-10">{children}</div>
        </section>
      </div>
    </main>
  );
}
