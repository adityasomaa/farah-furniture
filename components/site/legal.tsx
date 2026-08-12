"use client";

import { openConsentPreferences } from "@/lib/consent";

export function ConsentButton({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={openConsentPreferences}
      className="border-b border-ember pb-0.5 text-ink transition-colors hover:text-ember"
    >
      {children}
    </button>
  );
}
