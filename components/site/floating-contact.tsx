"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle, Phone, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { site, waLink } from "@/lib/site";
import { TransitionLink } from "./transition-link";

const EASE = [0.16, 1, 0.3, 1] as const;
const ICON = { size: 17, strokeWidth: 1.5 } as const;

const actions = [
  {
    key: "whatsapp",
    label: "WhatsApp us",
    hint: `${site.phone} · 24 hours`,
    href: waLink(
      "Halo Farah, saya menemukan website Anda dan ingin bertanya.",
    ),
    Icon: MessageCircle,
    external: true,
  },
  {
    key: "call",
    label: "Call the studio",
    hint: site.phone,
    href: `tel:${site.phoneHref}`,
    Icon: Phone,
    external: true,
  },
  {
    key: "email",
    label: "Email the studio",
    hint: site.email,
    href: `mailto:${site.email}`,
    Icon: Mail,
    external: true,
  },
  {
    key: "brief",
    label: "Send a brief",
    hint: "Full enquiry form",
    href: "/contact",
    Icon: ArrowUpRight,
    external: false,
  },
];

export function FloatingContact() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setMounted(true);
    window.addEventListener("farah:revealed", show, { once: true });
    const timer = setTimeout(show, 4200);
    return () => {
      window.removeEventListener("farah:revealed", show);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.button
            key="scrim"
            type="button"
            aria-label="Close contact menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-105 bg-ink/25 backdrop-blur-[2px]"
          />
        )}
      </AnimatePresence>

      <div className="fixed right-4 bottom-4 z-110 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
        <AnimatePresence>
          {open &&
            actions.map((action, i) => {
              const inner = (
                <>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-bone/10 text-bone transition-colors duration-300 group-hover:bg-ember group-hover:text-bone">
                    <action.Icon {...ICON} aria-hidden />
                  </span>
                  <span className="min-w-0 text-left">
                    <span className="block text-[0.8125rem] leading-tight text-bone">
                      {action.label}
                    </span>
                    <span className="block truncate font-mono text-[0.625rem] text-bone/50">
                      {action.hint}
                    </span>
                  </span>
                </>
              );

              const className =
                "group flex w-[15.5rem] items-center gap-3 rounded-full border border-bone/12 bg-ink py-2 pr-5 pl-2 shadow-[0_16px_40px_-18px_oklch(0.19_0.011_62/0.7)] transition-transform duration-300 hover:-translate-y-px active:scale-[0.98]";

              return (
                <motion.div
                  key={action.key}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    y: 10,
                    scale: 0.97,
                    transition: {
                      duration: 0.22,
                      delay: (actions.length - 1 - i) * 0.035,
                    },
                  }}
                  transition={{
                    duration: 0.52,
                    ease: EASE,
                    delay: i * 0.055,
                  }}
                >
                  {action.external ? (
                    <a
                      href={action.href}
                      className={className}
                      target={
                        action.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        action.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      onClick={() => setOpen(false)}
                    >
                      {inner}
                    </a>
                  ) : (
                    <TransitionLink
                      href={action.href}
                      className={className}
                      onNavigate={() => setOpen(false)}
                    >
                      {inner}
                    </TransitionLink>
                  )}
                </motion.div>
              );
            })}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close contact menu" : "Contact the studio"}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE }}
          className={cn(
            "relative grid h-14 w-14 place-items-center rounded-full",
            "bg-ink text-bone shadow-[0_18px_44px_-16px_oklch(0.19_0.011_62/0.75)]",
            "transition-colors duration-300 hover:bg-ember active:scale-95",
          )}
        >
          {/* Perpetual pulse, paused while the menu is open. */}
          {!open && (
            <span
              aria-hidden
              className="absolute inset-0 animate-ping rounded-full bg-ink/25 [animation-duration:2.8s]"
            />
          )}
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative grid place-items-center"
          >
            {open ? (
              <Plus size={22} strokeWidth={1.5} aria-hidden />
            ) : (
              <MessageCircle size={21} strokeWidth={1.5} aria-hidden />
            )}
          </motion.span>
        </motion.button>
      </div>
    </>
  );
}
