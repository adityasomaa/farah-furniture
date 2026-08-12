"use client";

import { Analytics } from "@vercel/analytics/react";
import { useConsent } from "@/lib/use-consent";

/**
 * Analytics only exists while consent for it exists.
 *
 * This is what makes the consent banner real rather than decorative: nothing
 * is loaded up front, the script mounts the moment the category is granted,
 * and it unmounts again the moment it is withdrawn.
 */
export function AnalyticsGate() {
  const consent = useConsent();
  if (!consent?.analytics) return null;
  return <Analytics />;
}
