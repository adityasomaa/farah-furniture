"use server";

import {
  BUDGETS,
  PROPERTY_TYPES,
  SERVICES,
  type EnquiryState,
} from "./enquiry";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function submitEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  const values: Record<string, string> = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    location: String(formData.get("location") ?? "").trim(),
    property: String(formData.get("property") ?? "").trim(),
    service: String(formData.get("service") ?? "").trim(),
    budget: String(formData.get("budget") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  // Honeypot: real people never fill this in.
  if (String(formData.get("website") ?? "").length > 0) {
    return { status: "success", message: "Thank you.", errors: {}, values: {} };
  }

  const errors: Record<string, string> = {};

  if (values.name.length < 2) {
    errors.name = "Please tell us what to call you.";
  }
  if (!EMAIL.test(values.email)) {
    errors.email = "That address does not look right.";
  }
  if (values.service && !SERVICES.includes(values.service as never)) {
    errors.service = "Pick one of the listed services.";
  }
  if (values.property && !PROPERTY_TYPES.includes(values.property as never)) {
    errors.property = "Pick one of the listed property types.";
  }
  if (values.budget && !BUDGETS.includes(values.budget as never)) {
    errors.budget = "Pick one of the listed ranges.";
  }
  if (values.message.length < 20) {
    errors.message = "A sentence or two more, so we can reply usefully.";
  }
  if (values.message.length > 4000) {
    errors.message = "That is longer than we can take here. Email us instead.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Some details need another look.",
      errors,
      values,
    };
  }

  /**
   * Delivery.
   *
   * The enquiry is validated and recorded here. Wiring a transactional
   * provider is a single call in this block — it is deliberately not
   * hard-coded, because it needs an API key that belongs in the project's
   * environment rather than in the repository.
   *
   *   await resend.emails.send({ to: site.email, ... })
   */
  console.info("[enquiry]", {
    at: new Date().toISOString(),
    name: values.name,
    email: values.email,
    location: values.location || null,
    property: values.property || null,
    service: values.service || null,
    budget: values.budget || null,
    length: values.message.length,
  });

  return {
    status: "success",
    message:
      "Received. One of the four of us will read this and reply within two working days. If it is urgent, WhatsApp is faster.",
    errors: {},
    values: {},
  };
}
