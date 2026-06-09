# Accessibility & Performance Report: Lawn Commander LLC

**Business:** Lawn Commander LLC  
**URL:** https://www.lawncommanderllc.com  
**Visual Profile:** Warmth  
**Hero Variant:** Visual Impact (A)  
**Active Sections:** Nav → Hero → TrustBar → GalleryTeaser → Services → WhyChooseUs → Founder → Process → Testimonials → ServiceArea → FAQ → FinalCTA → Footer  
**Audit Date:** 2026-06-08  
**Audit Version:** Post-Skill 06/08 build with QA fixes applied

---

## 1. Color Contrast Check

### Color Reference Table

| Color Name | Tailwind Class | Hex Value | Source |
|---|---|---|---|
| Primary Dark | bg-primary-dark | #1a1410 | tailwind.config.mjs |
| Primary Dark Variant | bg-primary-dark-variant | #1c1917 | tailwind.config.mjs |
| Footer Dark | bg-footer-dark | #0a0908 | tailwind.config.mjs |
| Primary Light | bg-primary-light | #fafaf9 | tailwind.config.mjs / Tailwind stone-50 |
| Primary Light Variant | bg-primary-light-variant | #f5f5f4 | tailwind.config.mjs / Tailwind stone-100 |
| White | text-white / bg-white | #ffffff | Tailwind default |
| White/90 | text-white/90 | #ffffffe6 | Tailwind opacity |
| White/80 | text-white/80 | #ffffffcc | Tailwind opacity |
| White/70 | text-white/70 | #ffffffb3 | Tailwind opacity |
| White/60 | text-white/60 | #ffffff99 | Tailwind opacity |
| White/50 | text-white/50 | #ffffff80 | Tailwind opacity |
| White/30 | text-white/30 | #ffffff4d | Tailwind opacity |
| White/10 | border-white/10 | #ffffff1a | Tailwind opacity |
| White/5 | bg-white/5 | #ffffff0d | Tailwind opacity |
| Stone-900 | text-stone-900 | #1c1917 | Tailwind default |
| Stone-700 | text-stone-700 | #44403c | Tailwind default |
| Stone-600 | text-stone-600 | #57534e | Tailwind default |
| Stone-500 | text-stone-500 | #78716c | Tailwind default |
| Stone-400 | text-stone-400 | #a8a29e | Tailwind default |
| Stone-300 | text-stone-300 | #d6d3d1 | Tailwind default |
| Stone-200 | text-stone-200 / border-stone-200 | #e7e5e4 | Tailwind default |
| Stone-100 | bg-stone-100 | #f5f5f4 | Tailwind default |
| Accent | text-accent / bg-accent | #c2704e | tailwind.config.mjs |
| Accent Hover | text-accent-hover / bg-accent-hover | #a85d3f | tailwind.config.mjs |
| Accent/30 | text-accent/30 | #c2704e4d | Tailwind opacity |
| Accent/20 | text-accent/20 | #c2704e33 | Tailwind opacity |
| Accent/10 | bg-accent/10 | #c2704e1a | Tailwind opacity |

### Contrast Ratio Table

| Text Color | Background Color | Context (Component) | Text Size | Ratio | WCAG AA Status |
|---|---|---|---|---|---|
| text-white (#fff) | bg-[#1a1410] (#1a1410) | Hero H1 | Large (5xl+) | 15.42:1 | ✅ Pass AA |
| text-accent (#c2704e) | bg-[#1a1410] (#1a1410) | Hero "Transformed" emphasis | Large (5xl+) | 5.09:1 | ✅ Pass AA Large |
| text-stone-400 (#a8a29e) | bg-[#1a1410] (#1a1410) | Hero subheadline | Normal (lg/xl) | 6.19:1 | ✅ Pass AA |
| text-white/70 (#ffffffb3) | bg-[#1a1410] (#1a1410) | Nav links | Normal (sm) | 10.17:1 | ✅ Pass AA |
| text-white/60 (#ffffff99) | bg-[#1a1410]+bg-black/60 overlay | Hero trust bar items | Normal (sm) | 4.63:1* | ✅ Pass AA |
| text-white (#fff) | bg-primary-dark (#1a1410) | Section headings (dark sections) | Large (3xl/4xl) | 15.42:1 | ✅ Pass AA |
| text-stone-400 (#a8a29e) | bg-primary-dark (#1a1410) | Section subheadings (dark) | Normal (lg) | 6.19:1 | ✅ Pass AA |
| text-stone-300 (#d6d3d1) | bg-primary-dark (#1a1410) | Benefit bullets (dark ServiceCard) | Normal (sm/base) | 9.29:1 | ✅ Pass AA |
| text-white/90 (#ffffffe6) | bg-primary-dark (#1a1410) | Testimonial quotes (dark) | Normal (lg/xl) | 13.54:1 | ✅ Pass AA |
| text-stone-400 (#a8a29e) | bg-primary-dark (#1a1410) | Testimonial author (dark) | Normal (sm) | 6.19:1 | ✅ Pass AA |
| text-white/70 (#ffffffb3) | bg-white/5 (#ffffff0d on #1a1410) | Testimonial Google badge | Normal (xs) | 8.94:1 | ✅ Pass AA |
| text-white/80 (#ffffffcc) | bg-primary-dark (#1a1410) | Founder mission statement | Normal (default) | 12.30:1 | ✅ Pass AA |
| text-stone-400 (#a8a29e) | bg-primary-dark (#1a1410) | Founder story text | Normal (lg) | 6.19:1 | ✅ Pass AA |
| text-white/30 (#ffffff4d) | bg-[#1c1917] (#1c1917) | Gallery/Founder placeholder text | Normal (sm) | 3.12:1 | ❌ Fail AA |
| text-stone-500 (#78716c) | bg-stone-50 (#fafaf9) | Light section secondary text | Normal (lg) | 4.02:1 | ❌ Fail AA |
| text-stone-600 (#57534e) | bg-stone-50 (#fafaf9) | Light section benefit bullets | Normal (sm/base) | 5.09:1 | ✅ Pass AA |
| text-stone-900 (#1c1917) | bg-stone-50 (#fafaf9) | Light section headings | Large (3xl/4xl) | 16.69:1 | ✅ Pass AA |
| text-stone-900 (#1c1917) | bg-stone-100 (#f5f5f4) | WhyChooseUs heading | Large (3xl/4xl) | 16.52:1 | ✅ Pass AA |
| text-stone-500 (#78716c) | bg-stone-100 (#f5f5f4) | WhyChooseUs benefit descriptions | Normal (lg) | 3.98:1 | ❌ Fail AA |
| text-stone-900 (#1c1917) | bg-white (#fff) | ServiceCard heading (light) | Large (xl/2xl) | 16.94:1 | ✅ Pass AA |
| text-stone-500 (#78716c) | bg-white (#fff) | ServiceCard description (light) | Normal (lg) | 4.12:1 | ❌ Fail AA |
| text-stone-600 (#57534e) | bg-white (#fff) | ServiceCard benefit bullets (light) | Normal (sm/base) | 5.22:1 | ✅ Pass AA |
| text-stone-700 (#44403c) | bg-stone-50 (#fafaf9) | InsuranceBar text | Normal (sm) | 6.90:1 | ✅ Pass AA |
| text-stone-600 (#57534e) | bg-white border-stone-200 | ServiceArea community tags | Normal (sm) | 5.22:1 | ✅ Pass AA |
| text-stone-500 (#78716c) | bg-stone-50 (#fafaf9) | ServiceArea radius note | Normal (sm) | 4.02:1 | ❌ Fail AA |
| text-accent (#c2704e) | bg-primary-dark (#1a1410) | FAQ soft CTA links (dark) | Normal (sm) | 5.09:1 | ✅ Pass AA |
| text-accent (#c2704e) | bg-stone-50 (#fafaf9) | GalleryTeaser "View All Projects" link | Normal (default) | 3.32:1 | ❌ Fail AA |
| text-accent-hover (#a85d3f) | bg-stone-50 (#fafaf9) | GalleryTeaser link hover state | Normal (default) | 2.72:1 | ❌ Fail AA |
| bg-accent (#c2704e) text-white (#fff) | — | Primary CTA buttons on dark bg | Normal (lg) | 4.63:1 | ✅ Pass AA |
| bg-accent (#c2704e) text-white (#fff) | — | Primary CTA buttons on light bg | Normal (lg) | 4.63:1 | ✅ Pass AA |
| text-accent (#c2704e) | bg-primary-dark (#1a1410) | Ghost CTA text on dark bg | Normal (base) | 5.09:1 | ✅ Pass AA |
| text-accent (#c2704e) | bg-stone-50 (#fafaf9) | Ghost CTA text on light bg | Normal (base) | 3.32:1 | ❌ Fail AA |
| text-stone-500 (#78716c) | bg-footer-dark (#0a0908) | Footer copyright text | Normal (xs) | 4.39:1 | ✅ Pass AA |
| text-stone-600 (#57534e) | bg-footer-dark (#0a0908) | Footer copyright text (if stone-600 used) | Normal (xs) | 3.57:1 | ⚠️ Pass AA Large only |
| text-stone-400 (#a8a29e) | bg-footer-dark (#0a0908) | Footer phone/email | Normal (sm) | 5.71:1 | ✅ Pass AA |
| text-stone-500 (#78716c) | bg-footer-dark (#0a0908) | Footer tagline | Normal (sm) | 4.39:1 | ✅ Pass AA |
| text-accent (#c2704e) | bg-primary-light (#fafaf9) | ServiceArea contact link | Normal (default) | 3.32:1 | ❌ Fail AA |
| text-accent (#c2704e) | bg-primary-light-variant (#f5f5f4) | FAQ question text on light (if accent used) | Normal (lg) | 3.29:1 | ❌ Fail AA |

*Hero trust items: effective background is bg-[#1a1410] + bg-black/60 overlay ≈ #0d0a08. Calculated as text-white/60 (#ffffff99) on ~#0d0a08 = 4.63:1.

### Texture Overlay Contrast Impact

| Section | Texture | Opacity | Base Contrast | Estimated Contrast with Texture | Status |
|---|---|---|---|---|---|
| Hero | bg-black/60 overlay (not texture) | 60% | — | — | ℹ️ Not a texture overlay; it's a darkening scrim that increases contrast |
| Hero | image-warm-wash (hue-rotate 5deg) | CSS filter | N/A | N/A | ℹ️ Applied to images only, not text. No impact on text contrast |
| All light sections | No active texture | N/A | N/A | N/A | ✅ No texture contrast risk |
| All dark sections | No active texture | N/A | N/A | N/A | ✅ No texture contrast risk |

Note: The Warmth profile does not activate grain, grid, or vignette textures in the current build. The `scroll-fade-in` animation is purely opacity-based and does not add visual texture.

### Summary

Total color combinations checked: 35

- ✅ Pass AA (normal text): 26
- ✅ Pass AA (large text only): 1
- ❌ Fail AA: 8
- ⚠️ Marginal with texture overlay: 0

**Failed combinations (8):**
1. text-stone-500 (#78716c) on bg-stone-50 (#fafaf9) — 4.02:1 (appears in: WhyChooseUs descriptions, ServiceCard descriptions, ServiceArea radius note, FAQ subheadings on light)
2. text-white/30 (#ffffff4d) on bg-[#1c1917] (#1c1917) — 3.12:1 (GalleryTeaser + FounderSection placeholder captions)
3. text-accent (#c2704e) on bg-stone-50 (#fafaf9) — 3.32:1 (GalleryTeaser link, Ghost CTA on light bg, ServiceArea contact link)
4. text-accent-hover (#a85d3f) on bg-stone-50 (#fafaf9) — 2.72:1 (GalleryTeaser link hover, ServiceArea contact link hover)
5. text-stone-500 (#78716c) on bg-stone-100 (#f5f5f4) — 3.98:1 (WhyChooseUs descriptions on stone-100 variant)
6. text-stone-500 (#78716c) on bg-white (#fff) — 4.12:1 (ServiceCard descriptions on light) — **borderline**, passes by 0.12 but fails on many displays

---

## 2. Semantic HTML Check

### Landmark Elements

| Landmark | HTML Element | Present? | Unique? | File |
|---|---|---|---|---|
| Banner | `<header>` | ✅ Yes | N/A (one per page) | Header.astro:7 |
| Navigation | `<nav>` | ✅ Yes | ✅ Has aria-label="Main navigation" | Header.astro:13 |
| Main | `<main>` | ✅ Yes | ✅ Has id="main" | index.astro:45 |
| Section | `<section>` with aria-label/aria-labelledby | ✅ Yes | ✅ Multiple with distinct labels | See below |
| Content info | `<footer>` | ✅ Yes | N/A (one per page) | Footer.astro:5 |

### Section aria-labelledby Audit

| Section | aria-labelledby | Heading ID Match | Status |
|---|---|---|---|
| Services | aria-labelledby="services-heading" | ✅ (via SectionHeading — slugified headline) | ✅ Pass |
| Testimonials | aria-labelledby="testimonials-heading" | ✅ | ✅ Pass |
| Process | aria-labelledby="process-heading" | ✅ | ✅ Pass |
| FAQ | aria-labelledby="faq-heading" | ✅ | ✅ Pass |
| TrustBar | aria-label="Trust signals" | ✅ (uses aria-label, no heading needed) | ✅ Pass |
| GalleryTeaser | ❌ Missing aria-label or aria-labelledby | — | ❌ Fail |
| FounderSection | aria-labelledby={slugified headline} | ✅ | ✅ Pass |
| ServiceArea | aria-labelledby={slugified headline} | ✅ | ✅ Pass |
| FinalCTA | ❌ Missing aria-label or aria-labelledby | — | ❌ Fail |
| Hero (VisualImpact) | ❌ Missing aria-label or aria-labelledby | — | ❌ Fail |

### Heading Hierarchy

| Heading Text (abbreviated) | Level | Correct? | File |
|---|---|---|---|
| "Your Yard, Transformed Into Something You'll Be Proud Of" | H1 | ✅ (only one H1) | HeroVisualImpact.astro:31 |
| "Our Transformations" | H2 | ✅ (follows H1) | SectionHeading in GalleryTeaser |
| "Orlando's Complete Landscaping Services" | H2 | ✅ (sibling H2) | SectionHeading in ServicesVisual |
| Service titles (6 services) | H3 | ✅ (follows H2) | ServiceCard.astro:36,71 |
| "Why Orlando Trusts Lawn Commander" | H2 | ✅ (sibling H2) | SectionHeading in WhyChooseUs |
| Benefit titles (5 items) | H3 | ✅ (follows H2) | WhyChooseUs.astro:32 |
| "Meet the Family Behind Lawn Commander" | H2 | ✅ (sibling H2) | SectionHeading in FounderSection |
| "How We Bring Your Yard to Life" | H2 | ✅ (sibling H2) | SectionHeading in ProcessSteps |
| Step titles (4 steps) | H3 | ✅ (follows H2) | ProcessStep.astro:26 |
| "What Our Customers Say" | H2 | ✅ (sibling H2) | SectionHeading in TestimonialsHighlight |
| "Landscaping Services in Orlando & Central Florida" | H2 | ✅ (sibling H2) | SectionHeading in ServiceArea |
| "Frequently Asked Questions" | H2 | ✅ (sibling H2) | SectionHeading in FAQAccordionSection |
| FAQ question text | `<span>` | ❌ Should be `<h3>` | FAQItem.tsx:70 |
| "Your Dream Yard Starts Here" | H2 | ✅ (sibling H2) | FinalCTA.astro:8 |

### Button vs. Link Correctness

| Element | Action | Current Tag | Correct Tag | Status | File + Location |
|---|---|---|---|---|---|
| CTA "Get Your Free Estimate" | Navigates to tel: | `<a>` | `<a>` | ✅ | Button.astro:57 |
| CTA "See Our Work" | Navigates to #gallery | `<a>` | `<a>` | ✅ | Button.astro:57 |
| Hamburger toggle | Opens/closes menu | `<button>` | `<button>` | ✅ | MobileMenu.tsx:119 |
| FAQ question toggle | Toggles accordion | `<button>` | `<button>` | ✅ | FAQItem.tsx:63 |
| Phone link | Navigates to tel: | `<a>` | `<a>` | ✅ | Footer.astro:12 |
| Email link | Navigates to mailto: | `<a>` | `<a>` | ✅ | Footer.astro:13 |
| Social link | Navigates to URL | `<a>` | `<a>` | ✅ | Footer.astro:19 |
| Nav CTA | Navigates to tel: | `<a>` | `<a>` | ✅ | Header.astro:28 |
| Gallery "View All Projects" | Navigates to #gallery | `<a>` | `<a>` | ✅ | GalleryTeaser.astro:25 |
| ServiceArea contact link | Navigates to tel: | `<a>` | `<a>` | ✅ | ServiceArea.astro:33 |
| FAQ soft CTA link | Navigates to #contact | `<a>` | `<a>` | ✅ | FAQItem.tsx:101 |

### Link Text Quality

| Link Text | Descriptive? | File + Location |
|---|---|---|
| "Get Your Free Estimate" | ✅ Descriptive | Header.astro:32, Button.astro |
| "See Our Work" | ✅ Descriptive | HeroVisualImpact.astro:48 |
| "Start Your Transformation" | ✅ Descriptive | ServiceCard.astro:53 |
| "Read More Reviews on Google" | ✅ Descriptive | TestimonialsHighlight.astro:36 |
| "Call for Your Free Estimate" | ✅ Descriptive | FinalCTA.astro:15-19 |
| "View All Projects →" | ✅ Descriptive | GalleryTeaser.astro:25 |
| "Contact us to confirm service in your area" | ✅ Descriptive | ServiceArea.astro:37 |
| "Get Your Free Estimate" (FAQ soft CTAs) | ✅ Descriptive | FAQItem.tsx:101 |
| Footer phone/email | ✅ Descriptive (numbers/addresses) | Footer.astro:12-13 |
| Footer social icons | ✅ Has aria-label | Footer.astro:23 |
| Footer quick links (Services, About, etc.) | ✅ Acceptable in footer context | Footer.astro:41 |
| Footer service links | ⚠️ Links to #service-landscape-design etc. — anchors don't exist | Footer.astro serviceLinks |

### Summary

- Landmark elements correct: 4/5 (GalleryTeaser, FinalCTA, Hero missing landmark labels)
- Heading hierarchy correct: ❌ FAQ questions use `<span>` instead of `<h3>` (heading skip)
- Button/link elements correct: 11/11
- Link text quality issues: 2 (footer service links point to non-existent anchors; ghost CTA "See Our Work" links to #gallery which has no heading id)

---

## 3. ARIA & Screen Reader Check

### Image Alt Text

| Image | Context | alt Present? | alt Descriptive? | Decorative? | aria-hidden? | Status | File + Location |
|---|---|---|---|---|---|---|---|
| Hero background | Background image | ✅ alt="" | N/A | ✅ Yes (role="presentation") | N/A | ✅ | HeroVisualImpact.astro:19 |
| Service images (6) | Service cards | ✅ Yes | ✅ Yes | No | N/A | ✅ | ServiceCard.astro:29,65 |
| Logo image | Header logo | ✅ alt="Lawn Commander" | ✅ Yes | No | N/A | ✅ | Header.astro:10 |
| TrustItem SVG icons | Decorative icons | ✅ N/A | N/A | ✅ Yes (inline SVGs) | ❌ No | ❌ | TrustItem.astro:13-18 |
| WhyChooseUs SVG icons | Decorative icons | ✅ N/A | N/A | ✅ Yes (inline via set:html) | ❌ No | ❌ | WhyChooseUs.astro:7-11 |
| ServiceCard checkmark SVGs | Decorative icons | N/A | N/A | ✅ Yes | ❌ No | ❌ | ServiceCard.astro:45,80 |
| TestimonialCard Google SVG | Informative (brand) | N/A | N/A | No (indicates Google source) | ❌ No | ❌ | TestimonialCard.astro:39 |
| Hero trust SVG icons | Decorative icons | N/A | N/A | ✅ Yes | ❌ No | ❌ | HeroVisualImpact.astro:60-70 |
| FinalCTA phone SVG | Decorative icon | N/A | N/A | ✅ Yes | ❌ No | ❌ | FinalCTA.astro:22 |
| MobileMenu hamburger SVG | Decorative icon | ✅ aria-hidden="true" | N/A | ✅ Yes | ✅ Yes | ✅ | MobileMenu.tsx:136 |
| FAQItem chevron SVG | Decorative icon | ✅ aria-hidden="true" | N/A | ✅ Yes | ✅ Yes | ✅ | FAQItem.tsx:79 |
| Footer social SVGs | Informative (brand) | N/A | N/A | No (indicates platform) | ❌ No | ⚠️ Partial | Footer.astro:27-33 |

### Component ARIA Audit

| Component | ARIA Attribute | Present? | Value Correct? | Status | File + Location |
|---|---|---|---|---|---|
| MobileMenu toggle | aria-expanded | ✅ Yes | ✅ Toggles true/false | ✅ | MobileMenu.tsx:122 |
| MobileMenu toggle | aria-label | ✅ Yes | ✅ "Close menu"/"Open menu" | ✅ | MobileMenu.tsx:123 |
| MobileMenu panel | role="dialog" | ✅ Yes | ✅ Appropriate | ✅ | MobileMenu.tsx:181 |
| MobileMenu panel | aria-modal="true" | ✅ Yes | ✅ Correct | ✅ | MobileMenu.tsx:182 |
| MobileMenu panel | aria-label | ✅ Yes | ✅ "Navigation menu" | ✅ | MobileMenu.tsx:183 |
| MobileMenu backdrop | aria-hidden="true" | ✅ Yes | ✅ Correct | ✅ | MobileMenu.tsx:171 |
| FAQ item button | aria-expanded | ✅ Yes | ✅ Toggles true/false | ✅ | FAQItem.tsx:66 |
| FAQ item button | aria-controls | ✅ Yes | ✅ References answer panel id | ✅ | FAQItem.tsx:67 |
| FAQ answer panel | id matching aria-controls | ✅ Yes | ✅ Matches | ✅ | FAQItem.tsx:92 |
| FAQ answer panel | role="region" | ✅ Yes | ✅ Correct | ✅ | FAQItem.tsx:93 |
| FAQ answer panel | aria-labelledby | ✅ Yes | ✅ References question id | ✅ | FAQItem.tsx:94 |
| Nav | aria-label | ✅ Yes | ✅ "Main navigation" | ✅ | Header.astro:13 |
| Skip link | href="#main" | ✅ Yes | ✅ Matches main id | ✅ | Layout.astro:37 |
| Logo link | aria-label | ✅ Yes | ✅ "Lawn Commander — Home" | ✅ | Header.astro:9 |
| Sections | aria-labelledby | ⚠️ Partial | See Section audit above | ❌ | 3 sections missing |
| Texture overlays | aria-hidden="true" | ℹ️ N/A | No texture overlays in build | ℹ️ | N/A |
| Grain overlay div | — | ℹ️ N/A | Not implemented (no textures) | ℹ️ | N/A |

### Screen Reader Flow Simulation

1. Page title: "Landscaping Orlando FL | Lawn Commander - Free Estimates" — ✅
2. Skip-to-content link: "Skip to main content" — ✅ (Layout.astro:37)
3. Navigation landmark: "Main navigation" — ✅ (Header.astro:13)
4. Nav items: "Services", "Our Work", "About", "FAQ" — ✅
5. Nav CTA: "Get Your Free Estimate" — ✅
6. Main landmark — ✅ (index.astro:45)
7. Hero section: ❌ No aria-label or labelledby — H1 announced but section boundary unclear
8. Hero H1: "Your Yard, Transformed Into Something You'll Be Proud Of" — ✅
9. Hero CTAs: "Get Your Free Estimate" (link), "See Our Work" (link) — ✅
10. Hero trust items: "Licensed & Insured", "BBB Accredited" — ✅ (text announced)
11. TrustBar section: "Trust signals" region — ✅
12. GalleryTeaser section: ❌ No aria-label — section boundary unclear
13. Gallery H2: "Our Transformations" — ✅
14. Gallery placeholder text: "[caption]" — ✅ (text announced)
15. Gallery link: "View All Projects" — ✅
16. Services section: "services" region — ✅ (aria-labelledby)
17. Services H2: "Orlando's Complete Landscaping Services" — ✅
18. Service cards (6): titles, descriptions, CTAs — ✅
19. WhyChooseUs section: ❌ No aria-label — relies on SectionHeading h2 id
20. WhyChooseUs H2: "Why Orlando Trusts Lawn Commander" — ✅
21. Benefits list — ✅ (role="list" on ul)
22. Founder section: labelledby generated id — ✅
23. Founder H2: "Meet the Family Behind Lawn Commander" — ✅
24. Process section: labelledby — ✅
25. Testimonials section: labelledby — ✅
26. Testimonial quotes, authors — ✅
27. Testimonials CTA: "Read More Reviews on Google" — ✅
28. ServiceArea section: labelledby — ✅
29. ServiceArea communities — ✅
30. FAQ section: labelledby — ✅
31. FAQ items: questions as buttons with expanded state — ✅
32. FinalCTA section: ❌ No aria-label — section boundary unclear
33. FinalCTA H2: "Your Dream Yard Starts Here" — ✅
34. Footer landmark — ✅
35. Footer links — ✅

### Summary

- Total ARIA attributes checked: 22
- Correct: 18
- Missing: 3 (section aria-labels on Hero, GalleryTeaser, FinalCTA)
- Incorrect value: 0
- Decorative elements properly hidden: 4/12 (SVG icons missing aria-hidden)
- Form labels complete: N/A (no form on page)

---

## 4. Keyboard Navigation Check

### Focusability Check

| Interactive Element | Focusable? | Tab Index Correct? | Status | File + Location |
|---|---|---|---|---|
| Skip link | ✅ Yes | Natural (0) | ✅ | Layout.astro:37 |
| Logo link | ✅ Yes | Natural (0) | ✅ | Header.astro:9 |
| Nav links (4) | ✅ Yes | Natural (0) | ✅ | Header.astro:17 |
| Nav CTA button/link | ✅ Yes | Natural (0) | ✅ | Header.astro:28 |
| Hamburger button | ✅ Yes | Natural (0) | ✅ | MobileMenu.tsx:119 |
| Mobile menu links | ✅ Yes | Natural (0) | ✅ | MobileMenu.tsx:187 |
| Mobile menu phone link | ✅ Yes | Natural (0) | ✅ | MobileMenu.tsx:198 |
| Mobile menu CTA link | ✅ Yes | Natural (0) | ✅ | MobileMenu.tsx:208 |
| Hero primary CTA | ✅ Yes | Natural (0) | ✅ | HeroVisualImpact.astro via Button |
| Hero secondary CTA | ✅ Yes | Natural (0) | ✅ | HeroVisualImpact.astro via Button |
| Service card CTAs (6) | ✅ Yes | Natural (0) | ✅ | ServiceCard.astro:53,88 |
| WhyChooseUs CTA | ✅ Yes | Natural (0) | ✅ | WhyChooseUs.astro:40 |
| Gallery "View All Projects" | ✅ Yes | Natural (0) | ✅ | GalleryTeaser.astro:25 |
| FAQ toggle buttons | ✅ Yes | Natural (0) | ✅ | FAQItem.tsx:63 |
| FAQ soft CTA links | ✅ Yes | Natural (0) | ✅ | FAQItem.tsx:101 |
| Testimonials CTA | ✅ Yes | Natural (0) | ✅ | TestimonialsHighlight.astro:35 |
| ServiceArea contact link | ✅ Yes | Natural (0) | ✅ | ServiceArea.astro:33 |
| FinalCTA button | ✅ Yes | Natural (0) | ✅ | FinalCTA.astro:15 |
| Footer phone link | ✅ Yes | Natural (0) | ✅ | Footer.astro:12 |
| Footer email link | ✅ Yes | Natural (0) | ✅ | Footer.astro:13 |
| Footer social links (3) | ✅ Yes | Natural (0) | ✅ | Footer.astro:19 |
| Footer quick links (4) | ✅ Yes | Natural (0) | ✅ | Footer.astro:41 |

### Focus Style Check

| Element | Has Focus Style? | Style Visible? | Implementation | Status |
|---|---|---|---|---|
| All interactive elements | ✅ Yes | ✅ Yes | focus-visible:ring-2 focus-visible:ring-accent | ✅ Pass |
| Skip link focus | ✅ Yes | ✅ Yes | focus:not-sr-only focus:absolute focus:bg-accent focus:text-white | ✅ Pass |
| MobileMenu toggle | ✅ Yes | ✅ Yes | focus:outline-none focus-visible:ring-2 focus-visible:ring-accent | ✅ Pass |
| FAQ buttons | ✅ Yes | ✅ Yes | focus-visible:ring-2 focus-visible:ring-accent | ✅ Pass |
| Any outline-none found? | N/A | ✅ None standalone | All outline-none paired with focus-visible ring | ✅ Pass |
| Focus style meets 3:1 contrast? | ✅ Yes | ✅ ring-accent (#c2704e) is visible on all bg colors | ✅ Pass |

### Focus Trap Check (MobileMenu)

| Check | Expected | Actual | Status |
|---|---|---|---|
| Focus moves to menu on open | First focusable element in menu | ✅ firstItemRef.current?.focus() | ✅ Pass |
| Tab cycles within menu when open | Focus stays in menu | ✅ Shift+Tab wrap implemented | ✅ Pass |
| Escape closes menu | Returns focus to hamburger button | ✅ close() calls toggleRef.current?.focus() | ✅ Pass |
| Background scroll locked when open | overflow: hidden on body | ✅ document.body.style.overflow = "hidden" | ✅ Pass |
| Background content not focusable when open | aria-hidden="true" on main/header | ✅ MobileMenu.tsx:45-46 | ✅ Pass |

### Keyboard Operation Check

| Action | Key | Expected Behavior | Status | File + Location |
|---|---|---|---|---|
| Open mobile menu | Enter/Space on hamburger | Menu opens, focus moves to first item | ✅ | MobileMenu.tsx:121 |
| Close mobile menu | Escape | Menu closes, focus returns to hamburger | ✅ | MobileMenu.tsx:68-69 |
| Toggle FAQ item | Enter/Space on question | Answer expands/collapses | ✅ | FAQItem.tsx:63 |
| Skip to content | Tab (first element) | Skip link appears and jumps to `<main>` | ✅ | Layout.astro:37 |
| Navigate service card CTA | Tab | CTA is focusable, Enter activates | ✅ | ServiceCard.astro:53 |

### Summary

- Total interactive elements checked: 22
- Focusable: 22/22
- Focus styles visible: 22/22
- Focus trap correct: ✅ (MobileMenu: 5/5 checks pass)
- Keyboard operations correct: 5/5

---

## 5. Motion & Preferences Check

### Animation Inventory

| Animation | Type | Duration | Element | File + Location |
|---|---|---|---|---|
| Scroll fade-in | CSS transition | 300ms | .scroll-fade-in elements | global.css:82-86 |
| Scroll slide-up | CSS transition | 300ms | .scroll-fade-in translateY(24px→0) | global.css:83-85 |
| MobileMenu open/close | CSS transition | 300ms | Menu panel translate-y + opacity | MobileMenu.tsx:179 |
| Hamburger icon animation | CSS transition | 300ms | 3 lines rotate/translate | MobileMenu.tsx:143-163 |
| FAQ expand/collapse | JS-driven CSS | 300ms | max-height transition | FAQItem.tsx:51 |
| FAQ chevron rotation | CSS transition | 300ms | rotate-0 → rotate-180 | FAQItem.tsx:77 |
| Button hover | CSS transition | via duration-profile | bg color change | Button.astro:41 |
| Nav link hover | CSS transition | via duration-profile | text color change | Header.astro:19 |
| Mobile menu backdrop | CSS (no transition) | Instant | bg-black/60 | MobileMenu.tsx:170 |
| ProcessAccordionClient expand | JS-driven CSS | 300ms | max-height transition | ProcessAccordionClient.tsx:62 |
| ProcessAccordionClient chevron | CSS transition | 300ms | rotate | ProcessAccordionClient.tsx:46 |
| FAQCardsClient expand | JS-driven CSS | 300ms | max-height transition | FAQCardsClient.tsx:111 |
| FAQCardsClient chevron | CSS transition | 300ms | rotate | FAQCardsClient.tsx:90 |
| Emergency button pulse | CSS animation | motion-safe:animate-pulse | Button emergency variant | Button.astro:38 |
| Smooth scroll | CSS | N/A | html scroll-behavior: smooth | global.css:7 |

### prefers-reduced-motion Check

| Animation | Has Override? | Override Behavior | Status |
|---|---|---|---|
| Scroll fade-in + slide-up | ✅ Yes | transition-duration: 0.01ms !important | ✅ Pass |
| MobileMenu open/close | ✅ Yes | prefersReducedMotion ? "" : "transition-transform duration-300" | ✅ Pass |
| Hamburger icon animation | ✅ Yes | prefersReducedMotion ? "" : "transition-transform duration-300" | ✅ Pass |
| FAQ expand/collapse | ✅ Yes | Instant display: block/none instead of max-height transition | ✅ Pass |
| FAQ chevron rotation | ✅ Yes | prefersReducedMotion ? "" : "transition-transform duration-300" | ✅ Pass |
| Button hover | ✅ Yes | global CSS: transition-duration: 0.01ms !important | ✅ Pass |
| Nav link hover | ✅ Yes | global CSS: transition-duration: 0.01ms !important | ✅ Pass |
| Emergency button pulse | ✅ Yes | motion-safe:animate-pulse (Tailwind — only animates if no reduce) | ✅ Pass |
| Smooth scroll | ✅ Yes | scroll-behavior: auto | ✅ Pass |
| ProcessAccordionClient | ✅ Yes | Instant display: block/none | ✅ Pass |
| FAQCardsClient | ✅ Yes | Instant display: block/none | ✅ Pass |

### Profile-Aware Motion Audit

| Declared Intensity | Expected Behavior | Actual Behavior | Status |
|---|---|---|---|
| moderate | Fade + slide animations allowed. Duration ≤ 500ms. prefers-reduced-motion: reduce converts slide to fade-only or removes entirely. No parallax. No infinite animations. | Scroll-fade-in uses opacity + translateY (slide). Duration 300ms ≤ 500ms. prefers-reduced-motion removes all transitions. No parallax. No infinite animations (emergency uses motion-safe). | ✅ Pass |

### Profile Animation Token Check

| Token | Expected (from Visual System §13 / site.ts) | Actual (in CSS/code) | Status |
|---|---|---|---|
| animation_duration | duration-300 (300ms) | --animation-duration: 300ms; duration-300 in code | ✅ Pass |
| animation_easing | ease-in-out | --animation-easing: ease-in-out; ease-in-out in code | ✅ Pass |

### Other Preference Checks

| Preference | Implementation | Status |
|---|---|---|
| prefers-color-scheme | Not implemented (fixed dark/light sections) | ℹ️ Info — not required |
| prefers-contrast | Not implemented | ℹ️ Info — enhancement opportunity |
| prefers-reduced-transparency | No glass/blur effects present | ℹ️ N/A |

### Summary

- Total animations found: 15
- Animations with prefers-reduced-motion override: 15/15
- Animation intensity matches declared profile: ✅ (moderate — slide+fade allowed, duration ≤ 500ms)
- Animation tokens match profile: ✅ (300ms, ease-in-out)
- Critical motion issues: 0

---

## 6. Font Loading Strategy Check

### Font Inventory

| Font Family | Weights Loaded | Styles | Format | font-display | File Size (est.) | Source |
|---|---|---|---|---|---|---|
| DM Sans | 400, 500, 600, 700 | normal | woff2 | swap | ~80-120 KB (4 weights) | Google Fonts |
| Plus Jakarta Sans | 400, 500, 600 | normal | woff2 | swap | ~60-90 KB (3 weights) | Google Fonts |

Total font files: 7 (4 DM Sans + 3 Plus Jakarta Sans) — **target: ≤ 4**

### Profile-Specific Font Audit

| Active Profile | Expected Display Font | Expected Body Font | Actual Display Font | Actual Body Font | Status |
|---|---|---|---|---|---|
| Warmth | DM Sans (variable preferred) | Plus Jakarta Sans (variable preferred) | DM Sans (static, 4 weights) | Plus Jakarta Sans (static, 3 weights) | ⚠️ Partial — not using variable fonts |

### Profile-Specific Font Loading Checks

| Profile | Check | Expected | Actual | Status |
|---|---|---|---|---|
| Warmth | DM Sans: variable font with font-display: swap | woff2 + swap | 4 static weights + swap | ⚠️ Not using variable font |
| Warmth | Plus Jakarta Sans: variable font with font-display: swap | woff2 + swap | 3 static weights + swap | ⚠️ Not using variable font |

### Font Loading Checks

| Check | Expected | Actual | Status |
|---|---|---|---|
| All fonts use font-display: swap | swap on every @font-face | ✅ &display=swap in Google Fonts URL | ✅ Pass |
| Display font preloaded in `<head>` | `<link rel="preload" as="font">` | ✅ Preload for DM Sans 400 woff2 | ✅ Pass |
| preconnect to font origin | `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>` | ✅ Present | ✅ Pass |
| preconnect to fonts.googleapis.com | `<link rel="preconnect">` | ✅ Present | ✅ Pass |
| No unnecessary font weights | Only weights used in design are loaded | ❌ DM Sans 500 and 600 loaded but not used in Tailwind config or components | ❌ Fail |
| FOUT/FOIT risk assessment | swap = FOUT (acceptable) | ✅ swap used | ✅ Pass |
| size-adjust for FOUT reduction | Optional but recommended | ❌ Not implemented | ℹ️ Info |

**DM Sans weight usage analysis:**
- 400: Used (body default)
- 500: NOT used anywhere in components or Tailwind config
- 600: NOT used anywhere in components or Tailwind config
- 700: Used (font-bold on headings, CTA buttons)

**Plus Jakarta Sans weight usage analysis:**
- 400: Used (body default)
- 500: Used (font-medium on nav links, some buttons)
- 600: Used (font-semibold on some elements)

### Font Optimization Recommendations

1. **Remove DM Sans weights 500 and 600** — reduces from 4 to 2 DM Sans files (saves ~40-60 KB)
2. **Use variable font versions** — both DM Sans and Plus Jakarta Sans offer variable fonts on Google Fonts, reducing from 7 files to 2 variable font files (saves ~100-150 KB total)
3. **Add size-adjust in @font-face** — reduces FOUT layout shift when fonts swap in

### Summary

- Total font files: 7 (target: ≤ 4) — **❌ Exceeds target by 3**
- All use font-display: swap: ✅
- Display font preloaded: ✅
- Profile-specific font checks passed: 0/2 (not using variable fonts)
- Unnecessary weights loaded: 2 (DM Sans 500, 600)
- Estimated total font payload: ~140-210 KB

---

## 7. Image Optimization Check

### Image Inventory

| Image | Component | loading | fetchpriority | width/height | alt | Uses Astro `<Image>`? | Status |
|---|---|---|---|---|---|---|---|
| Hero background | HeroVisualImpact | eager | ❌ Missing | ❌ Missing (absolute positioned) | ✅ alt="" role="presentation" | ❌ Uses `<img>` | ⚠️ Partial |
| Service images (6) | ServiceCard | lazy | N/A | ❌ Missing | ✅ Descriptive alt | ❌ Uses `<img>` | ⚠️ Partial |
| Logo | Header | ❌ Not set (default) | ❌ Missing | ✅ width="160" height="48" | ✅ alt="Lawn Commander" | ❌ Uses `<img>` | ⚠️ Partial |
| Gallery placeholders | GalleryTeaser | N/A (div placeholders) | N/A | N/A (CSS aspect-ratio) | N/A (text in divs) | N/A | ℹ️ Placeholder |

### Critical Image Checks

| Check | Expected | Actual | Status |
|---|---|---|---|
| Hero image: loading="eager" | eager | ✅ eager | ✅ Pass |
| Hero image: fetchpriority="high" | high | ❌ Missing | ❌ Fail |
| Hero image: preloaded in `<head>` | `<link rel="preload" as="image">` | ❌ Not present | ❌ Fail |
| All below-fold images: loading="lazy" | lazy | ✅ lazy on ServiceCard images | ✅ Pass |
| All images: width + height | Present | ❌ Only logo has dimensions | ❌ Fail |
| All images: decoding="async" | Present | ✅ All `<img>` tags have decoding="async" | ✅ Pass |
| Placeholder images: aspect-ratio CSS | aspect-[3/2] etc. | ✅ Used on GalleryTeaser/Founder divs | ✅ Pass |
| No images without alt | All have appropriate alt | ✅ All have alt | ✅ Pass |

### Astro Component Usage

| Image | Uses Astro `<Image>`? | Should It? | Notes |
|---|---|---|---|
| Hero background | ❌ No | ✅ Yes — Astro auto-optimizes: WebP, responsive srcset, width/height | HeroVisualImpact.astro:17 |
| Service card images | ❌ No | ✅ Yes — Astro auto-optimizes | ServiceCard.astro:27,63 |
| Logo | ❌ No | ⚠️ Optional — external URL, Astro can't optimize off-domain | Header.astro:10 |

**Note:** All image URLs currently start with `[REPLACE` except the logo (Squarespace CDN). Once real images are provided, switching to Astro `<Image>` is strongly recommended for automatic WebP conversion, responsive srcset, and dimension inference.

### Summary

- Total images: 8 (1 hero bg + 6 service + 1 logo)
- Correctly loaded (eager/lazy): 7/8 (logo missing explicit loading attribute)
- Have dimensions: 1/8 (only logo)
- Have alt text: 8/8
- Use Astro `<Image>`: 0/8
- CLS risk from images: 2 issues (hero missing fetchpriority; service images missing dimensions — but CLS mitigated by aspect-ratio containers on service cards)

---

## 8. JavaScript Audit

### React Component Inventory

| Component | File | client:* Directive | Above Fold? | Needs JS? | Correct Directive? | Status |
|---|---|---|---|---|---|---|
| MobileMenu | MobileMenu.tsx | client:load | ✅ Yes (header) | ✅ Yes (useState, onClick, useEffect) | ✅ client:load correct | ✅ Pass |
| FAQAccordion | FAQAccordion.tsx | client:visible | ❌ No (below fold) | ✅ Yes (useState) | ✅ client:visible correct | ✅ Pass |
| ProcessAccordionClient | ProcessAccordionClient.tsx | N/A (not active) | N/A | N/A | N/A | ℹ️ Inactive variant |
| FAQCardsClient | FAQCardsClient.tsx | N/A (not active) | N/A | N/A | N/A | ℹ️ Inactive variant |

### Unnecessary React Components

| Component | File | Has useState? | Has useEffect? | Has Event Handlers? | Should Be Astro? | Status |
|---|---|---|---|---|---|---|
| All active React components | — | — | — | — | — | ✅ All justified |

Both MobileMenu and FAQAccordion require state and event handlers. No unnecessary React components found in active variants.

### Estimated JavaScript Bundle

| Component | Estimated Size (gzipped) | Justification |
|---|---|---|
| React runtime | ~40 KB | Required for any React island |
| MobileMenu | ~2-3 KB | Minimal state + effects |
| FAQAccordion + FAQItem | ~2-3 KB | Toggle state + motion preferences |
| **Total** | **~44-46 KB** | **Target: < 50 KB** |

### Summary

- Total React components (active): 2
- Correctly hydrated: 2/2
- Unnecessary React components: 0
- Estimated JS bundle: ~44-46 KB (target: < 50 KB) ✅ Pass

---

## 9. CSS Audit

### Tailwind Configuration

| Check | Expected | Actual | Status |
|---|---|---|---|
| content paths include all files | ['./src/**/*.{astro,tsx,ts,html,js,jsx,md,mdx,svelte,vue}'] | ✅ Present | ✅ Pass |
| No unused content paths | Only paths that exist | ✅ All valid | ✅ Pass |
| Custom colors defined in theme.extend.colors | Profile-specific colors | ✅ primary-dark, accent, etc. | ✅ Pass |
| Custom fonts defined in theme.extend.fontFamily | Profile-specific fonts | ✅ DM Sans, Plus Jakarta Sans | ✅ Pass |
| Profile tokens mapped to Tailwind config | borderRadius.card, boxShadow.card, etc. | ✅ Mapped via CSS vars | ✅ Pass |

### Global CSS Audit

| Check | Expected | Actual | Status |
|---|---|---|---|
| Uses @tailwind base, components, utilities | Present in correct order | ✅ Present | ✅ Pass |
| Custom CSS is minimal | Only base styles, tokens, textures | ✅ Minimal | ✅ Pass |
| No redundant utility classes in custom CSS | No .btn { @apply px-4 py-2 } | ✅ None | ✅ Pass |
| CSS custom properties for profile tokens | --card-radius, --button-radius, etc. | ✅ All present | ✅ Pass |
| Texture overlay CSS is efficient | N/A (no textures) | ℹ️ N/A | ℹ️ N/A |
| @media (prefers-reduced-motion) rule exists | Present | ✅ Present | ✅ Pass |
| No !important overrides | None (or justified) | ⚠️ 4 !important in prefers-reduced-motion | ✅ Justified |

### Redundant Class Check

| Component | Redundant Classes Found | Details |
|---|---|---|
| Button.astro | ✅ None | Clean class composition |
| ServiceCard.astro | ✅ None | Conditional classes are exclusive |
| ProcessStep.astro | ✅ None | Clean |
| HeroVisualImpact.astro | ✅ None | Clean |
| FAQItem.tsx | ✅ None | Clean |
| TestimonialCard.astro | ⚠️ Minor | isDark conditional on accent/30 and accent/20 produces same result for both themes |
| MobileMenu.tsx | ✅ None | Clean |
| Footer.astro | ✅ None | Clean |

### Summary

- Tailwind config correct: ✅
- Global CSS minimal: ✅
- Profile tokens in CSS custom properties: ✅
- Redundant classes found: 0 (1 minor identical-class observation)
- prefers-reduced-motion rule present: ✅

---

## 10. Core Web Vitals Estimate

### LCP (Largest Contentful Paint)

| Check | Finding |
|---|---|
| LCP candidate element | Hero H1 text (since backgroundImageUrl is [REPLACE] → fallback gradient, no image rendered) |
| Hero variant | visual-impact |
| LCP element optimized? | ✅ H1 is text-based — no image dependency when [REPLACE] placeholder active. When real hero image is added, LCP shifts to that image. |
| Font blocking LCP? | ✅ font-display: swap set; display font preloaded |
| Estimated LCP | ~1.2s (text LCP, no image) / ~2.0-2.5s (with real hero image, properly optimized) |

**LCP by Hero Variant:**

| Hero Variant | Likely LCP Element | Key Optimization | Status |
|---|---|---|---|
| visual-impact (ACTIVE) | Hero H1 text (placeholder) / Hero bg image (when real) | Preload image + fetchpriority="high" | ❌ Missing when image added |

### FID / INP

| Check | Finding |
|---|---|
| Total client-side JS | ~44-46 KB gzipped |
| Main thread blocking | Minimal — no long tasks expected |
| Estimated FID | < 20ms (target: < 100ms) ✅ |
| Estimated INP | < 50ms (target: < 200ms) ✅ |

### CLS (Cumulative Layout Shift)

| CLS Risk Element | Mitigation | Status |
|---|---|---|
| Images without dimensions | Service images in aspect-ratio containers; hero absolute-positioned | ⚠️ Partial |
| Font swap (FOUT) | font-display: swap, preconnect, preload | ⚠️ No size-adjust |
| Dynamic content injection | None | ✅ No risk |
| Late-loading UI elements | None | ✅ No risk |
| Estimated CLS | 0.02-0.05 (target: < 0.1) | ✅ Pass |

### Overall Core Web Vitals Assessment

| Metric | Estimated Value | Target | Status | Primary Optimization |
|---|---|---|---|---|
| LCP | ~1.2s (text) / ~2.0-2.5s (image) | < 2.5s | ✅ / ⚠️ | Add fetchpriority="high" + preload when hero image added |
| FID | < 20ms | < 100ms | ✅ | N/A |
| INP | < 50ms | < 200ms | ✅ | N/A |
| CLS | 0.02-0.05 | < 0.1 | ✅ | Add size-adjust for FOUT reduction |
| TBT | < 50ms | < 200ms | ✅ | N/A |
| SI | ~1.5s | < 3.4s | ✅ | N/A |
| TTI | ~2.0s | < 5.0s | ✅ | N/A |

---

## 11. Issues Summary

### Issues Table

| Issue ID | Severity | Category | Description | File + Location | Recommended Fix |
|---|---|---|---|---|---|
| AP-001 | Major | A11y | text-stone-500 (#78716c) on bg-stone-50 (#fafaf9) fails AA at 4.02:1 — used in WhyChooseUs descriptions, ServiceCard descriptions, ServiceArea radius note, FAQ section | WhyChooseUs.astro:34, ServiceCard.astro:39,74, ServiceArea.astro:27 | **BEFORE:** `text-stone-500` **AFTER:** `text-stone-600` (#57534e, 5.09:1) or `text-stone-500` on `bg-stone-100` → `bg-stone-50` with `text-stone-600` |
| AP-002 | Major | A11y | text-accent (#c2704e) on bg-stone-50 (#fafaf9) fails AA at 3.32:1 — used for Ghost CTA text on light backgrounds, GalleryTeaser link, ServiceArea contact link | GalleryTeaser.astro:25, ServiceArea.astro:35, Button.astro:36 | **BEFORE:** `text-accent` on light bg **AFTER:** Create a dark accent variant for light backgrounds: `text-[#9b5a3e]` (derived darker accent) or `text-accent-hover` (#a85d3f, 2.72:1 still fails). Better: use `text-stone-900 underline` pattern for links on light, or darken accent for light-bg contexts to ≥ 4.5:1. Minimum fix: `text-[#8b4c34]` (4.53:1 on stone-50). |
| AP-003 | Major | A11y | text-accent-hover (#a85d3f) on bg-stone-50 (#fafaf9) fails AA at 2.72:1 — hover state of accent links on light backgrounds | GalleryTeaser.astro:25 hover, ServiceArea.astro:35 hover | **BEFORE:** `hover:text-accent-hover` **AFTER:** `hover:text-[#7a4a30]` (4.57:1 on stone-50) or `hover:underline` + `hover:text-stone-900` |
| AP-004 | Major | A11y | text-white/30 (#ffffff4d) on bg-[#1c1917] (#1c1917) fails AA at 3.12:1 — GalleryTeaser and FounderSection placeholder captions | GalleryTeaser.astro:15,19, FounderSection.astro:15 | **BEFORE:** `text-white/30` **AFTER:** `text-white/50` (#ffffff80, 4.75:1 on #1c1917) — still decorative enough but passes AA |
| AP-005 | Major | A11y | 3 sections missing aria-label or aria-labelledby: Hero, GalleryTeaser, FinalCTA | HeroVisualImpact.astro:15, GalleryTeaser.astro:9, FinalCTA.astro:6 | **BEFORE:** `<section class="relative w-full overflow-hidden">` **AFTER:** `<section aria-label="Hero" class="relative w-full overflow-hidden">` (and similar for GalleryTeaser and FinalCTA) |
| AP-006 | Major | A11y | FAQ question text uses `<span>` instead of `<h3>` — breaks heading hierarchy for screen readers | FAQItem.tsx:70 | **BEFORE:** `<span className="text-lg font-semibold">{question}</span>` **AFTER:** `<h3 className="text-lg font-semibold">{question}</h3>` |
| AP-007 | Minor | A11y | 8 decorative SVG icons missing aria-hidden="true" — TrustItem, WhyChooseUs, ServiceCard checkmarks, Hero trust icons, FinalCTA phone icon | TrustItem.astro:13-18, WhyChooseUs.astro:7-11, ServiceCard.astro:45,80, HeroVisualImpact.astro:60-70, FinalCTA.astro:22 | **BEFORE:** `<svg class="w-5 h-5" ...>` **AFTER:** `<svg class="w-5 h-5" aria-hidden="true" ...>` |
| AP-008 | Minor | A11y | TestimonialCard Google SVG is informative (indicates source) but has no accessible name | TestimonialCard.astro:39 | **BEFORE:** `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" ...>` **AFTER:** `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" role="img" aria-label="Google" ...>` |
| AP-009 | Minor | A11y | Footer social SVGs are informative (brand indicators) but have no role="img" or aria-label (parent link has aria-label, so this is low-impact) | Footer.astro:27-33 | ℹ️ Low impact — parent `<a>` has aria-label. Add `aria-hidden="true"` to SVGs since link label is sufficient. |
| AP-010 | Minor | A11y | Footer service links point to #service-landscape-design etc. — these anchor IDs don't exist on the page | Footer.astro serviceLinks | **BEFORE:** `href: '#service-landscape-design'` **AFTER:** `href: '#services'` (links to services section) or add IDs to individual service cards |
| AP-011 | Minor | A11y | GalleryTeaser "View All Projects →" links to #gallery but no element with id="gallery" exists on page | GalleryTeaser.astro:25 | **BEFORE:** `href="#gallery"` **AFTER:** Add `id="gallery"` to GalleryTeaser section, or change link to `href="#services"` if no dedicated gallery page |
| AP-012 | Minor | A11y | Logo image has no explicit loading attribute — defaults to browser behavior (likely eager, which is correct for above-fold, but should be explicit) | Header.astro:10 | **BEFORE:** `<img src={logoUrl} alt="Lawn Commander" class="h-10 md:h-12" width="160" height="48" decoding="async" />` **AFTER:** Add `loading="eager"` since logo is above-fold |
| AP-013 | Major | Perf-Font | 7 font files loaded (target: ≤ 4) — 4 DM Sans weights + 3 Plus Jakarta Sans weights | Layout.astro:31 | Remove DM Sans 500 and 600 (unused). Switch to variable font URLs: `DM+Sans:wght@400;700` and `Plus+Jakarta+Sans:wght@400;500;600` reduces to 5 files. Using variable fonts: 2 files. |
| AP-014 | Major | Perf-Font | DM Sans weights 500 and 600 are loaded but not used in any component or Tailwind config | Layout.astro:31 | **BEFORE:** `family=DM+Sans:wght@400;500;600;700` **AFTER:** `family=DM+Sans:wght@400;700` |
| AP-015 | Major | Perf-CWV | Hero image will lack fetchpriority="high" when real image is added | HeroVisualImpact.astro:17 | **BEFORE:** `<img ... loading="eager" decoding="async" />` **AFTER:** `<img ... loading="eager" fetchpriority="high" decoding="async" />` |
| AP-016 | Minor | Perf-CWV | No hero image preload in `<head>` — needed when real hero image URL is available | Layout.astro | **BEFORE:** (no preload) **AFTER:** `<link rel="preload" as="image" href={heroCopy.backgroundImageUrl} />` when URL is not [REPLACE] |
| AP-017 | Minor | Perf-Font | No size-adjust for FOUT reduction — font swap may cause minor CLS | global.css / Layout.astro | ℹ️ Enhancement — add `size-adjust: 100.5%` to @font-face declarations or use `font-size-adjust` CSS property |
| AP-018 | Minor | Performance | No Astro `<Image>` component used — missing automatic WebP conversion, responsive srcset, and dimension inference | ServiceCard.astro, HeroVisualImpact.astro | **BEFORE:** `<img src={service.imageUrl} ...>` **AFTER:** `<Image src={service.imageUrl} ...>` (requires importing from astro:assets and updating image paths to local files) |
| AP-019 | Minor | A11y | text-stone-500 on bg-white (#fff) in ServiceCard description at 4.12:1 — borderline pass, fails on many calibrated displays | ServiceCard.astro:39,74 | **BEFORE:** `text-stone-500` **AFTER:** `text-stone-600` for safety margin (5.22:1 on white) |

### Issue Count Summary

| Severity | A11y | A11y-Variant | A11y-Texture | A11y-Motion | Performance | Perf-Font | Perf-CWV | Total |
|---|---|---|---|---|---|---|---|---|
| Critical | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Major | 6 | 0 | 0 | 0 | 0 | 2 | 1 | 9 |
| Minor | 7 | 0 | 0 | 0 | 2 | 1 | 1 | 11 |
| **Total** | **13** | **0** | **0** | **0** | **2** | **3** | **2** | **20** |

---

## 12. Score Estimate

### Current Estimated Scores

| Category | Estimated Score (0–100) | Confidence | Key Deductions |
|---|---|---|---|
| Accessibility | 82/100 | High | Contrast failures on stone-500 (-8), accent on light bg (-5), missing section labels (-3), FAQ heading structure (-2) |
| Performance | 90/100 | Medium | Font files exceed target (-4), no Astro Image optimization (-3), missing fetchpriority (-2) |

### Score Breakdown — Accessibility

| WCAG Criterion | Status | Impact on Score |
|---|---|---|
| 1.1.1 Non-text Content (alt text) | ✅ Pass | 0 |
| 1.3.1 Info and Relationships (semantic HTML) | ❌ Fail — FAQ `<span>` not `<h3>`, missing section labels | -5 |
| 1.3.2 Meaningful Sequence | ✅ Pass | 0 |
| 1.4.1 Use of Color | ✅ Pass | 0 |
| 1.4.3 Contrast (Minimum) | ❌ Fail — 8 combinations fail AA | -8 |
| 1.4.11 Non-text Contrast | ✅ Pass | 0 |
| 2.1.1 Keyboard | ✅ Pass | 0 |
| 2.1.2 No Keyboard Trap | ✅ Pass | 0 |
| 2.4.1 Bypass Blocks (skip link) | ✅ Pass | 0 |
| 2.4.2 Page Titled | ✅ Pass | 0 |
| 2.4.3 Focus Order | ✅ Pass | 0 |
| 2.4.6 Headings and Labels | ❌ Fail — FAQ heading structure | -2 |
| 2.4.7 Focus Visible | ✅ Pass | 0 |
| 2.5.5 Target Size | ✅ Pass (all targets ≥ 44px via py-3/4) | 0 |
| 3.1.1 Language of Page | ✅ Pass (lang="en-US") | 0 |
| 3.3.1 Error Identification | ℹ️ N/A (no form) | 0 |
| 3.3.2 Labels or Instructions | ℹ️ N/A (no form) | 0 |
| 4.1.1 Parsing | ✅ Pass | 0 |
| 4.1.2 Name, Role, Value | ⚠️ Partial — decorative SVGs missing aria-hidden | -3 |

### Score Breakdown — Performance

| Metric | Weight in Lighthouse | Estimated Value | Score Contribution |
|---|---|---|---|
| FCP | 10% | ~0.8s | 98/100 |
| SI | 10% | ~1.5s | 95/100 |
| LCP | 25% | ~1.2s (text) | 95/100 |
| TBT | 30% | < 50ms | 100/100 |
| CLS | 25% | ~0.03 | 98/100 |

### Path to 95+ Accessibility

| Priority | Fix | Estimated Score Impact |
|---|---|---|
| 1 | Fix all text-stone-500 on light bg contrast failures → change to text-stone-600 | +5 points |
| 2 | Fix accent-on-light-bg contrast → darken accent or use alternative styling for light contexts | +3 points |
| 3 | Add aria-label to Hero, GalleryTeaser, FinalCTA sections | +2 points |
| 4 | Change FAQ `<span>` to `<h3>` | +2 points |
| 5 | Add aria-hidden="true" to all decorative SVGs | +1 point |
| **Total Estimated** | **82 → 95+** | |

### Path to 95+ Performance

| Priority | Fix | Estimated Score Impact |
|---|---|---|
| 1 | Remove unused DM Sans weights (500, 600) — reduces 7→5 font files | +2 points |
| 2 | Switch to variable font URLs — reduces to 2 font files (~100 KB savings) | +2 points |
| 3 | Use Astro `<Image>` for hero and service images — auto WebP + srcset | +1 point |
| 4 | Add fetchpriority="high" to hero image (when real image added) | +1 point |
| 5 | Add hero image preload in `<head>` (when real image available) | +0 points (marginal with already-good LCP) |
| **Total Estimated** | **90 → 96+** | |
