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
import { Logo } from "./layout/logo";
import { LoadingOverlay } from "./layout/loader";

type NavigateOptions = {
  replace?: boolean;
};

type PageTransitionContextValue = {
  navigate: (href: string, options?: NavigateOptions) => Promise<void>;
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

export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);

  const isCoveredRef = useRef(false);
  const transitioningRef = useRef(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Safely reset overlay clip-path state
  const resetOverlay = useCallback(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    gsap.killTweensOf(overlay);

    // Initial state: Tiny circle in top-right corner (100% 0%)
    gsap.set(overlay, {
      clipPath: "circle(0% at 100% 0%)",
      visibility: "hidden",
    });

    transitioningRef.current = false;
    isCoveredRef.current = false;
    setIsTransitioning(false);
  }, []);

  useEffect(() => {
    resetOverlay();
    return () => resetOverlay();
  }, [resetOverlay]);

  // REVEAL PHASE: Circle shrinks towards Bottom-Left (0% 100%)
  useEffect(() => {
    if (!isCoveredRef.current) return;

    const overlay = overlayRef.current;
    if (!overlay) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      resetOverlay();
      return;
    }

    gsap.to(overlay, {
      clipPath: "circle(0% at 0% 100%)",
      duration: 0.6,
      ease: "power2.inOut",
      onComplete: () => {
        resetOverlay();
      },
    });
  }, [pathname, resetOverlay]);

  // COVER PHASE: Circle expands from Top-Right (100% 0%)
  const navigate = useCallback(
    async (href: string, options?: NavigateOptions) => {
      const overlay = overlayRef.current;
      if (!overlay || transitioningRef.current) return;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      transitioningRef.current = true;
      setIsTransitioning(true);

      gsap.killTweensOf(overlay);

      if (reduceMotion) {
        isCoveredRef.current = true;
        if (options?.replace) router.replace(href);
        else router.push(href);
        return;
      }

      const coverTL = gsap.timeline();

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

      await coverTL;

      isCoveredRef.current = true;

      if (options?.replace) {
        router.replace(href);
      } else {
        router.push(href);
      }

      setTimeout(() => {
        if (isCoveredRef.current && transitioningRef.current) {
          resetOverlay();
        }
      }, 3500);
    },
    [router, resetOverlay],
  );

  const value = useMemo(
    () => ({ navigate, isTransitioning }),
    [navigate, isTransitioning],
  );

  return (
    <>
      {/* Circle Clip-Path Overlay */}
      <div
        ref={overlayRef}
        aria-hidden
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

    // Trigger transition for "/" -> "/tool" or "/tool1" -> "/tool2"
    event.preventDefault();
    void navigate(href, { replace });
  };

  return (
    <Link href={href} onClick={handleClick} target={target} {...rest}>
      {children}
    </Link>
  );
}

export default TransitionLink;
