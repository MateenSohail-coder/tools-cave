"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { LoadingOverlay } from "./layout/loader";

type NavigateOptions = {
  replace?: boolean;
};

type PageTransitionContextValue = {
  /**
   * Starts a page transition. Returns `true` when the transition was started
   * (the caller must then cancel the default anchor behavior), `false`
   * otherwise (the caller should let the browser/next/link handle it).
   */
  navigate: (href: string, options?: NavigateOptions) => boolean;
  isTransitioning: boolean;
};

const PageTransitionContext = createContext<PageTransitionContextValue | null>(
  null,
);

export function usePageTransition() {
  const context = useContext(PageTransitionContext);
  if (!context) {
    throw new Error("usePageTransition must be used within <PageTransition>");
  }
  return context;
}

// If the client-side navigation has not committed within this window, the
// overlay is released and a full navigation is forced so the user always
// reaches the target page (avoids the "stuck on the loader forever" state).
const NAVIGATION_WATCHDOG_MS = 6000;

export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);

  const transitioningRef = useRef(false);
  const coveredRef = useRef(false);
  const navGenRef = useRef(0);
  const prevPathnameRef = useRef(pathname);
  const watchdogRef = useRef<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const clearWatchdog = useCallback(() => {
    if (watchdogRef.current !== null) {
      window.clearTimeout(watchdogRef.current);
      watchdogRef.current = null;
    }
  }, []);

  // Safely reset overlay clip-path state
  const resetOverlay = useCallback(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    gsap.killTweensOf(overlay);

    // Initial state: Tiny circle in top-right corner (100% 0%), hidden
    gsap.set(overlay, {
      clipPath: "circle(0% at 100% 0%)",
      visibility: "hidden",
    });

    clearWatchdog();
    transitioningRef.current = false;
    coveredRef.current = false;
    setIsTransitioning(false);
  }, [clearWatchdog]);

  useEffect(() => {
    resetOverlay();
    return () => clearWatchdog();
  }, [resetOverlay, clearWatchdog]);

  // REVEAL PHASE: Circle shrinks towards Bottom-Left (0% 100%) once the
  // navigation commits (pathname changes) or falls back to a full navigation.
  useEffect(() => {
    const changed = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (!changed || !coveredRef.current) return;

    const overlay = overlayRef.current;
    if (!overlay) return;

    // Navigation committed: cancel the watchdog and uncover.
    clearWatchdog();

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      resetOverlay();
      return;
    }

    const gen = navGenRef.current;
    gsap.to(overlay, {
      clipPath: "circle(0% at 0% 100%)",
      duration: 0.6,
      ease: "power2.inOut",
      onComplete: () => {
        if (gen === navGenRef.current) resetOverlay();
      },
    });
  }, [pathname, resetOverlay, clearWatchdog]);

  // COVER PHASE: Circle expands from Top-Right (100% 0%), then navigate.
  const navigate = useCallback(
    (href: string, options?: NavigateOptions): boolean => {
      const overlay = overlayRef.current;
      if (!overlay) return false;

      // A transition is already running: cancel it and retarget this
      // navigation to the newest link (the generation counter guarantees a
      // stale cover/onComplete can never push an outdated route).
      const gen = ++navGenRef.current;

      gsap.killTweensOf(overlay);
      clearWatchdog();

      transitioningRef.current = true;
      coveredRef.current = false;
      setIsTransitioning(true);

      const finish = () => {
        if (gen !== navGenRef.current) return;
        coveredRef.current = true;

        if (options?.replace) {
          router.replace(href);
        } else {
          router.push(href);
        }

        // If the pathname has not changed after the watchdog window, force a
        // full navigation so the user is never left stuck on the overlay.
        watchdogRef.current = window.setTimeout(() => {
          if (transitioningRef.current) {
            window.location.assign(href);
          }
        }, NAVIGATION_WATCHDOG_MS);
      };

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduceMotion) {
        finish();
        return true;
      }

      const coverTL = gsap.timeline({ onComplete: finish });

      // Start small circle at top-right
      coverTL.set(overlay, {
        visibility: "visible",
        clipPath: "circle(0% at 100% 0%)",
      });

      // Expand circle to 150% radius to guarantee covering widescreen aspect ratios
      coverTL.to(overlay, {
        clipPath: "circle(150% at 100% 0%)",
        duration: 0.55,
        ease: "power2.inOut",
      });

      return true;
    },
    [router, clearWatchdog],
  );

  const value = useMemo(
    () => ({ navigate, isTransitioning }),
    [navigate, isTransitioning],
  );

  return (
    <>
      {/* Circle Clip-Path Overlay. visibility:hidden is inline so the overlay
          is never painted before hydration / before the cover animation. */}
      <div
        ref={overlayRef}
        aria-hidden
        style={{ visibility: "hidden" }}
        className="pointer-events-none fixed inset-0 z-[100] h-screen w-screen bg-[#533afd] shadow-2xl flex items-center justify-center will-change-[clip-path]"
      >
        <LoadingOverlay isLoading={true} />
      </div>

      <PageTransitionContext.Provider value={value}>
        {children}
      </PageTransitionContext.Provider>
    </>
  );
}

type TransitionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  replace?: boolean;
};

export function TransitionLink({
  href,
  replace,
  onClick,
  target,
  children,
  ...rest
}: TransitionLinkProps) {
  const { navigate } = usePageTransition();
  const currentPathname = usePathname();
  const router = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (target === "_blank") return;

    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const targetUrl = new URL(href, window.location.href);

    if (targetUrl.origin !== window.location.origin) return;

    const isSamePage =
      targetUrl.pathname === currentPathname &&
      targetUrl.search === window.location.search;

    if (isSamePage) {
      event.preventDefault();
      return;
    }

    // Never trigger animation when navigating TO homepage "/"
    const isGoingToHome = targetUrl.pathname === "/";

    if (isGoingToHome) {
      event.preventDefault();
      if (replace) {
        router.replace(href);
      } else {
        router.push(href);
      }
      return;
    }

    // Trigger transition for "/" -> "/tool" or "/tool1" -> "/tool2".
    // Only cancel the default anchor behavior when a transition was actually
    // started; otherwise the native next/link client navigation handles it,
    // so a click can never be silently swallowed.
    const started = navigate(href, { replace });
    if (started) event.preventDefault();
  };

  return (
    <Link href={href} onClick={handleClick} target={target} {...rest}>
      {children}
    </Link>
  );
}

export default TransitionLink;
