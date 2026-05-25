"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, parameters = {}) {
  if (typeof window === "undefined") {
    return;
  }

  window.gtag?.("event", eventName, parameters);
  window.fbq?.("trackCustom", eventName, parameters);
}
