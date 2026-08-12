"use client"

import gsap from "gsap"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { BadgeCheck, Lightbulb, MailCheck, UserRoundCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "@/lib/toast-manager"
import { submitToolRequest, TOOL_TYPES } from "@/lib/form-submit"
import type { ToolRequestData } from "@/types/tool"
import Link from "@/components/page-transition"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Errors = {
  name?: string
  email?: string
  toolType?: string
  description?: string
}

const STORAGE_KEY = "toolcave-tool-requests"

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function RequestToolForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [toolType, setToolType] = useState("")
  const [description, setDescription] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const rootRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const mm = gsap.matchMedia()
    mm.add(
      {
        reduce: "(prefers-reduced-motion: reduce)",
        normal: "(prefers-reduced-motion: no-preference)",
      },
      (ctx) => {
        const q = gsap.utils.selector(root)
        const fields = q("[data-form-field]")
        const reduce = ctx.conditions?.reduce

        if (reduce) {
          gsap.set(fields, { autoAlpha: 1, y: 0 })
        } else {
          gsap.fromTo(
            fields,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.09,
              ease: "power3.out",
            },
          )
        }

        const controls = root.querySelectorAll<HTMLElement>("input, textarea")
        controls.forEach((el) => {
          const glow = (shadow: string) => {
            if (prefersReducedMotion()) {
              gsap.set(el, { boxShadow: shadow })
              return
            }
            gsap.to(el, {
              boxShadow: shadow,
              duration: 0.35,
              ease: "power2.out",
              overwrite: "auto",
            })
          }
          el.addEventListener("focusin", () => glow("0 0 0 3px rgba(127,125,252,0.22)"))
          el.addEventListener("focusout", () => glow("0 0 0 0px rgba(127,125,252,0)"))
        })
        return () => {}
      },
      root,
    )

    return () => mm.revert()
  }, [])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || !submitted || !successRef.current) return

    const reduce = prefersReducedMotion()
    gsap.fromTo(
      successRef.current,
      { autoAlpha: 0, y: 24, scale: 0.96 },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: reduce ? 0 : 0.6,
        ease: "back.out(1.5)",
      },
    )
  }, [submitted])

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    root.querySelectorAll<HTMLElement>("[data-form-error]").forEach((el) => {
      if (el.dataset.shaken === "1") return
      el.dataset.shaken = "1"
      const reduce = prefersReducedMotion()
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: -5 },
        {
          autoAlpha: 1,
          y: 0,
          duration: reduce ? 0 : 0.3,
          ease: "power2.out",
        },
      )
    })
  }, [errors])

  function shake(control?: HTMLElement | null) {
    if (!control || prefersReducedMotion()) return
    gsap.fromTo(
      control,
      { x: 0 },
      {
        x: -8,
        duration: 0.045,
        repeat: 5,
        yoyo: true,
        ease: "power1.inOut",
        onComplete: () => gsap.set(control, { x: 0 }),
      },
    )
  }

  function validate(): Errors {
    const next: Errors = {}
    if (name.trim().length < 2) {
      next.name = "Please enter a valid name (at least 2 characters)."
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = "Please enter a valid email address — e.g. you@example.com."
    }
    if (!toolType) {
      next.toolType = "Pick the category that fits your tool best."
    }
    if (description.trim().length < 10) {
      next.description = "Describe the tool in a few sentences (at least 10 characters)."
    }
    return next
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const root = rootRef.current
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      if (next.name) shake(root?.querySelector('[data-field-control="name"]'))
      if (next.email) shake(root?.querySelector('[data-field-control="email"]'))
      if (next.toolType) shake(root?.querySelector('[data-field-control="toolType"]'))
      if (next.description)
        shake(root?.querySelector('[data-field-control="description"]'))
      return
    }

    const request: ToolRequestData = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim(),
      toolType,
      description: description.trim(),
      createdAt: new Date().toISOString(),
    }
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as unknown[]
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, request]))
    } catch {
      // storage unavailable — local backup skipped
    }

    setSending(true)
    const result = await submitToolRequest(request)
    setSending(false)

    if (!result.ok) {
      toast.create({
        title: "Could not send your request",
        description: result.error ?? "Please try again.",
        type: "error",
      })
      return
    }

    setSubmitted(true)
    toast.create({
      title: "Request received!",
      description: `We'll reply at ${request.email} once your tool goes live.`,
      type: "success",
    })
  }

  if (submitted) {
    return (
      <div
        ref={successRef}
        className="flex flex-col items-center gap-5 rounded-xl border border-[#e5edf5] bg-white p-10 text-center"
      >
        <span className="flex size-14 items-center justify-center rounded-full bg-[#f0f0ff]">
          <BadgeCheck data-icon className="size-7 text-[#533afd]" />
        </span>
        <div className="flex flex-col gap-1.5">
          <h2 className="text-[20px] font-light tracking-[-0.02em] text-[#061b31]">
            Thanks, {name.trim()} — request received!
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-[#50617a]">
            We usually build new tools within{" "}
            <strong className="font-medium text-[#061b31]">2–7 days</strong>.
            Watch your inbox at{" "}
            <strong className="font-medium text-[#061b31]">{email.trim()}</strong> — we&apos;ll
            let you know the moment your tool goes live, credited to your name.
          </p>
        </div>
        <Link
          href="/tools"
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#533afd] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#3a25d8]"
        >
          Browse all tools
        </Link>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      ref={rootRef}
      className="flex flex-col gap-5"
    >
      <div data-form-field className="flex flex-col gap-2">
        <Label htmlFor="name">Your name</Label>
        <Input
          id="name"
          data-field-control="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Alex Carter"
          autoComplete="name"
          aria-invalid={!!errors.name}
          className="h-10 rounded-lg"
        />
        <p className="flex items-start gap-1.5 text-xs leading-relaxed text-[#50617a]">
          <UserRoundCheck
            data-icon
            className="mt-0.5 size-3.5 shrink-0 text-[#533afd]"
          />
          Enter a valid name — it will be shown as a credit on the tool you
          request.
        </p>
        {errors.name && (
          <p data-form-error className="text-xs text-destructive">
            {errors.name}
          </p>
        )}
      </div>

      <div data-form-field className="flex flex-col gap-2">
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          data-field-control="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="e.g. alex@example.com"
          autoComplete="email"
          aria-invalid={!!errors.email}
          className="h-10 rounded-lg"
        />
        <p className="flex items-start gap-1.5 text-xs leading-relaxed text-[#50617a]">
          <MailCheck
            data-icon
            className="mt-0.5 size-3.5 shrink-0 text-[#533afd]"
          />
          Enter a valid email — we&apos;ll update you here when your tool is
          added.
        </p>
        {errors.email && (
          <p data-form-error className="text-xs text-destructive">
            {errors.email}
          </p>
        )}
      </div>

      <div data-form-field className="flex flex-col gap-2">
        <Label>Tool type</Label>
        <div data-field-control="toolType">
          <Select
            value={toolType}
            onValueChange={(value: string | null) => setToolType(value ?? "")}
          >
            <SelectTrigger
              className="h-10 w-full rounded-lg"
              aria-label="Tool type"
            >
              <SelectValue placeholder="Choose a category" />
            </SelectTrigger>
            <SelectContent>
              {TOOL_TYPES.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {errors.toolType && (
          <p data-form-error className="text-xs text-destructive">
            {errors.toolType}
          </p>
        )}
      </div>

      <div data-form-field className="flex flex-col gap-2">
        <Label htmlFor="description">Tool description</Label>
        <Textarea
          id="description"
          data-field-control="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What should the tool do? Example: a tool that merges two PDFs side by side, with no upload."
          className="min-h-28 rounded-lg text-[14px] leading-relaxed"
        />
        {errors.description && (
          <p data-form-error className="text-xs text-destructive">
            {errors.description}
          </p>
        )}
      </div>

      <div
        data-form-field
        className="flex items-start gap-2.5 rounded-xl border border-blue-600 bg-blue-500/10 px-4 text-blue-600 py-3.5"
      >
        <Lightbulb
          data-icon
          className="mt-0.5 size-4 shrink-0 text-[#533afd]"
        />
        <p className="text-xs leading-relaxed text-[#50617a]">
          New tools are typically built within{" "}
          <strong className="font-medium text-[#061b31]">2–7 days</strong>.
          You&apos;ll get an email as soon as yours is live.
        </p>
      </div>

      <Button
        data-form-field
        type="submit"
        disabled={sending}
        className="w-fit rounded-lg bg-[#533afd] px-6 text-white hover:bg-[#3a25d8] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {sending ? "Sending…" : "Submit request"}
      </Button>
    </form>
  );
}