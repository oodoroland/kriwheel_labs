"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/gtag";

/** Sends one analytics event when it first renders (e.g. inside a success message). */
export function TrackEvent({ name, params }: { name: string; params?: Record<string, string> }) {
  useEffect(() => {
    trackEvent(name, params);
    // Once per mount; params are static at each call site.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [name]);
  return null;
}
