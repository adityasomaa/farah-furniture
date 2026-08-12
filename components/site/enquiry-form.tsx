"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, TriangleAlert } from "lucide-react";
import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils";
import { submitEnquiry } from "@/app/contact/actions";
import {
  BUDGETS,
  EMPTY_STATE,
  PROPERTY_TYPES,
  SERVICES,
} from "@/app/contact/enquiry";

const EASE = [0.16, 1, 0.3, 1] as const;

const field =
  "h-12 w-full rounded-none border-0 border-b border-rule-dim bg-transparent px-0 text-[0.9375rem] text-ink placeholder:text-ash-dim transition-colors duration-300 focus:border-ink focus:outline-none";

function Label({
  htmlFor,
  children,
  optional,
}: {
  htmlFor: string;
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="eyebrow flex items-center gap-2">
      {children}
      {optional && (
        <span className="text-[0.5625rem] text-ash-dim normal-case">
          optional
        </span>
      )}
    </label>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="flex items-center gap-1.5 text-[0.75rem] text-ember"
        >
          <TriangleAlert size={13} strokeWidth={1.5} aria-hidden />
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "group inline-flex h-13 min-h-12 items-center gap-3 rounded-full px-8 text-sm transition-all duration-300",
        pending
          ? "cursor-wait bg-ink/55 text-bone"
          : "bg-ink text-bone hover:-translate-y-px active:scale-[0.98]",
      )}
    >
      {pending ? (
        <>
          <span
            aria-hidden
            className="h-3.5 w-3.5 animate-spin rounded-full border border-bone/30 border-t-bone"
          />
          Sending
        </>
      ) : (
        "Send the brief"
      )}
    </button>
  );
}

export function EnquiryForm() {
  const [state, action] = useActionState(submitEnquiry, EMPTY_STATE);
  const formRef = useRef<HTMLFormElement>(null);
  const firstErrorRef = useRef<string | null>(null);

  /* Move focus to the first field that failed, so keyboard and screen
     reader users are not left hunting for the problem. */
  useEffect(() => {
    if (state.status !== "error") return;
    const first = Object.keys(state.errors)[0];
    if (!first || firstErrorRef.current === `${first}-${state.message}`) return;
    firstErrorRef.current = `${first}-${state.message}`;
    formRef.current
      ?.querySelector<HTMLElement>(`[name="${first}"]`)
      ?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        role="status"
        className="border-y border-rule py-16 text-center"
      >
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ember/12 text-ember">
          <Check size={24} strokeWidth={1.5} aria-hidden />
        </span>
        <h3 className="display mt-7 text-[clamp(1.75rem,4vw,2.5rem)] text-ink">
          That is with us
        </h3>
        <p className="measure mx-auto mt-4 text-[0.9375rem] leading-relaxed text-ash">
          {state.message}
        </p>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} action={action} noValidate className="grid gap-9">
      {/* Honeypot — visually and semantically hidden from real users. */}
      <div aria-hidden className="sr-only">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <AnimatePresence>
        {state.status === "error" && state.message && (
          <motion.p
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: EASE }}
            className="flex items-center gap-2 border-l-0 bg-ember-wash px-4 py-3 text-[0.875rem] text-ember"
          >
            <TriangleAlert size={15} strokeWidth={1.5} aria-hidden />
            {state.message}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="grid gap-9 sm:grid-cols-2 sm:gap-x-10">
        <div className="grid gap-2">
          <Label htmlFor="name">Your name</Label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            defaultValue={state.values.name}
            aria-invalid={Boolean(state.errors.name)}
            aria-describedby={state.errors.name ? "name-error" : undefined}
            className={cn(field, state.errors.name && "border-ember")}
            placeholder="Beatriz Salgueiro"
          />
          <FieldError id="name-error" message={state.errors.name} />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            defaultValue={state.values.email}
            aria-invalid={Boolean(state.errors.email)}
            aria-describedby={state.errors.email ? "email-error" : undefined}
            className={cn(field, state.errors.email && "border-ember")}
            placeholder="you@company.com"
          />
          <FieldError id="email-error" message={state.errors.email} />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="location" optional>
            Where is the project?
          </Label>
          <input
            id="location"
            name="location"
            defaultValue={state.values.location}
            className={field}
            placeholder="Bintaro, Tangerang Selatan"
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="service" optional>
            Service
          </Label>
          <select
            id="service"
            name="service"
            defaultValue={state.values.service ?? ""}
            className={cn(field, "cursor-pointer")}
          >
            <option value="">Not sure yet</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <FieldError id="service-error" message={state.errors.service} />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="property" optional>
            Property type
          </Label>
          <select
            id="property"
            name="property"
            defaultValue={state.values.property ?? ""}
            className={cn(field, "cursor-pointer")}
          >
            <option value="">Not sure yet</option>
            {PROPERTY_TYPES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <FieldError id="property-error" message={state.errors.property} />
        </div>
      </div>

      <fieldset className="grid gap-4">
        <legend className="eyebrow mb-1">Budget range (optional)</legend>
        <div className="flex flex-wrap gap-2.5">
          {BUDGETS.map((b) => (
            <label
              key={b}
              className="group cursor-pointer rounded-full border border-rule-dim px-4 py-2.5 text-[0.8125rem] text-ash transition-all duration-300 hover:border-ink hover:text-ink has-checked:border-ink has-checked:bg-ink has-checked:text-bone"
            >
              <input
                type="radio"
                name="budget"
                value={b}
                defaultChecked={state.values.budget === b}
                className="sr-only"
              />
              {b}
            </label>
          ))}
        </div>
        <FieldError id="budget-error" message={state.errors.budget} />
      </fieldset>

      <div className="grid gap-2">
        <Label htmlFor="message">Tell us about the space</Label>
        <textarea
          id="message"
          name="message"
          rows={5}
          defaultValue={state.values.message}
          aria-invalid={Boolean(state.errors.message)}
          aria-describedby={
            state.errors.message ? "message-error" : "message-hint"
          }
          className={cn(
            field,
            "h-auto resize-y py-3 leading-relaxed",
            state.errors.message && "border-ember",
          )}
          placeholder="Size, how many people live there, what is not working, and roughly when you want to start. Two paragraphs is plenty."
        />
        <FieldError id="message-error" message={state.errors.message} />
        {!state.errors.message && (
          <p id="message-hint" className="text-[0.75rem] text-ash-dim">
            We read every one of these. Twenty words minimum, and nothing is
            forwarded to a sales inbox.
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-2">
        <Submit />
        <p className="text-[0.75rem] text-ash-dim">
          Your details are used to answer this enquiry and nothing else.
        </p>
      </div>
    </form>
  );
}
