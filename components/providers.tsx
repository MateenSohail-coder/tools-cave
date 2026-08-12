"use client"

import { Toaster } from "@/components/ui/toast"
import { toastManager } from "@/lib/toast-manager"
import { TooltipProvider } from "@/components/ui/tooltip"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <TooltipProvider>
      {children}
      <Toaster toastManager={toastManager} />
    </TooltipProvider>
  );
}