"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { useTransition } from "./transition-provider";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  /** Fires after the transition has been handed off, e.g. to close a menu. */
  onNavigate?: () => void;
};

/**
 * Wraps next/link so navigation is routed through the curtain sequence
 * instead of swapping content immediately. Modified clicks (new tab,
 * download, external) fall through to the browser untouched.
 */
export function TransitionLink({
  href,
  onNavigate,
  onClick,
  children,
  ...rest
}: Props) {
  const { navigate } = useTransition();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;

    const external = /^([a-z]+:)?\/\//i.test(href) || href.startsWith("mailto:");
    const modified =
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0;

    if (external || modified) return;

    event.preventDefault();
    onNavigate?.();
    navigate(href);
  };

  return (
    <Link href={href} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
