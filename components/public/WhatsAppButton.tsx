"use client";

import { trackEvent } from "@/lib/analytics/events";

export function WhatsAppButton() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  if (!number || number.includes("your-whatsapp")) {
    return null;
  }

  const cleanNumber = number.replace(/\D/g, "");
  const href = `https://wa.me/${cleanNumber}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackEvent("whatsapp_button_clicked")}
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-sm font-bold text-[#050505] shadow-2xl shadow-emerald-500/25 transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#050505]"
      aria-label="Contact B.Idea on WhatsApp"
    >
      WA
    </a>
  );
}
