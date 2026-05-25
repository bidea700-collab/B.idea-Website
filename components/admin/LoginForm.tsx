"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import {
  clearStoredAdminSession,
  fetchAdminProfile,
  signInAdmin,
} from "@/lib/supabase/adminAuth";
import { isSupabaseConfigured } from "@/lib/supabase/browser";

export function LoginForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (!isSupabaseConfigured()) {
      setMessage("Add Supabase URL and anon key in .env.local first.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");

    setIsSubmitting(true);

    try {
      const session = await signInAdmin(email, password);
      await fetchAdminProfile(session);
      router.replace("/b-admin/dashboard");
    } catch (error) {
      clearStoredAdminSession();
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to sign in with this account.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111111] p-8 shadow-2xl shadow-cyan-500/10"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#00D4FF]">
        B.Idea Admin
      </p>
      <h1 className="mt-4 text-3xl font-semibold text-white">Sign in</h1>
      <p className="mt-3 text-sm leading-7 text-[#A7A7A7]">
        Use a Supabase Auth user connected to an active admin or editor profile.
      </p>

      <div className="mt-7 grid gap-5">
        <label className="block text-sm font-medium text-[#DCDCDC]">
          Email
          <input
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00D4FF]"
          />
        </label>
        <label className="block text-sm font-medium text-[#DCDCDC]">
          Password
          <input
            name="password"
            type="password"
            required
            className="mt-2 w-full rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00D4FF]"
          />
        </label>
      </div>

      {message ? (
        <p className="mt-5 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
          {message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-7 w-full rounded-full bg-[#00D4FF] px-6 py-3 text-sm font-semibold text-[#050505] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
