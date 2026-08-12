export type EnquiryState = {
  status: "idle" | "success" | "error";
  message: string;
  /** Field-level messages, keyed by input name. */
  errors: Record<string, string>;
  /** Echoed back so the form can repopulate after a failed submit. */
  values: Record<string, string>;
};

export const EMPTY_STATE: EnquiryState = {
  status: "idle",
  message: "",
  errors: {},
  values: {},
};

export const BUDGETS = [
  "Under Rp 50 million",
  "Rp 50–150 million",
  "Rp 150–400 million",
  "Above Rp 400 million",
  "Not sure yet",
] as const;

/** Mirrors the four engagements in lib/site.ts. */
export const SERVICES = [
  "Design Only",
  "Design & Build",
  "Custom Furniture",
  "Consultation",
] as const;

/** Mirrors the project categories, plus the ones we get asked about. */
export const PROPERTY_TYPES = [
  "House",
  "Apartment",
  "Villa",
  "Hospitality",
  "Commercial",
  "Other",
] as const;
