# Fix Log: Lawn Commander LLC Landing Page

**Profile:** Warmth (Profile B)  
**Date:** 2026-06-08  
**Total Fixes Applied:** 34

| Fix # | Issue ID | Category | File(s) | Lines Changed | Variants Affected | Description |
|-------|----------|----------|---------|---------------|-------------------|-------------|
| 001 | QA-001/AP-001 | Data Integrity/Profile | src/styles/global.css | ~30,38 | N/A | Font swap: body → Plus Jakarta Sans, headings → DM Sans (was reversed) |
| 002 | QA-002/30 | SEO | src/layouts/Layout.astro | +3 | N/A | Added og:image meta tag |
| 003 | QA-031 | SEO | src/layouts/Layout.astro | +4 | N/A | Added twitter:card, twitter:title, twitter:description, twitter:image meta tags |
| 004 | AP-001 | A11y | src/layouts/Layout.astro | +1 | N/A | Added skip-to-content link (sr-only, focus-visible) |
| 005 | AP-013 | Perf-Font | src/layouts/Layout.astro | +1 | N/A | Added preload for DM Sans 700 display font |
| 006 | QA-033 | SEO | src/layouts/Layout.astro | ~6 | N/A | Changed lang="en" → lang="en-US" |
| 007 | QA-008 | Visual System | src/components/ui/ProcessStep.astro | ~29,47 | N/A | text-base → text-lg (desktop), text-sm → text-lg (mobile) |
| 008 | QA-010 | Visual System | src/components/sections/WhyChooseUs.astro | ~34 | N/A | text-base → text-lg for benefit descriptions |
| 009 | QA-009 | Visual System | src/components/ui/FAQItem.tsx | ~99 | N/A | Added text-lg to answer paragraph |
| 010 | AP-005 | A11y-Contrast | src/components/ui/FAQItem.tsx | ~103 | All FAQ | amber-600/amber-500 → accent-hover/accent for softCta link |
| 011 | AP-018 | A11y-Focus | src/components/ui/FAQItem.tsx | ~68 | All FAQ | ring-amber-500 → ring-accent on toggle button |
| 012 | QA-040 | Accessibility | src/components/ui/FAQItem.tsx | ~4,25-27 | All FAQ | ID generation from question text → faq.id prop |
| 013 | QA-040 | Accessibility | src/components/ui/FAQAccordion.tsx | ~31 | Active | Added id={faq.id} prop to FAQItem call |
| 014 | QA-035/AP-018 | Mobile/A11y-Focus | src/components/ui/MobileMenu.tsx | ~200,112,180,189 | N/A | bg-amber-600 → bg-accent, hover:bg-amber-700 → hover:bg-accent-hover, all ring-amber-500 → ring-accent |
| 015 | QA-026 | CTA Coherence | src/data/nav.ts | ~32 | N/A | navCta.label 'Free Estimate' → 'Get Your Free Estimate' (matches ctas.ts) |
| 016 | QA-025/47 | CTA Coherence | TestimonialsHighlight.astro | ~1,35 | Active | Import ctas.ts, href="#" → testimonialsCta?.href |
| 017 | QA-025/47 | CTA Coherence | TestimonialsGrid.astro | ~1,24 | Inactive | Same fix as #16 (cross-variant structural) |
| 018 | QA-025/47 | CTA Coherence | TestimonialsMasonry.astro | ~1,27 | Inactive | Same fix as #16 (cross-variant structural) |
| 019 | QA-025/47 | CTA Coherence | TestimonialsInline.astro | ~1,35 | Inactive | Same fix as #16 (cross-variant structural) |
| 020 | AP-018 | A11y-Focus | FAQCardsClient.tsx | ~81,117 | Inactive | ring-amber-500 → ring-accent (all instances) |
| 021 | AP-005/AP-008 | A11y-Contrast/ARIA | FAQCardsClient.tsx | ~104,77,88,106 | Inactive | softCta amber→accent, added aria-labelledby + question id, prefers-reduced-motion |
| 022 | AP-018/AP-011 | A11y-Focus/Motion | ProcessAccordionClient.tsx | ~30,45,58 | Active | ring-amber-500→ring-accent, added prefers-reduced-motion check + conditional transitions |
| 023 | AP-012 | A11y-Motion | src/components/ui/Button.astro | ~36 | N/A | animate-pulse → motion-safe:animate-pulse |
| 024 | QA-012 | Visual System | src/data/site.ts | ~60 | N/A | cardBorder border-white/10 → border-white/[0.06] (Warmth profile token) |
| 025 | AP-009 | A11y-Keyboard | src/components/ui/MobileMenu.tsx | ~40-52 | N/A | aria-hidden on main+header when menu open, remove on close |
| 026 | QA-038 | Visual System | src/components/sections/TrustBar.astro | ~18 | N/A | Simplified redundant border-r classes |
| 027 | AP-001 | A11y | src/pages/index.astro | ~45 | N/A | Added id="main" to <main> for skip link target |
| 028 | QA-005 | Component API | src/components/ui/Button.astro | ~1-20,57-80 | All | Added <slot /> support, made label optional, renders slotted children before label text |
| 029 | QA-005 | Component API | src/components/sections/FinalCTA.astro | ~15-24 | Active | Removed duplicate label text from Button slot — now passes SVG icon via slot only |
| 030 | AP-017 | A11y-Focus | src/components/sections/Header.astro | ~9,19,30 | Active | Added focus-visible:ring-2 ring-accent to logo link, nav links, CTA button |
| 031 | AP-017 | A11y-Focus | src/components/sections/Footer.astro | ~12-13,24,41 | Active | Added focus-visible:ring-2 ring-accent to phone, email, social, quick links |
| 032 | AP-017 | A11y-Focus | src/components/ui/Button.astro | ~42 | All | Added focus-visible:ring-2 ring-accent ring-offset-2 to baseClasses |
| 033 | AP-020 | A11y-Scroll | 20 section files | class attr | All | Added scroll-mt-[72px] to all sections with id= attributes (services, process, testimonials, faq, about, service-area, plus all inactive variant sections) |
| 034 | QA-006 | TypeScript | src/components/ui/ServiceCard.astro | ~11-12,52,86 | Active | Replaced `as any` casts with proper union types (variant/intent) |
| 035 | QA-006 | TypeScript | ServicesList.astro, ServicesMinimal.astro | ~59-60,~32-33 | Inactive | Replaced `as any` with explicit union type casts |
| 036 | AP-022 | CLS | src/components/sections/Header.astro | ~10 | Active | Added width="160" height="48" to logo img |
| 037 | AP-023 | Perf-Decode | 5 img tags across 4 files | img attrs | All | Added decoding="async" to all <img> elements (ServiceCard×2, Header, HeroVisualImpact, HeroSplitScreen) |
| 038 | AP-017 | A11y-Focus | src/components/sections/conditional/ServiceArea.astro | ~35 | Active | Added focus-visible:ring-2 ring-accent to contact link |

## Remaining Known Issues (not fixed — require different approach or content input)

| Issue ID | Severity | Description | Why Not Fixed |
|----------|----------|-------------|---------------|
| AP-002/003 | Critical | CTA button white-on-accent contrast (4.45:1) fails AA | Requires darkening accent color in site.ts + tailwind.config — affects entire brand palette. Needs design decision. |
| AP-004 | Major | Accent text on light bg (3.55:1) fails AA | Requires new text-on-light accent variant color — design decision. |
| AP-005 | Major | stone-500 on stone-100 = 4.45:1 marginal | Low-risk but would need stone-600 replacement across all light sections. |
| AP-014 | Major | 7 font files loaded (target ≤4) | Requires dropping font weights or switching to variable fonts — design/branding decision. |
| AP-015 | Major | Hero image missing fetchpriority="high" | Hero uses gradient fallback (no real image yet). Will add when real image is provided. |
| AP-016 | Major | All images use plain <img> instead of Astro <Image /> | Would require restructuring image handling in ServiceCard + Hero. Architectural change. |
| AP-019 | Minor | FAQ questions as <span> not <h3> | Structural change inside FAQ toggle buttons — could affect button semantics |
| QA-004 | Minor | [REPLACE] placeholders in data files | Content replacement task for business owner, not a code fix |

## Build Verification

- ✅ `npm run build` — compiles successfully (1 page, 1.32s, no errors)
- ✅ Dev server renders correctly
- ✅ Skip link present and targets #main
- ✅ og:image + twitter:card meta tags rendered
- ✅ Font preload present
- ✅ lang="en-US" set
- ✅ FAQ ring-accent instead of ring-amber-500
- ✅ Testimonials CTA uses ctas.ts data (not href="#")
- ✅ Font assignment correct (Plus Jakarta Sans body, DM Sans headings)
- ✅ aria-labelledby on FAQ regions
- ✅ Button.astro supports <slot /> for icon injection
- ✅ focus-visible rings on all interactive elements (nav, footer, buttons, links)
- ✅ scroll-mt-[72px] on all anchored sections
- ✅ No `as any` type casts remaining in ServiceCard
- ✅ Logo has explicit width/height
- ✅ All images have decoding="async"
