"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { nav, site } from "@/lib/site";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";
import {
  ROUTE_COMMIT_TIMEOUT,
  type Phase,
  type Variant,
  timingFor,
} from "./transition-config";
import { TransitionCurtain } from "./transition-curtain";

type Ctx = {
  phase: Phase;
  variant: Variant;
  /** True from first paint until the intro curtain has fully cleared. */
  booting: boolean;
  /** True whenever a curtain is covering or moving. */
  busy: boolean;
  navigate: (href: string) => void;
};

const TransitionContext = createContext<Ctx | null>(null);

export function useTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) {
    throw new Error("useTransition must be used inside <TransitionProvider>");
  }
  return ctx;
}

const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Waits for a painted frame, but never longer than 120ms.
 *
 * Background tabs stop firing requestAnimationFrame entirely. Without the
 * timeout, opening the site in a background tab would leave the curtain
 * covering a locked document until the tab was focused.
 */
const nextFrame = () =>
  new Promise<void>((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    requestAnimationFrame(() => requestAnimationFrame(finish));
    setTimeout(finish, 120);
  });

function normalise(href: string) {
  const path = href.split("#")[0]?.split("?")[0] ?? "/";
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path || "/";
}

function labelFor(href: string) {
  const match = nav.find((item) => item.href === normalise(href));
  return {
    label: match?.label ?? site.name,
    index: match?.index ?? "—",
  };
}

/**
 * The curtain holds at most one lock at a time. Going through the counter
 * means the mobile menu closing mid-transition cannot unfreeze the page
 * while the curtain still needs it held.
 */
function useCurtainLock() {
  const held = useRef(false);
  return useCallback((locked: boolean) => {
    if (locked === held.current) return;
    held.current = locked;
    if (locked) lockScroll();
    else unlockScroll();
  }, []);
}

export function TransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [phase, setPhase] = useState<Phase>("intro");
  const [variant, setVariant] = useState<Variant>("home");
  const [meta, setMeta] = useState(() => labelFor("/"));

  const setLock = useCurtainLock();
  const runningRef = useRef(false);
  const targetRef = useRef<string | null>(null);
  const resolveRef = useRef<(() => void) | null>(null);
  const lastPathRef = useRef(pathname);

  /* ----------------------------------------------------------------
     Route-commit signal. `navigate` parks here until Next has actually
     rendered the destination, so content only ever changes while the
     curtain is fully closed.
  ---------------------------------------------------------------- */
  useEffect(() => {
    const target = targetRef.current;
    if (target && normalise(pathname) === normalise(target)) {
      targetRef.current = null;
      const resolve = resolveRef.current;
      resolveRef.current = null;
      resolve?.();
    }
    lastPathRef.current = pathname;
  }, [pathname]);

  const waitForRoute = useCallback((href: string) => {
    if (normalise(window.location.pathname) === normalise(href)) {
      return Promise.resolve();
    }
    targetRef.current = href;
    return Promise.race([
      new Promise<void>((resolve) => {
        resolveRef.current = resolve;
      }),
      sleep(ROUTE_COMMIT_TIMEOUT),
    ]).then(() => {
      targetRef.current = null;
      resolveRef.current = null;
    });
  }, []);

  /* ----------------------------------------------------------------
     Intro: the curtain is already painted by the server, so there is no
     flash of unstyled content. Play it out, then release the page.
  ---------------------------------------------------------------- */
  useEffect(() => {
    let cancelled = false;
    const t = timingFor("home", true);

    setLock(true);

    (async () => {
      await nextFrame();
      await sleep(t.hold);
      if (cancelled) return;
      setPhase("opening");
      await sleep(t.open + t.slat * 2);
      if (cancelled) return;
      setPhase("idle");
      setLock(false);
      window.dispatchEvent(new CustomEvent("farah:revealed"));
    })();

    return () => {
      cancelled = true;
      setLock(false);
    };
    // Intentionally runs once, on first mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ----------------------------------------------------------------
     The sequence. Nothing here is allowed to overlap: the content swap
     and the scroll reset both happen strictly between close and open.
  ---------------------------------------------------------------- */
  const navigate = useCallback(
    (href: string) => {
      const to = normalise(href);
      if (runningRef.current) return;
      if (to === normalise(window.location.pathname)) return;

      const nextVariant: Variant = to === "/" ? "home" : "route";
      const t = timingFor(nextVariant);

      runningRef.current = true;
      setVariant(nextVariant);
      setMeta(labelFor(to));
      setPhase("closing");
      setLock(true);
      window.dispatchEvent(new CustomEvent("farah:closing"));

      (async () => {
        // 1. close — curtain travels up and covers the viewport
        await sleep(t.close);
        setPhase("held");

        // 2. swap — the route commits behind the curtain
        router.push(to, { scroll: false });
        await waitForRoute(to);

        // 3. reset — jump to the top before anything is visible again
        window.scrollTo(0, 0);
        window.dispatchEvent(new CustomEvent("farah:reset-scroll"));
        await nextFrame();
        await sleep(t.hold);

        // 4. open — curtain clears, revealing the new page at the top
        setPhase("opening");
        window.dispatchEvent(new CustomEvent("farah:opening"));
        await sleep(t.open + t.slat * 2);

        setPhase("idle");
        setLock(false);
        runningRef.current = false;
        window.dispatchEvent(new CustomEvent("farah:revealed"));
      })();
    },
    [router, waitForRoute, setLock],
  );

  /* ----------------------------------------------------------------
     Back / forward. The browser commits the route before we can gate it,
     so we play the reveal half of the sequence to keep it coherent.
  ---------------------------------------------------------------- */
  useEffect(() => {
    const onPop = () => {
      if (runningRef.current) return;
      runningRef.current = true;
      const nextVariant: Variant =
        normalise(window.location.pathname) === "/" ? "home" : "route";
      const t = timingFor(nextVariant);

      setVariant(nextVariant);
      setMeta(labelFor(window.location.pathname));
      setPhase("held");
      setLock(true);

      (async () => {
        window.scrollTo(0, 0);
        window.dispatchEvent(new CustomEvent("farah:reset-scroll"));
        await nextFrame();
        await sleep(220);
        setPhase("opening");
        await sleep(t.open + t.slat * 2);
        setPhase("idle");
        setLock(false);
        runningRef.current = false;
        window.dispatchEvent(new CustomEvent("farah:revealed"));
      })();
    };

    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [setLock]);

  const value = useMemo<Ctx>(
    () => ({
      phase,
      variant,
      booting: phase === "intro" || phase === "opening",
      busy: phase !== "idle",
      navigate,
    }),
    [phase, variant, navigate],
  );

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <TransitionCurtain
        phase={phase}
        variant={variant}
        label={meta.label}
        index={meta.index}
      />
    </TransitionContext.Provider>
  );
}
