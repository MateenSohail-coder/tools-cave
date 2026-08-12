# ToolBox — Free Online Tools Platform

Free, fast, browser-based utility tools for text, image, file and data tasks.
No signup. No uploads. Everything runs locally in the user's browser.

> **Architecture docs & build plan:** see [`context/`](context/) — `prd.md`, `architecture.md`, `rules.md`, `phases.md`, `desgin.md` (Stripe HDS Light tokens), `memory.md` (live build log).

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16 (App Router, SSG/ISR) + TypeScript |
| UI | shadcn/ui (`base-nova` style, **@base-ui/react** primitives) |
| Styling | Tailwind CSS v4 |
| Icons | lucide-react |
| Animation | framer-motion |
| Client tool libs | browser-image-compression, qrcode, pdf-lib, papaparse, diff (each loaded only on its own tool page) |
| Package manager | pnpm |

---

## Getting Started

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build (SSG all tool shells)
pnpm lint       # eslint
pnpm exec tsc --noEmit   # typecheck
```

Optional: set `NEXT_PUBLIC_SITE_URL` before deploy (sitemap/OG/canonical URLs).

---

## Platform Features

- **15 tools across 3 categories** — text, image, file & data (see tables below).
- **Server-first pages:** landing, tool shells, guideline/SEO content are statically generated — crawlable without JS.
- **Per-tool code splitting:** only the visited tool's JS is downloaded (`next/dynamic`, `ssr:false`).
- **Privacy-first:** all processing is client-side; files never leave the device (stated in each tool's privacy note).
- **SEO:** unique title/description per tool from a central registry, canonical URLs, Open Graph, Twitter cards, JSON-LD (`WebApplication`), auto-generated `sitemap.xml` + `robots.txt`.
- **Stripe HDS Light design system:** light-weight typography (Inter 300), indigo `#533afd` / lavender `#7f7dfc` palette, 16px card radius, soft shadows, pale `#f8fafd` backgrounds.
- **Consistent tool template:** breadcrumb → tool header → interactive widget → related tools → guideline (how-to, use cases, FAQ, privacy note).

---

## Project Flow (file → what it does)

```
app/layout.tsx                  Root layout: fonts (Inter/Geist Mono), global SEO defaults, Providers
app/page.tsx                    Landing page: Hero + category sections + CTA
app/tools/layout.tsx            Shared shell for every tool page (Navbar + Footer + padded main)
app/tools/page.tsx              "All Tools" index grouped by category
app/tools/[slug]/page.tsx       Dynamic tool page: metadata, JSON-LD, ToolPageShell, SSG static params
app/sitemap.ts                  sitemap.xml generated from lib/tools-registry.ts
app/robots.ts                   robots.txt
components/providers.tsx        Client providers: TooltipProvider + Toaster (Base UI toast singleton)
components/layout/navbar.tsx    Sticky blurred navbar + SiteLogo + mobile Sheet menu
components/layout/footer.tsx    Footer with Explore / Categories / Company links
components/layout/breadcrumb.tsx Home > Category > Tool trail
components/home/hero-section.tsx  Hero headline + search + trust badges
components/home/tool-search.tsx   Client live-filter dropdown over the tool registry
components/home/hero-visual.tsx   Framer-motion floating tool chips + gradient blobs
components/home/category-section.tsx Heading + responsive grid of ToolCards
components/home/fade-in.tsx       Scroll-reveal wrapper (reduced-motion aware)
components/tools-shared/tool-card.tsx        Reusable tool card (icon, name, desc, link)
components/tools-shared/tool-page-shell.tsx  Fixed page composition for all tools
components/tools-shared/related-tools.tsx    Same-category cards (internal linking)
components/tools-shared/guideline-section.tsx Structured SEO content renderer
components/tools-shared/tool-widget-loader.tsx slug → next/dynamic widget map (edit per tool!)
lib/tools-registry.ts            SINGLE SOURCE OF TRUTH for the tool list
lib/tool-content.ts              slug → guideline content map (edit per tool!)
lib/seo.ts                       Metadata + JSON-LD builders
lib/constants.ts                 SITE_NAME, SITE_URL, NAV_LINKS
lib/toast-manager.ts             Shared Base UI toast manager singleton
lib/utils.ts                     cn() helper
types/tool.ts                    ToolMeta / GuidelineContent / ToolCategory types
features/tools/[slug]/           widget.tsx ("use client"), logic.ts (pure), content.ts (SEO)
```

### Data flow for a tool action (example: Image Compressor)

```
widget.tsx (client) → picks file → calls logic.ts (pure fn)
→ dynamically imports browser-image-compression → returns Blob + new size
→ widget state updates: before/after sizes, preview, Download button
(never leaves the browser — same pattern for all tools)
```

---

## Tools (15 — all live)

### Text Tools
| # | Tool | Slug | Status |
|---|---|---|---|
| 1 | Duplicate Line Remover | `duplicate-line-remover` | ✅ live |
| 2 | Text Diff Checker | `text-diff-checker` | ✅ live |
| 3 | Lorem Ipsum Generator | `lorem-ipsum-generator` | ✅ live |
| 4 | Text to Slug Converter | `text-to-slug` | ✅ live |
| 5 | Markdown ⇄ HTML Converter | `markdown-html-converter` | ✅ live |

### Image Tools
| # | Tool | Slug | Status |
|---|---|---|---|
| 6 | Image Crop & Resize | `image-crop-resize` | ✅ live |
| 7 | Image Compressor | `image-compressor` | ✅ live |
| 8 | Background Remover (basic) | `background-remover` | ✅ live |
| 9 | Image Format Converter | `image-format-converter` | ✅ live |
| 10 | Image to Base64 Converter | `image-to-base64` | ✅ live |

### File & Data Tools
| # | Tool | Slug | Status |
|---|---|---|---|
| 11 | CSV ⇄ JSON Converter | `csv-json-converter` | ✅ live |
| 12 | PDF Merge/Split | `pdf-merge-split` | ✅ live |
| 13 | QR Code Generator | `qr-code-generator` | ✅ live |
| 14 | Regex Tester | `regex-tester` | ✅ live |
| 15 | Color Palette / Hex-RGB-HSL | `color-converter` | ✅ live |

---

## How to Add a New Tool (maintainability guide)

1. Create `features/tools/[slug]/` with `widget.tsx` (`"use client"`), `logic.ts` (pure, no React), `content.ts` (intro, howToUse, useCases, faq, privacyNote).
2. Register in `lib/tools-registry.ts` (slug, name, shortDescription, category, lucide icon, keywords).
3. Add entries to `components/tools-shared/tool-widget-loader.tsx` and `lib/tool-content.ts`.
4. Done — homepage, `/tools`, sitemap, related tools, metadata and JSON-LD all pick it up automatically.
5. Widget must ship loading/empty/error/success states + at least one advanced option (see `context/rules.md` Definition of Done).

---

## Build Status (phases)

- ✅ Phase 0–4: setup, shared layout, reusable components, SEO/routing, landing page
- ✅ Phase 5: Text Tools batch (5)
- ✅ Phase 6: Image Tools batch (5)
- ✅ Phase 7: File & Data Tools batch (5) — **all 15 tools live**
- ⏳ Phase 8–10: polish, SEO/perf audit, deploy