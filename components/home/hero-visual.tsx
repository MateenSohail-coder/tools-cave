"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Braces,
  Check,
  Code2,
  Download,
  Grid2X2,
  Regex,
  Search,
  Settings,
  Sparkles,
  TextCursorInput,
  WandSparkles,
  Wrench,
  Zap,
} from "lucide-react";
import { Logo } from "../layout/logo";

const CHIPS = [
  {
    icon: Grid2X2,
    label: "QR Code",
    x: "3%",
    y: "9%",
    delay: 0,
    color: "blue",
  },
  {
    icon: Download,
    label: "Compress",
    x: "73%",
    y: "10%",
    delay: 0.5,
    color: "blue",
  },
  {
    icon: TextCursorInput,
    label: "Slugify",
    x: "1%",
    y: "47%",
    delay: 0.3,
    color: "purple",
  },
  {
    icon: Braces,
    label: "JSON",
    x: "82%",
    y: "47%",
    delay: 0.8,
    color: "purple",
  },
  {
    icon: Regex,
    label: "Regex",
    x: "7%",
    y: "79%",
    delay: 1,
    color: "blue",
  },
  {
    icon: WandSparkles,
    label: "Clean up",
    x: "70%",
    y: "79%",
    delay: 1.3,
    color: "purple",
  },
];

function getChipColors(color: string) {
  if (color === "blue") {
    return {
      iconBg: "bg-[#eef3ff]",
      iconColor: "text-[#3267e8]",
    };
  }

  return {
    iconBg: "bg-[#f1efff]",
    iconColor: "text-[#6345df]",
  };
}

export function HeroVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="relative hidden h-[500px] w-full select-none lg:block"
      aria-hidden="true"
    >
      {/* =========================================================
          SOFT BACKGROUND LIGHT
          No rings / no center borders
      ========================================================= */}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: 1,
          scale: reduceMotion ? 1 : [1, 1.025, 1],
        }}
        transition={{
          opacity: {
            duration: 0.8,
          },
          scale: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="absolute left-1/2 top-1/2 size-[390px] -translate-x-1/2 -translate-y-1/2"
      />

      {/* =========================================================
          CENTER TOOLBOX WINDOW
      ========================================================= */}
      <motion.div
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 22,
          scale: 0.97,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.75,
          ease: [0.22, 1, 0.36, 1],
          delay: 0.2,
        }}
        whileHover={
          reduceMotion
            ? undefined
            : {
                y: -3,
              }
        }
        className="absolute left-1/2 top-1/2 z-20 w-[360px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border border-[#e7e8ef] bg-white shadow-[0_24px_60px_rgba(28,34,60,0.14)]"
      >
        {/* Browser bar */}

        <div className="flex h-10 items-center gap-1.5 bg-[#4F3BFE] px-4">
          <span className="size-2.5 rounded-full bg-[#ff5555]" />
          <span className="size-2.5 rounded-full bg-[#ffbf2f]" />
          <span className="size-2.5 rounded-full bg-[#29c76f]" />
        </div>

        <div className="px-5 pb-5 pt-5">
          {/* Brand */}

          <div className="flex items-center gap-4">
            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : {
                      rotate: [0, -3, 3, 0],
                    }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative flex size-[62px] shrink-0 items-center justify-center rounded-full "
            >
              {/* <Wrench className="size-8 text-white" strokeWidth={2.2} /> */}
              <Logo iconClassName="size-20" />
            </motion.div>

            <div>
              <h2 className="text-[27px] font-bold leading-none tracking-[-1.2px] text-[#18243d]">
                ToolsCave
              </h2>

              <p className="mt-1.5 text-[13px] font-medium leading-[18px] text-[#69738a]">
                Everything you need,
                <br />
                <span className="font-bold text-[#4934d9]">online.</span>
              </p>
            </div>
          </div>

          {/* Search */}

          <div className="mt-4 flex h-[46px] items-center rounded-full border border-[#e0e3eb] bg-white px-3.5 shadow-[0_3px_12px_rgba(25,30,55,0.04)]">
            <Search className="size-[18px] text-[#667087]" />

            <span className="ml-2.5 flex-1 text-[13px] font-medium text-[#7a8397]">
              Search tools...
            </span>

            <div className="flex size-8 items-center justify-center rounded-full bg-[#4F3BFE]">
              <ArrowRight className="size-3.5 text-white" />
            </div>
          </div>

          {/* Stats */}

          <div className="mt-3.5 grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-[#f1efff] px-2.5 py-2.5">
              <Grid2X2 className="size-[17px] text-[#4934d9]" />

              <div className="mt-1.5 text-[12px] font-bold text-[#18243d]">
                100+
              </div>

              <div className="text-[9px] font-medium text-[#69738a]">Tools</div>
            </div>

            <div className="rounded-lg bg-[#f6f7fa] px-2.5 py-2.5">
              <Zap className="size-[17px] text-[#eea000]" />

              <div className="mt-1.5 text-[12px] font-bold text-[#18243d]">
                Fast
              </div>

              <div className="text-[9px] font-medium text-[#69738a]">
                Results
              </div>
            </div>

            <div className="rounded-lg bg-[#f6f7fa] px-2.5 py-2.5">
              <div className="flex size-[17px] items-center justify-center rounded-full bg-[#21a55b]">
                <Check className="size-2.5 text-white" strokeWidth={3} />
              </div>

              <div className="mt-1.5 text-[12px] font-bold text-[#18243d]">
                Free
              </div>

              <div className="text-[9px] font-medium text-[#69738a]">
                Always
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      {/* =========================================================
          FLOATING TOOL CHIPS
      ========================================================= */}

      {CHIPS.map(({ icon: Icon, label, x, y, delay, color }) => {
        const colors = getChipColors(color);

        return (
          <motion.div
            key={label}
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 15,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: reduceMotion ? 0 : [0, -6, 0],
              scale: 1,
            }}
            transition={{
              opacity: {
                duration: 0.55,
                delay,
              },
              scale: {
                duration: 0.55,
                delay,
              },
              y: {
                duration: 4.5 + delay,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
                delay,
              },
            }}
            whileHover={
              reduceMotion
                ? undefined
                : {
                    scale: 1.045,
                    y: -2,
                  }
            }
            className="absolute z-30 flex items-center gap-2.5 rounded-full border border-[#e6e8ef] bg-white px-3 py-2.5 shadow-[0_12px_28px_rgba(25,30,55,0.1)]"
            style={{
              left: x,
              top: y,
            }}
          >
            <span
              className={`flex size-8 shrink-0 items-center justify-center rounded-full ${colors.iconBg} ${colors.iconColor}`}
            >
              <Icon className="size-[15px]" strokeWidth={2.2} />
            </span>

            <span className="whitespace-nowrap text-[12px] font-semibold text-[#27324a]">
              {label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}
