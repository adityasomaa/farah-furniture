"use client";

import { useSyncExternalStore } from "react";
import {
  getConsent,
  getServerConsent,
  subscribeConsent,
  type Consent,
} from "./consent";

/**
 * Subscribes to the consent cookie as an external store.
 *
 * This is the right primitive for the job: the cookie lives outside React,
 * the server snapshot is honestly "nothing consented", and hydration is
 * handled by React rather than by an effect that flips state after paint.
 */
export function useConsent(): Consent | null {
  return useSyncExternalStore(subscribeConsent, getConsent, getServerConsent);
}
