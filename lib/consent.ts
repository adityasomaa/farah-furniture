/**
 * Cookie consent store.
 *
 * The choice is kept in a first-party cookie (readable by the server and by
 * middleware, and it survives a storage purge that clears localStorage) and
 * mirrored to localStorage for fast synchronous reads. Anything that depends
 * on a category subscribes to the `farah:consent` event rather than reading
 * the cookie directly, so revoking consent takes effect without a reload.
 */

export const CONSENT_COOKIE = "farah_consent";
export const CONSENT_VERSION = 1;
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 180; // 180 days

export type Category = "necessary" | "analytics" | "preferences" | "marketing";

export type Consent = {
  v: number;
  necessary: true;
  analytics: boolean;
  preferences: boolean;
  marketing: boolean;
  ts: number;
};

export const ALL_ON: Consent = {
  v: CONSENT_VERSION,
  necessary: true,
  analytics: true,
  preferences: true,
  marketing: true,
  ts: 0,
};

export const ALL_OFF: Consent = {
  v: CONSENT_VERSION,
  necessary: true,
  analytics: false,
  preferences: false,
  marketing: false,
  ts: 0,
};

export const CATEGORIES: {
  key: Category;
  name: string;
  locked?: boolean;
  body: string;
  examples: string;
}[] = [
  {
    key: "necessary",
    name: "Strictly necessary",
    locked: true,
    body: "Keeps the site working: routing, security, and remembering this consent choice itself. These cannot be switched off.",
    examples: "farah_consent",
  },
  {
    key: "preferences",
    name: "Preferences",
    locked: false,
    body: "Remembers choices you make, such as reduced motion and which gallery filter you last used, so you do not set them again.",
    examples: "farah_prefs",
  },
  {
    key: "analytics",
    name: "Analytics",
    locked: false,
    body: "Anonymous page-level measurement so we know which projects people actually look at. No cross-site tracking, no advertising profiles.",
    examples: "Vercel Web Analytics",
  },
  {
    key: "marketing",
    name: "Marketing",
    locked: false,
    body: "Would let us measure whether a campaign brought you here. We currently run none, so leaving this off changes nothing today.",
    examples: "None active",
  },
];

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${name}=([^;]*)`),
  );
  return match ? decodeURIComponent(match[1]) : null;
}

function writeCookie(name: string, value: string, maxAge: number) {
  if (typeof document === "undefined") return;
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
}

function deleteCookie(name: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
}

function parse(raw: string | null): Consent | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Consent;
    // A version bump invalidates old choices and re-prompts.
    if (parsed.v !== CONSENT_VERSION) return null;
    return { ...ALL_OFF, ...parsed, necessary: true };
  } catch {
    return null;
  }
}

/**
 * Snapshot cache.
 *
 * `useSyncExternalStore` calls the getter on every render and compares by
 * reference, so parsing fresh each time would loop forever. We only reparse
 * when the underlying cookie string has actually changed.
 */
let cached: { raw: string | null; value: Consent | null } | undefined;

/** Returns null when the visitor has not chosen yet. */
export function getConsent(): Consent | null {
  const raw = readCookie(CONSENT_COOKIE);
  if (cached && cached.raw === raw) return cached.value;
  cached = { raw, value: parse(raw) };
  return cached.value;
}

/** Server render has no cookie access, so nothing is consented to yet. */
export function getServerConsent(): Consent | null {
  return null;
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener("farah:consent", onChange);
  return () => window.removeEventListener("farah:consent", onChange);
}

export function setConsent(next: Omit<Consent, "v" | "ts" | "necessary">) {
  const value: Consent = {
    ...next,
    necessary: true,
    v: CONSENT_VERSION,
    ts: Date.now(),
  };
  const json = JSON.stringify(value);
  writeCookie(CONSENT_COOKIE, json, CONSENT_MAX_AGE);
  cached = undefined;
  try {
    localStorage.setItem(CONSENT_COOKIE, json);
  } catch {
    /* private mode — the cookie is enough */
  }

  // Withdrawing a category must actually remove what it dropped.
  if (!value.analytics) purge(ANALYTICS_COOKIES);
  if (!value.marketing) purge(MARKETING_COOKIES);
  if (!value.preferences) purge(PREFERENCE_COOKIES);

  window.dispatchEvent(
    new CustomEvent<Consent>("farah:consent", { detail: value }),
  );
  return value;
}

export function clearConsent() {
  deleteCookie(CONSENT_COOKIE);
  cached = undefined;
  try {
    localStorage.removeItem(CONSENT_COOKIE);
  } catch {
    /* ignore */
  }
  purge([...ANALYTICS_COOKIES, ...MARKETING_COOKIES, ...PREFERENCE_COOKIES]);
  window.dispatchEvent(
    new CustomEvent<Consent | null>("farah:consent", { detail: null }),
  );
}

const ANALYTICS_COOKIES = ["_vercel_insights", "va-session", "_ga", "_gid"];
const MARKETING_COOKIES = ["_fbp", "_gcl_au"];
const PREFERENCE_COOKIES = ["farah_prefs"];

/** Best-effort removal across the current host and its parent domain. */
function purge(names: string[]) {
  if (typeof document === "undefined") return;
  const host = location.hostname;
  const parent = host.split(".").slice(-2).join(".");
  for (const name of names) {
    for (const domain of [undefined, host, `.${parent}`]) {
      document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax${
        domain ? `; Domain=${domain}` : ""
      }`;
    }
    try {
      localStorage.removeItem(name);
    } catch {
      /* ignore */
    }
  }
}

export function onConsentChange(fn: (c: Consent | null) => void) {
  const handler = (e: Event) => fn((e as CustomEvent<Consent | null>).detail);
  window.addEventListener("farah:consent", handler);
  return () => window.removeEventListener("farah:consent", handler);
}

/** Opens the preferences panel from anywhere (footer link, privacy page). */
export function openConsentPreferences() {
  window.dispatchEvent(new CustomEvent("farah:consent-open"));
}
