"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/events";

type PageViewEventProps = {
  eventName: string;
  parameters?: Record<string, string | number | boolean | null | undefined>;
};

export function PageViewEvent({ eventName, parameters = {} }: PageViewEventProps) {
  useEffect(() => {
    trackEvent(eventName, parameters);
  }, [eventName, parameters]);

  return null;
}
