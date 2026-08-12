"use client";

import { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { toast } from "@/lib/toast-manager";

// Floating sparkle particles configuration
const SPARKLE_COUNT = 8;
const sparkles = Array.from({ length: SPARKLE_COUNT }).map((_, i) => {
  const angle = (i / SPARKLE_COUNT) * 360;
  const radius = 28 + (i % 2) * 10; // Alternating burst distance
  const radian = (angle * Math.PI) / 180;
  return {
    id: i,
    x: Math.cos(radian) * radius,
    y: Math.sin(radian) * radius,
    scale: 0.6 + (i % 3) * 0.2,
    rotate: (i * 45) % 180,
  };
});

export function CopyButton({
  value,
  label = "Copy",
}: {
  value: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!value) {
      toast.create({
        title: "Nothing to copy",
        description: "Generate or enter some text first.",
        type: "info",
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);

      toast.create({
        title: "Copied to clipboard",
        type: "success",
      });

      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.create({
        title: "Copy failed",
        description: "Your browser blocked clipboard access.",
        type: "error",
      });
    }
  }

  return (
    <motion.div
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="relative inline-block"
    >
      {/* Particle Explosions / Sparkle Burst */}
      <AnimatePresence>
        {copied && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {sparkles.map((sparkle) => (
              <motion.div
                key={sparkle.id}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                animate={{
                  x: sparkle.x,
                  y: sparkle.y,
                  opacity: [1, 1, 0],
                  scale: [0, sparkle.scale, 0],
                  rotate: sparkle.rotate + 180,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute text-emerald-400 dark:text-emerald-300"
              >
                <Sparkles className="h-3.5 w-3.5 fill-current" />
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      <Button
        type="button"
        variant="outline"
        onClick={handleCopy}
        disabled={!value}
        aria-label={`${label} to clipboard`}
        className={`relative overflow-hidden transition-all duration-300 ${
          copied
            ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/60 shadow-[0_0_15px_rgba(16,185,129,0.25)]"
            : "hover:border-neutral-300 dark:hover:border-neutral-700"
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="copied"
              initial={{ opacity: 0, y: 8, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="flex items-center gap-1.5 font-medium"
            >
              <Check className="h-4 w-4 stroke-[2.5]" />
              <span>Copied</span>
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0, y: -8, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="flex items-center gap-1.5 font-medium"
            >
              <Copy className="h-4 w-4" />
              <span>{label}</span>
            </motion.span>
          )}
        </AnimatePresence>
      </Button>
    </motion.div>
  );
}
