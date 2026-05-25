"use client";

import Link from "next/link";
import { ComponentPropsWithoutRef } from "react";
import { trackEvent } from "@/lib/analytics/events";

type TrackedLinkProps = ComponentPropsWithoutRef<typeof Link> & {
  eventName: string;
  eventParams?: Record<string, unknown>;
};

export function TrackedLink({
  eventName,
  eventParams,
  onClick,
  ...props
}: TrackedLinkProps) {
  return (
    <Link
      {...props}
      onClick={(event) => {
        trackEvent(eventName, eventParams);
        onClick?.(event);
      }}
    />
  );
}
