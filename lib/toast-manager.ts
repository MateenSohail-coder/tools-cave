"use client"

import { createToastManager } from "@/components/ui/toast"

// Shared singleton so the Toaster provider and any widget use the SAME
// toast manager instance (required by @base-ui/react toast).
export const toastManager = createToastManager()

// Small ergonomic facade over Base UI's ToastManager (.add()).
export const toast = {
  create(options: Parameters<typeof toastManager.add>[0]) {
    toastManager.add(options)
  },
}