import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

// Replace with your actual Logo component import
import { Logo } from "./logo";

interface LoadingOverlayProps {
  isLoading: boolean;
  onComplete?: () => void;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  isLoading,
  onComplete,
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoWrapperRef = useRef<HTMLDivElement>(null);
  const pulseTlRef = useRef<gsap.core.Timeline | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Initial State setup
      gsap.set(overlayRef.current, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        pointerEvents: "all",
      });

      // 2. Endless Looping Loader Animation (Pulse + Glow/Scale)
      pulseTlRef.current = gsap
        .timeline({ repeat: -1, yoyo: true })
        .to(logoWrapperRef.current, {
          scale: 1.08,
          duration: 0.8,
          ease: "power1.inOut",
        });
    }, overlayRef);

    return () => ctx.revert();
  }, []);

  // Handle Exit Transition when isLoading changes to false
  useLayoutEffect(() => {
    if (!isLoading) {
      const exitCtx = gsap.context(() => {
        const exitTl = gsap.timeline({
          onComplete: () => {
            // Stop background loops and trigger callback
            pulseTlRef.current?.kill();
            if (onComplete) onComplete();
          },
        });

        // Step A: Crisp pop on logo before exit
        exitTl.to(logoWrapperRef.current, {
          scale: 1.15,
          duration: 0.2,
          ease: "back.out(2)",
        });

        // Step B: Smooth reveal exit using clip-path wipe
        exitTl.to(overlayRef.current, {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          duration: 0.8,
          ease: "power4.inOut",
        });

        // Step C: Disable interactions
        exitTl.set(overlayRef.current, { pointerEvents: "none" });
      }, overlayRef);

      return () => exitCtx.revert();
    }
  }, [isLoading, onComplete]);

  return (
    <div
      ref={overlayRef}
      aria-hidden={!isLoading}
      className="fixed inset-0 z-[100] h-screen w-screen bg-[#533afd] shadow-2xl flex items-center justify-center will-change-[clip-path] pointer-events-auto"
    >
      <div
        ref={logoWrapperRef}
        className="bg-white py-2 px-6 rounded-full overflow-hidden shadow-lg flex items-center justify-center will-change-transform"
      >
        <Logo showName showversion={false} iconClassName="size-15" />
      </div>
    </div>
  );
};
