# Landing Plan: Lawn Commander LLC

## 1. Section Sequence & Hero Variant Selection

### Section Sequence Template

**Business Niche:** Visual Trades — Landscaping [FROM RESEARCH — Section 1]

**Selected Template:** Visual Trades

**Template Adaptation Notes:**

The Visual Trades template sequence is: Hero → Gallery Teaser → Services → Before / After → Seasonal Info / Calendar → Process → Reviews / Testimonials → Service Area → FAQ → Final CTA → Footer.

Adaptations made:

1. **Before / After section REMOVED** — While the Before→After framework is the selected message framework, there is no structured before/after image content available from the business (Research Section 16, Gap #11: "No before/after structured content"). The Gallery Teaser already fulfills the visual proof role using the existing Instagram project photos. Removing this section avoids an empty section with placeholder-only content. [FROM RESEARCH — Sections 16, 21]

2. **Seasonal Info / Calendar section REMOVED** — The business does not publish seasonal service calendars, seasonal promotions, or time-sensitive offers (Research Section 10: "No promotions/offers found"). Including this section without data would create an empty placeholder section. [FROM RESEARCH — Sections 2, 10]

3. **Trust Bar section ADDED (between Hero and Gallery Teaser)** — The Visual Trades template does not include a Trust Bar, but the research identifies 5 trust items (licensed, free estimates, same-day quotes, residential & commercial, BBB) that must appear immediately after the hero to establish baseline credibility (Research Section 6: Trust Element #1 and #3; Content Strategy Section 3: Trust Bar conversion objective). The Trust Bar is a standard addition across all niches and is referenced in the Content Strategy's section plan. [FROM RESEARCH — Sections 6, 8; FROM CONTENT STRATEGY — Section 3]

4. **Why Choose Us section ADDED (between Services and Process)** — The Visual Trades template does not include a dedicated "Why Choose Us" section, but the Content Strategy explicitly assigns this section to communicate the primary differentiator (family business + design expertise) and addresses the two highest-severity objections (severity 5 and 4). Research Section 22 identifies the family-business angle as the primary differentiator (Uniqueness × Strength = 25). This section is critical for conversion and cannot be omitted. [FROM RESEARCH — Sections 8, 18, 22; FROM CONTENT STRATEGY — Sections 2, 6]

5. **About / Founder section ADDED (between Why Choose Us and Testimonials)** — The Content Strategy Section 9 recommends an about-section placement for the founder story. Research Section 19 confirms Founder/Family Reference: true. The testimonials reference "a very personable couple" and "family business," but the landing page needs a section to humanize this claim with founder details (names, photo, story). Data is partially missing — placeholders marked as [REPLACE]. [FROM RESEARCH — Section 19; FROM CONTENT STRATEGY — Section 9]

6. **Navigation / Header section ADDED (before Hero)** — A sticky header with navigation anchors and a CTA button is required for a single-page landing page. This is not in the niche template but is a universal requirement for landing page UX. [DESIGN DECISION — standard landing page convention]

**Final Section Sequence:**

1. Navigation (sticky header)
2. Hero
3. Trust Bar
4. Gallery Teaser
5. Services
6. Why Choose Us
7. About / Founder
8. Process
9. Testimonials
10. Service Area
11. FAQ
12. Final CTA
13. Footer

### Conditional Sections

| Conditional Section | Data Dependency | Research Source | Include? | Justification |
|---|---|---|---|---|
| About the Founder | founder_reference: true in Research §19 | Research §19 — Brand Voice Signals | YES | Founder/Family Reference is true. Testimonials reference "a very personable couple" and "family business." The primary differentiator (family business) requires a human face. Placeholders used for missing data (names, story, photo). [FROM RESEARCH — Section 19] |
| Service Area | Service area data exists | Research §1 — Service Areas | YES | "Orlando and Central Florida" is stated. Instagram hashtags reference Avalon Park. Content Strategy §7 assigns geographic modifiers. Partial data with [REPLACE] for specific community list. [FROM RESEARCH — Sections 1, 9, 21] |
| Pricing | Pricing data found on site | Research §2 — Services | NO | No pricing data exists anywhere on the site (Research §16, Gap #3). A pricing section without numbers is worse than no section. FAQ addresses pricing concerns verbally. [FROM RESEARCH — Sections 2, 16] |
| Emergency Badge / 24-7 Bar | Emergency service offered | Research §2 — Services | NO | No emergency or 24/7 service is offered. Landscaping is not an emergency service niche. [FROM RESEARCH — Section 2] |
| Certifications Display | Certifications found | Research §6 — Trust & Authority | NO | No industry certifications listed. Only licensing/insurance and BBB accreditation exist — these are handled in the Trust Bar. [FROM RESEARCH — Section 6] |
| Gallery Teaser | Portfolio/gallery found on site | Research §6 — Case Studies | YES | "Our Work" page features 10+ project photos with descriptions. Instagram integration provides visual proof. [FROM RESEARCH — Section 6] |
| Seasonal Info | Seasonal services or calendar | Research §2 — Services | NO | No seasonal calendar, promotions, or time-sensitive offers found. [FROM RESEARCH — Sections 2, 10] |
| Insurance Accepted | Insurance info found | Research §2 — Services | NO | Not applicable — landscaping does not accept insurance payments. [FROM RESEARCH — Section 2] |
| Before / After | Before/after content available | Research §6 — Case Studies | NO | No structured before/after content exists. Gallery Teaser serves the visual proof role using available project photos. [FROM RESEARCH — Section 16] |
| Brands / Equipment | Brand partnerships or equipment listed | Research §2 — Services | NO | No brand partnerships or equipment brands listed. [FROM RESEARCH — Section 2] |

**Conditional Sections Data Block (for the Builder):**

```
conditional_sections:
  has_founder_story: true
  has_service_area: true
  has_pricing: false
  has_emergency_service: false
  has_certifications: false
  has_gallery: true
  has_seasonal_angle: false
  has_insurance_info: false
  has_before_after: false
  has_brands_equipment: false
```

### Hero Variant Selection

**Selected Hero Variant:** A

**Variant Name:** Visual Impact

**Justification:** The Content Strategy Section 1 selects the Before→After message framework, which demands a Visual Impact hero (Hero A) per the Landing Planner rules. The Visual Impact hero is designed specifically for Before→After frameworks — it leads with the transformed state, using a full-bleed image to make the visitor feel the outcome before they see the process. The landscaping niche aligns perfectly with this variant: visual trades businesses sell transformations that must be seen, not described. The research identifies the hero service as Landscape Design & Installation (Research Section 2), which has the strongest visual transformation appeal. Hero A maximizes the emotional impact of showing a completed landscape transformation as the first thing the visitor sees. [FROM CONTENT STRATEGY — Section 1; FROM RESEARCH — Sections 1, 2]

**Hero Layout Description:** Full-bleed background image of a completed landscape transformation with a 60% dark overlay (bg-black/60) to ensure text readability. Headline centered, max-width 800px, positioned in the upper-center of the viewport. Subheadline below, max-width 600px, centered. Two CTA buttons side by side, centered below subheadline — primary "Get Your Free Estimate" (solid accent) and secondary "See Our Work" (ghost/outline). Two small trust signals anchored to the bottom of the hero viewport: "Licensed & Insured" and "BBB Accredited." The hero occupies full viewport height on desktop (min-h-screen) and minimum 80vh on mobile.

## 2. Niche Visual Parameters

**card_style:** elevated

**Selected Value:** elevated

**Justification:** The Warmth profile (landscaping niche → Profile B: Warmth per Niche-to-Profile Mapping Section 12) uses soft, diffused shadows and warm tones that feel approachable and human — matching the family business identity. Flat cards would feel too clinical for a business that sells warmth and personal care. Bordered cards would feel too corporate. Glass cards would feel too tech-forward. Elevated cards with soft shadows create the inviting, approachable feel that aligns with the brand. [FROM RESEARCH — Sections 1, 22; VISUAL SYSTEM — Section 12]

**Builder Implementation Note:** card_style: elevated → shadow-[0_2px_8px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.04)] on light sections. On dark sections, use bg-white/5 with border border-white/10 instead of shadow (shadows are ineffective on dark backgrounds). Card radius: rounded-2xl (16px per Warmth profile).

---

**image_treatment:** rounded

**Selected Value:** rounded

**Justification:** The Visual Trades niche default is full-bleed, but the Warmth profile's generous rounded corners (rounded-2xl) create the soft, approachable aesthetic that matches the brand identity. Full-bleed images would feel too editorial/stark for a family business. Rounded corners on images feel warmer and more inviting — aligning with the "knowledgeable neighbor" brand voice. The hero image is an exception — it remains full-bleed per the Visual Impact hero variant requirements. [VISUAL SYSTEM — Section 12; FROM RESEARCH — Section 7]

**Builder Implementation Note:** image_treatment: rounded → rounded-2xl on all in-section images. Hero background image remains full-bleed with overlay. Gallery teaser images get rounded-2xl. Service card images get rounded-2xl.

---

**section_transition:** gradient

**Selected Value:** gradient

**Justification:** The Visual Trades niche default is gradient, which creates smooth, flowing transitions between sections — matching the organic, natural quality of landscaping work. Hard cuts would feel too mechanical. Angled or wave dividers would feel too decorative for the premium restraint aesthetic. Gradient transitions (subtle fade between section background colors) create visual continuity that mirrors the transformation narrative: each section flows naturally into the next, just as the landscaping process flows from vision to result. [VISUAL SYSTEM — Section 12; DESIGN DECISION — gradient transitions reinforce the Before→After narrative flow]

**Builder Implementation Note:** section_transition: gradient → Use subtle gradient overlays at section boundaries. Implementation: bottom section gets a ::before pseudo-element with a linear-gradient from the previous section's background color (transparent) to the current section's background color. Gradient height: 80-120px. No SVG dividers, no angled clips.

---

**content_density:** rich

**Selected Value:** rich

**Justification:** The Visual Trades niche default is rich. The landing page has 6 services with descriptions, 5 "Why Choose Us" benefits, 4 process steps, 3 detailed testimonials, 10 FAQs, and a founder story section. This is a substantial amount of content. Rich density means each section has enough visual weight and content to feel substantial — not sparse or minimalist. This matches the landscaping niche expectation of seeing thorough, detailed proof of capabilities. [VISUAL SYSTEM — Section 12; FROM RESEARCH — Section 2]

**Builder Implementation Note:** content_density: rich → Use larger section padding (py-24 md:py-32), more generous card padding (p-6 md:p-8), and allow for multiple content blocks per section. Services section uses featured + supporting layout. Testimonials use a prominent layout with full quote text.

---

**icon_style:** line

**Selected Value:** line

**Justification:** The Visual Trades niche default is line (monoline stroke icons). The Warmth profile uses softer, more approachable icon styling. Monoline Lucide icons in the accent color provide clean, professional visual anchors without the heaviness of filled icons or the tech-forward feel of duotone. Line icons are the most versatile and universally premium option — they don't compete with the photographic content that dominates visual trades landing pages. [VISUAL SYSTEM — Section 12; Section 5]

**Builder Implementation Note:** icon_style: line → Use Lucide React icons. strokeWidth: 1.5. Icon size: w-5 h-5 (20px) inline. Icons in accent color on dark sections (text-[accent]), in stone-600 on light sections. NO icon containers (no bg-gray-100 rounded-xl wrapping).

---

**animation_intensity:** moderate

**Selected Value:** moderate

**Justification:** The Visual Trades niche default is moderate. The Warmth profile uses smooth, longer-duration animations (250-350ms, ease-in-out). A landscaping landing page should feel alive but not frenetic — moderate animation intensity matches the brand's warm, unhurried personality. Subtle fade-in on scroll for sections, smooth accordion transitions for FAQ, and gentle hover states create enough dynamism to engage without feeling like a tech startup. [VISUAL SYSTEM — Section 12; Section 11 (Warmth profile)]

**Builder Implementation Note:** animation_intensity: moderate → duration-300 ease-in-out for all transitions. Use Intersection Observer for scroll-triggered fade-in animations (opacity 0→1, translateY 16px→0). FAQ accordion: max-height transition 300ms ease-in-out. No bounce, no spring curves. No parallax (performance concern on mobile).

---

**section_spacing:** generous

**Selected Value:** generous

**Justification:** The Visual Trades niche default is generous. The Warmth profile specifies section_gap: 100px (py-24 md:py-32). Generous spacing creates the "breathing room" that makes a page feel premium rather than cramped. For a family business that sells personal care and attention to detail, generous spacing communicates the same unhurried, thoughtful quality in the visual design. Cramped sections would contradict the brand's "we take our time and do it right" message. [VISUAL SYSTEM — Sections 4, 11, 12, 13]

**Builder Implementation Note:** section_spacing: generous → py-24 md:py-32 for all sections. Hero: py-24 md:py-32 lg:py-40 or min-h-screen. CTA sections: py-24 md:py-32. Between-element spacing: mt-6 (headline to sub), mt-10 (sub to CTA), mt-8 md:mt-12 (heading to content).

## 3. Design Reasoning Block

### Color Palette

**Primary Dark:** #1a1410 — Used for: Hero background, Final CTA section background, Navigation background, Footer background. This deep warm tone is the Warmth profile's dark tendency color. It is dark enough for strong contrast with text and accent elements, but warm enough to avoid the cold, corporate feel of pure black or blue-dark. It reinforces the family business warmth. [DESIGN DECISION — Warmth profile dark tendency per Visual System Section 11]

**Primary Dark Variant:** #1c1917 — Used for: About/Founder section background (slightly lighter dark for visual differentiation from adjacent sections). This is stone-900, providing a subtle shift from the primary dark while maintaining the warm dark palette. [DESIGN DECISION — subtle dark variant for rhythm]

**Light Background:** #fafaf9 — Used for: Trust Bar, Services, Process, Service Area sections. This is stone-50 — warm, not clinical. It avoids the harsh, template-like quality of pure white while providing a clean, professional canvas for content-heavy sections. [VISUAL SYSTEM — Section 2; Warmth profile light tendency]

**Light Background Variant:** #f5f5f4 — Used for: Why Choose Us section, FAQ section (slightly darker light for visual differentiation from adjacent stone-50 sections). This is stone-100, providing subtle contrast with stone-50 sections to create visual rhythm in the light-background sections. [DESIGN DECISION — Warmth profile allows stone-100 for warmer feel]

**Text on Dark:** #ffffff — Used for: H1 headline, H2 headings on dark sections, primary CTA button text, navigation text. Full white provides maximum contrast and readability on dark backgrounds. [VISUAL SYSTEM — Section 2]

**Text on Dark (Muted):** #a8a29e — Used for: Subheadlines on dark sections, supporting text, body text on dark backgrounds. This is stone-400 — warm-toned muted text that maintains the Warmth profile's character while providing clear hierarchy below the white primary text. [VISUAL SYSTEM — Section 2]

**Text on Light:** #1c1917 — Used for: H2 headings on light sections, body text primary on light backgrounds. This is stone-900 — warm, near-black text that provides strong contrast on stone-50/stone-100 backgrounds without the coldness of pure black. [VISUAL SYSTEM — Section 2]

**Text on Light (Muted):** #78716c — Used for: Subheadlines on light sections, supporting descriptions, FAQ answer text, attribution text. This is stone-500 — warm muted text that creates clear hierarchy below stone-900 primary text. [VISUAL SYSTEM — Section 2]

**Accent Color:** #c2704e — Used for: CTAs and critical interactive elements ONLY. This is a terracotta/warm coral — drawn from the Warmth profile's accent_family: "sage/terracotta" (Niche-to-Profile Mapping for landscaping). Terracotta evokes earth, clay, and natural warmth — perfect for a landscaping business. It is distinctive, not the generic green of landscaping competitors, and provides strong contrast against both dark and light backgrounds. It communicates warmth, craft, and natural beauty without resorting to the expected "green = landscaping" visual cliché. [VISUAL SYSTEM — Section 12; DESIGN DECISION — terracotta selected over sage for higher CTA contrast and differentiation from competitor green]

**Accent Hover:** #a85d3f — Used for: CTA button hover state. A darker, more saturated terracotta that provides clear visual feedback on hover without introducing a new hue. The 15% darkening creates an unmistakable interaction signal. [DESIGN DECISION — standard hover darkening for terracotta]

**Accent Text on Accent BG:** #ffffff — Used for: Text inside accent-colored buttons. White text on terracotta provides high contrast (WCAG AA compliant for text ≥ 18px bold / 14px bold — the CTA button uses text-lg font-semibold at 18px). [DESIGN DECISION — white provides maximum readability on terracotta]

**Palette Justification:** This palette follows the Warmth profile's color direction (deep warm darks, warm stone lights, earthy organic accent) while specifically tailoring the accent to the landscaping niche. The terracotta accent was chosen over the sage alternative because: (1) It provides higher contrast for CTA buttons against both dark and light backgrounds, improving conversion; (2) It differentiates from the sea of green landscaping websites — competitors default to green, making terracotta a distinctive and memorable brand signal; (3) Terracotta evokes earth, clay, and the natural materials used in landscaping (stone, brick, mulch) — it is niche-appropriate without being niche-generic. The warm dark (#1a1410) ensures the hero and Final CTA sections feel sophisticated and premium, not cold or corporate. [VISUAL SYSTEM — Sections 2, 11, 12; FROM RESEARCH — Section 22 (primary differentiator is personal warmth, not generic "green" landscaping)]

### Typography Pairing

**Heading Font:** DM Sans — Justification: The Warmth profile specifies DM Sans for headings (Profile-to-Typography Mapping, Visual System Section 11). DM Sans has softer terminals and a humanist feel that conveys approachability — matching the family business brand voice. It is not as neutral as Inter (which would feel too tech-forward for a landscaping business) and not as formal as Instrument Serif (which would feel too dignified/establishment for a warm, personal brand). DM Sans strikes the right balance: professional enough for trust, warm enough for connection. [VISUAL SYSTEM — Section 11; FROM RESEARCH — Section 7]

**Body Font:** Plus Jakarta Sans — Justification: The Warmth profile specifies Plus Jakarta Sans for body text. It pairs naturally with DM Sans — both share a humanist sensibility with generous x-heights and comfortable screen rendering. Plus Jakarta Sans is highly readable at text-lg (18px) with relaxed line-height, which is the minimum body text size per Visual System rules. The pairing creates a cohesive, warm typographic system that feels like a single design language, not two competing fonts. [VISUAL SYSTEM — Section 11]

### Section Dark/Light Map

1. **Navigation:** DARK — Sticky header must be dark (#1a1410/95 with backdrop-blur) to maintain visual continuity with the hero section it overlays. A light nav on a dark hero would create a jarring seam. Dark nav on dark hero = seamless. Justification: The navigation is the first element the visitor sees — it must feel integrated with the hero, not floating above it as a separate entity. [DESIGN DECISION — dark nav creates seamless hero integration]

2. **Hero:** DARK — The Hero section MUST have a dark background per Visual System Section 9 (Hero Section rule). Dark backgrounds create depth and contrast that make the headline and CTA button visually dominant. The dark hero with full-bleed image + overlay creates the premium, sophisticated first impression that separates this page from generic white-hero competitors. This aligns with the conversion objective of driving immediate CTA clicks. [VISUAL SYSTEM — Section 9; FROM CONTENT STRATEGY — Section 3]

3. **Trust Bar:** LIGHT — A clean break from the dark hero creates a contrast moment that draws the eye to the trust items. The Trust Bar on stone-50 immediately after the dark hero signals "here are the facts" — credible, transparent, nothing to hide. Dark-to-light transition at this point creates a visual "breath" after the hero's intensity, which is appropriate for a section that communicates rational credibility rather than emotional aspiration. [DESIGN DECISION — contrast moment after hero; FROM CONTENT STRATEGY — Section 3]

4. **Gallery Teaser:** DARK — Returns to dark (#1a1410) to create a gallery-viewing experience. Dark backgrounds make images pop — the project photos become the visual focus without competing with a bright background. This mirrors how photography portfolios are presented: dark walls, lit images. The dark-to-light-to-dark rhythm (Hero → Trust Bar → Gallery) creates visual momentum. [DESIGN DECISION — dark showcases images; FROM RESEARCH — Section 15 (Gallery Teaser visual direction)]

5. **Services:** LIGHT — Content-heavy section benefits from a light, clean background for readability. Six service descriptions with benefit bullets require comfortable reading conditions. stone-50 provides the cleanest canvas for the featured + supporting card layout. Light background after dark Gallery creates another contrast rhythm point. [DESIGN DECISION — light for readability of service descriptions; FROM CONTENT STRATEGY — Section 8]

6. **Why Choose Us:** LIGHT (variant) — Uses stone-100 to differentiate from the Services section above while staying in the light family. This avoids two adjacent identical-background sections (Services and Why Choose Us both on stone-50 would blur together). The slightly warmer stone-100 reinforces the "warmth" of the family business message. [DESIGN DECISION — stone-100 variant for rhythm; FROM CONTENT STRATEGY — Section 8]

7. **About / Founder:** DARK — A dramatic shift to dark creates a personal, intimate atmosphere for the founder story. Dark backgrounds feel like a quiet conversation — appropriate for a section that introduces the people behind the business. This creates the third dark section, which provides a strong rhythm: dark-light-dark-light-dark-light-dark. [DESIGN DECISION — dark creates intimate, personal atmosphere for founder story; FROM CONTENT STRATEGY — Section 9]

8. **Process:** LIGHT — Process steps benefit from a clean, scannable layout on a light background. The horizontal step flow on stone-50 provides the best readability for the numbered sequence. Light background also creates contrast with the dark About section above. [DESIGN DECISION — light for process scannability; FROM CONTENT STRATEGY — Section 8]

9. **Testimonials:** DARK — Testimonials on dark backgrounds feel more personal and authentic — like hearing someone speak in a quiet room rather than a bright lobby. The warm dark (#1a1410) creates an intimate atmosphere that lets the quote text be the hero. Large decorative quotation marks in the accent color pop beautifully against dark backgrounds. [DESIGN DECISION — dark for intimate testimonial atmosphere; FROM CONTENT STRATEGY — Section 8]

10. **Service Area:** LIGHT — Factual, geographic information benefits from a clean, light background. stone-50 for a simple, clear section. [DESIGN DECISION — light for factual clarity]

11. **FAQ:** LIGHT (variant) — Uses stone-100 to differentiate from the Service Area section above while staying in the light family. The FAQ section is information-dense and benefits from the slightly warmer, softer background. [DESIGN DECISION — stone-100 for differentiation and warmth]

12. **Final CTA:** DARK — The Final CTA section MUST have a dark background per Visual System Section 9 (Final CTA Section rule). Dark creates the dramatic closer — a visual exclamation point. The oversized headline and single accent CTA button achieve maximum contrast and impact on dark. [VISUAL SYSTEM — Section 9; FROM CONTENT STRATEGY — Section 3]

13. **Footer:** DARK — Darkest tone on the page. The footer uses the primary dark (#1a1410) or slightly darker to create a clean, minimal closing. Consistent with the dark-to-dark visual connection between Final CTA and Footer. [VISUAL SYSTEM — Section 9]

**Dark/Light Rhythm Summary:** D-L-D-L-L-D-L-D-L-L-D-D (no three consecutive same-treatment sections; the two adjacent light pairs — Services/Why Choose Us and Service Area/FAQ — are differentiated by stone-50 vs stone-100 variants).

### H1 Final Decision

**Option A:** "Your Yard, Transformed Into Something You'll Be Proud Of" — Evaluation: Strongest conversion impact. Communicates the transformation outcome (Before→After framework) and the emotional payoff (pride). Natural, conversational language matches the brand voice. Does not force the primary keyword "landscaping Orlando" into the H1, which would feel awkward and reduce conversion. [FROM RESEARCH — Section 14]

**Option B:** "Orlando Landscaping That Makes You Proud to Come Home" — Evaluation: Includes the primary keyword "Orlando Landscaping" for SEO benefit. Still communicates the transformation outcome. However, "Orlando Landscaping" as a leading phrase feels more like a category label than a compelling value statement — it prioritizes search engines over humans. [FROM RESEARCH — Section 9]

**Option C:** "Landscaping Orlando: Transform Your Yard With Personal Care" — Evaluation: Maximum SEO keyword density. But "Landscaping Orlando:" reads as a forced meta-title format, not a human headline. It would feel like SEO keyword stuffing to a human reader, undermining the premium aesthetic and the personal, warm brand identity. [FROM RESEARCH — Section 9]

**Selected H1:** Option A — "Your Yard, Transformed Into Something You'll Be Proud Of"

**Justification:** Option A maximizes conversion impact by leading with the emotional outcome (pride) and the transformation promise. The primary keyword "landscaping Orlando" appears in the meta title, first visible paragraph text, H2s, and structured data — providing strong SEO coverage without sacrificing the H1's persuasive power. Research Section 14 explicitly recommends this approach: "Primary keyword 'landscaping Orlando' should appear in the first visible paragraph text, not forced into the H1 which prioritizes conversion impact." Content Strategy Section 7 confirms: "Place 'landscaping Orlando' in the meta title and in the first visible paragraph text. Keep the H1 conversion-optimized." [FROM RESEARCH — Section 14; FROM CONTENT STRATEGY — Section 7]

**SEO Compliance Note:** The primary keyword "landscaping Orlando" appears in: (1) Meta title: "Landscaping Orlando FL | Lawn Commander LLC — Free Estimates"; (2) First paragraph: "Orlando's trusted family landscaping team designs, builds, and maintains outdoor spaces..."; (3) H2: "Orlando's Complete Landscaping Services" and "Why Orlando Trusts Lawn Commander"; (4) URL slug: /landscaping-orlando-fl; (5) Structured data. The H1 does not need to carry the keyword because these five other placements provide comprehensive SEO coverage.

## 4. Section Architecture

### Navigation (Sticky Header)

**Conversion Objective:** Provide persistent access to CTA and section navigation throughout the scroll experience. [DESIGN DECISION — standard landing page UX requirement]

**Layout Type:** Full-width sticky bar

**Section Variant:** N/A — navigation is not a content section with variant options

**Background Treatment:**

- **Color:** #1a1410/95
- **Treatment:** Semi-transparent dark with backdrop-blur-md. Creates a frosted glass effect over the hero image as the user scrolls, maintaining readability while preserving visual connection to the hero.

**Components Contained:** Logo, NavigationLinks, CTAButton (sticky header "Free Estimate")

**Responsive Behavior:**

- **Desktop (lg+):** Logo left, horizontal nav links center, CTA button right. All items visible in a single row. Height: 72px.
- **Tablet (md):** Logo left, horizontal nav links center (compressed), CTA button right. Height: 64px.
- **Mobile (sm and below):** Logo left, hamburger icon right. Mobile menu slides down as a full-width panel with nav links stacked vertically + CTA button at bottom. Height: 56px.

**Estimated Height:** 72px desktop, 64px tablet, 56px mobile (fixed)

---

### Hero

**Conversion Objective:** Communicate the core transformation value proposition within 3 seconds and trigger desire to learn more about the possibility for their own yard. [FROM CONTENT STRATEGY — Section 3]

**Layout Type:** Full-width (full viewport)

**Section Variant:** Hero A — Visual Impact (full-bleed background image with parallax effect, large headline overlay, single-line subheadline, primary + secondary CTA) [FROM LANDING PLANNER — Section 1]

**Background Treatment:**

- **Color:** N/A (image-based)
- **Treatment:** Full-bleed background image of a completed landscape transformation with bg-black/60 overlay. Image uses object-cover with background-attachment: fixed for parallax effect on desktop (no parallax on mobile for performance). Overlay ensures text contrast meets WCAG AA.

**Components Contained:** HeroVisualImpact (Astro), Button (primary + secondary), TrustBadge (2 badges: Licensed & Insured, BBB Accredited)

**Responsive Behavior:**

- **Desktop (lg+):** Full viewport height (min-h-screen). Headline centered, max-width 800px. Subheadline centered, max-width 600px. Two CTAs side by side, centered. Trust badges anchored bottom-center. Background image fills viewport with parallax.
- **Tablet (md):** Min-height 80vh. Headline and subheadline scale down per typography scale. CTAs remain side by side but slightly smaller. Trust badges bottom-center.
- **Mobile (sm and below):** Min-height 80vh. Headline scales to text-4xl. CTAs stack vertically (primary on top, secondary below). Background image remains full-bleed but parallax disabled (background-attachment: scroll). Trust badges wrap to 2 columns if needed.

**Estimated Height:** 100vh desktop, min 80vh mobile

---

### Trust Bar

**Conversion Objective:** Establish baseline credibility within 1-2 seconds of scanning, reducing the "are they legitimate?" objection before it fully forms. [FROM CONTENT STRATEGY — Section 3]

**Layout Type:** Full-width contained

**Section Variant:** N/A — trust bar is a single horizontal row

**Background Treatment:**

- **Color:** #fafaf9 (stone-50)
- **Treatment:** Solid warm light. Clean, transparent feel — "nothing to hide" visual signal.

**Components Contained:** TrustBar (Astro) — horizontal row of 5 TrustItem components with icon + label pairs

**Responsive Behavior:**

- **Desktop (lg+):** 5 items in a single horizontal row, evenly spaced. Subtle vertical dividers (border-r border-stone-200) between items. Max-width 1280px container.
- **Tablet (md):** 5 items in a single row but more compact. Labels may wrap to 2 lines.
- **Mobile (sm and below):** Items wrap to 2 rows: 3 items top, 2 items bottom. Dividers removed on mobile. Items stack with icon above label.

**Estimated Height:** 80-100px desktop, 140-180px mobile (2 rows)

---

### Gallery Teaser

**Conversion Objective:** Provide visual proof that Lawn Commander delivers stunning transformations — make the visitor feel the outcome is real and achievable. [FROM CONTENT STRATEGY — Section 3]

**Layout Type:** Full-width contained, asymmetric grid

**Section Variant:** N/A — gallery teaser is a custom layout (3-4 image grid)

**Background Treatment:**

- **Color:** #1a1410
- **Treatment:** Solid dark. Dark background makes project images pop and creates a portfolio-viewing atmosphere.

**Components Contained:** GalleryTeaser (Astro) — section heading + image grid + CTA link

**Responsive Behavior:**

- **Desktop (lg+):** Asymmetric image grid — 1 large featured image (spanning 2 columns) + 2-3 smaller supporting images in a 3-column grid. Images use rounded-2xl. Aspect ratio 3:2 for featured, 4:3 for supporting. Warm wash filter (saturate(1.1) hue-rotate(5deg)). Section heading top-left, CTA "View All Projects" bottom-right.
- **Tablet (md):** 2-column grid. Featured image spans full width above. Supporting images in 2 columns below.
- **Mobile (sm and below):** Single column stack. All images full-width with rounded-2xl. Horizontal scroll alternative: 1 visible image with dot indicators.

**Estimated Height:** 500-600px desktop, auto (content-driven) mobile

---

### Services

**Conversion Objective:** Demonstrate the breadth of capabilities and specifically showcase the featured service (Landscape Design & Installation), addressing the "can they do what I need?" question. [FROM CONTENT STRATEGY — Section 3]

**Layout Type:** Full-width contained, asymmetric grid

**Section Variant:** Services (C) Visual Board — Image + title + brief description per service. Best for: 3-5 visual services (landscaping, painting). Selected because: The landscaping niche is visual trades — service descriptions must be paired with representative images. 6 services is at the upper end of Visual Board range, but the featured service gets a larger treatment, making the remaining 5 manageable in a 2-column grid. Alternative (A) Cards with Icon would work but lacks the visual richness that the niche demands. [DESIGN DECISION — Visual Board variant matches niche aesthetic]

**Background Treatment:**

- **Color:** #fafaf9 (stone-50)
- **Treatment:** Solid warm light. Clean canvas for service card readability.

**Components Contained:** ServicesVisual (Astro), ServiceCard (Astro) × 6, Button (per-service CTAs)

**Responsive Behavior:**

- **Desktop (lg+):** Featured service (Landscape Design & Installation) gets a wide, hero-style card spanning full width (2-column equivalent). Image left (60%), content right (40%) in a horizontal split. Remaining 5 services in a 2-column + 1-column grid below (3 rows). Each card: image top, content bottom. Auto-width CTA buttons at bottom of each card.
- **Tablet (md):** Featured service card: image top, content below (stacked). Remaining services: 2-column grid.
- **Mobile (sm and below):** All services single-column stack. Featured service card same layout as others but with larger image and more prominent treatment. Images use aspect-[4/3] with rounded-2xl.

**Estimated Height:** 800-1000px desktop (rich content), auto mobile

---

### Why Choose Us

**Conversion Objective:** Establish the family business differentiator and design expertise as the reason to choose Lawn Commander over competitors, addressing the "why them and not someone else?" question. [FROM CONTENT STRATEGY — Section 3]

**Layout Type:** Full-width contained, two-column editorial

**Section Variant:** N/A — custom editorial layout (magazine spread feel per Visual System Section 9)

**Background Treatment:**

- **Color:** #f5f5f4 (stone-100)
- **Treatment:** Solid warm light variant. Warmer than Services section above, creating subtle visual differentiation while staying in the light family.

**Components Contained:** WhyChooseUs (Astro), BenefitItem (Astro) × 5, Button (CTA)

**Responsive Behavior:**

- **Desktop (lg+):** Two-column editorial layout — large headline left (40%, vertically centered), benefits list right (60%) with inline monoline icons in accent color. Each benefit: icon + title + 1-2 sentence description. CTA button at bottom of right column. Magazine spread feel with generous whitespace.
- **Tablet (md):** Two-column maintains but shifts to 50/50. Headline scales down.
- **Mobile (sm and below):** Single column stack. Headline top, benefits list below. Each benefit stacks vertically with icon + title inline, description below.

**Estimated Height:** 500-600px desktop, auto mobile

---

### About / Founder

**Conversion Objective:** Humanize the family business differentiator by introducing the people behind Lawn Commander, creating the personal connection that tips the visitor toward action. [FROM CONTENT STRATEGY — Section 9]

**Layout Type:** Full-width contained, two-column split

**Section Variant:** N/A — custom founder section layout

**Background Treatment:**

- **Color:** #1a1410
- **Treatment:** Solid dark. Creates intimate, personal atmosphere — like a quiet conversation.

**Components Contained:** AboutFounder (Astro), FounderPhoto (Astro — placeholder)

**Responsive Behavior:**

- **Desktop (lg+):** Two-column split — photo placeholder left (40%), story content right (60%). Photo placeholder: dark labeled block (bg-[#1c1917] with text-white/30 label "[REPLACE: Team photo]"). Story: founder names [REPLACE], brief origin story [REPLACE], personal commitment statement. Accent-colored decorative element (thin horizontal rule or accent word).
- **Tablet (md):** Two-column 50/50 split.
- **Mobile (sm and below):** Single column stack. Photo placeholder top (aspect-[3/2]), story content below.

**Estimated Height:** 400-500px desktop, auto mobile

---

### Process

**Conversion Objective:** Demystify the experience of working with Lawn Commander, reducing anxiety about "what happens after I call?" and making the next step feel simple and safe. [FROM CONTENT STRATEGY — Section 3]

**Layout Type:** Full-width contained

**Section Variant:** Process (A) Horizontal Steps — Numbered steps in a horizontal flow. Best for: 3-5 steps, desktop-friendly. Selected because: 4 steps is ideal for horizontal flow. The process is sequential and the layout must communicate sequence visually. A horizontal left-to-right flow naturally implies progression. Vertical timeline would waste space for only 4 steps. Accordion is overkill for brief step descriptions. Checklist is too minimal for the rich density target. [DESIGN DECISION — Horizontal Steps matches 4-step sequential content]

**Background Treatment:**

- **Color:** #fafaf9 (stone-50)
- **Treatment:** Solid warm light. Clean, scannable background for the process flow.

**Components Contained:** ProcessSteps (Astro), ProcessStep (Astro) × 4

**Responsive Behavior:**

- **Desktop (lg+):** 4 columns, left to right. Each step: large number (text-5xl font-bold text-accent/20 or text-stone-200), step title (2-4 words), 1-2 sentence description. Horizontal connector line between steps (thin, stone-200 or accent/30). Numbers are the visual anchors.
- **Tablet (md):** 2×2 grid — 2 steps per row. Connector line wraps: horizontal within rows, vertical between rows.
- **Mobile (sm and below):** Vertical stack, numbered 1-4. Vertical connector line (left of numbers). Number, title, description stacked per step.

**Estimated Height:** 300-400px desktop, auto mobile

---

### Testimonials

**Conversion Objective:** Provide authentic social proof that the transformation outcome and experience quality are real, not just marketing claims. [FROM CONTENT STRATEGY — Section 3]

**Layout Type:** Full-width contained

**Section Variant:** Testimonials (B) Single Highlight — One featured testimonial with large quote, static display. Additional testimonials in smaller supporting cards. Selected because: 3 testimonials is at the low end for a Grid layout (designed for 4+). Single Highlight creates the premium, editorial feel that matches the Warmth profile. The featured testimonial (Tyler Hudson — longest, most detailed, addresses the #1 objection of "I don't know what I want") gets the visual prominence it deserves. The other two testimonials support in smaller cards. Masonry requires 5+ testimonials. Inline Quote is too minimal for the content density. [DESIGN DECISION — Single Highlight creates premium feel and prioritizes the strongest testimonial]

**Background Treatment:**

- **Color:** #1a1410
- **Treatment:** Solid dark. Creates intimate, personal atmosphere for social proof — like hearing recommendations in a quiet room rather than a bright lobby.

**Components Contained:** TestimonialsHighlight (Astro), TestimonialCard (Astro) × 3

**Responsive Behavior:**

- **Desktop (lg+):** Featured testimonial (Tyler Hudson): full-width card with large decorative opening quotation mark in accent color, oversized italicized quote text, attribution line below. Supporting testimonials (Cynthia Pannullo, Karla Ramos): 2-column smaller cards below the featured card. Each card: decorative quote mark, quote text, attribution. "Read More Reviews on Google" CTA link at bottom.
- **Tablet (md):** Same layout but featured card slightly narrower. Supporting cards side by side.
- **Mobile (sm and below):** Single column stack. Featured testimonial first, then supporting testimonials stacked vertically. All cards full-width.

**Estimated Height:** 600-800px desktop, auto mobile

---

### Service Area

**Conversion Objective:** Confirm geographic eligibility so the visitor doesn't waste time if they're outside the service area, and create confidence if they're within it. [FROM CONTENT STRATEGY — Section 3]

**Layout Type:** Full-width contained, centered

**Section Variant:** N/A — simple informational section

**Background Treatment:**

- **Color:** #fafaf9 (stone-50)
- **Treatment:** Solid warm light. Clean, factual background for geographic information.

**Components Contained:** ServiceArea (Astro)

**Responsive Behavior:**

- **Desktop (lg+):** Centered section. Headline: "Landscaping Services in Orlando & Central Florida." Body text listing communities [REPLACE]. Map placeholder or icon-based area graphic. Subtle CTA: "Contact us to confirm service in your area."
- **Tablet (md):** Same layout, narrower container.
- **Mobile (sm and below):** Same layout, single column. Community list wraps naturally.

**Estimated Height:** 200-300px desktop, auto mobile

---

### FAQ

**Conversion Objective:** Address remaining objections and questions that haven't been resolved by prior sections, particularly around pricing, process, and credibility. [FROM CONTENT STRATEGY — Section 3]

**Layout Type:** Full-width contained

**Section Variant:** FAQ (A) Accordion — Traditional expandable Q&A. Best for: 6+ FAQs, standard. Selected because: 10 FAQs is well above the 6+ threshold for Accordion. The accordion pattern allows visitors to scan all questions and expand only the ones relevant to their concerns. Two-Column by Theme (B) would work for 8+ FAQs but the questions don't split cleanly into two balanced categories. Expandable Cards (C) is too heavy for 10 items. [DESIGN DECISION — Accordion is the standard, proven pattern for 10 FAQs]

**Background Treatment:**

- **Color:** #f5f5f4 (stone-100)
- **Treatment:** Solid warm light variant. Slightly warmer than Service Area section above, creating subtle differentiation.

**Components Contained:** FAQAccordion (React — requires expand/collapse interactivity), FAQItem (React) × 10

**Responsive Behavior:**

- **Desktop (lg+):** Single-column accordion, max-width 800px, centered. Question: font-semibold text-lg, stone-900. Answer: text-lg leading-relaxed, stone-500. Plus/minus chevron icon right-aligned, animated rotation on toggle. Dividers between items: border-stone-200. One item open at a time (exclusive accordion).
- **Tablet (md):** Same layout, slightly narrower max-width.
- **Mobile (sm and below):** Same layout, full-width with horizontal padding. Slightly smaller question text (text-base).

**Estimated Height:** Variable — depends on open items. Closed: ~500px. With one answer open: ~650px.

---

### Final CTA

**Conversion Objective:** Drive the visitor who has consumed all content and is now convinced to take immediate action — the single most important conversion push on the page. [FROM CONTENT STRATEGY — Section 3]

**Layout Type:** Full-width centered

**Section Variant:** N/A — Final CTA is a custom section per Visual System Section 9 rules

**Background Treatment:**

- **Color:** #1a1410
- **Treatment:** Solid dark. Always dark for Final CTA per Visual System rules. Creates dramatic, decisive visual exclamation point.

**Components Contained:** FinalCTA (Astro), Button (single primary CTA)

**Responsive Behavior:**

- **Desktop (lg+):** Centered layout. Oversized headline (text-4xl md:text-5xl lg:text-6xl): "Your Dream Yard Starts Here." Subheadline: "Free estimate, no commitment, same-day quote." One dominant accent-colored CTA button: "Call for Your Free Estimate" with tel: link. Trust reminder: "Licensed & Insured" in small muted text near button. Generous vertical padding (py-24 md:py-32).
- **Tablet (md):** Same layout, headline scales down to text-4xl.
- **Mobile (sm and below):** Same layout, headline text-3xl. CTA button full-width on mobile.

**Estimated Height:** 300-400px desktop, auto mobile

---

### Footer

**Conversion Objective:** Provide essential business information and legal text. Minimal — this is a landing page, not a corporate website. [DESIGN DECISION — standard landing page footer]

**Layout Type:** Full-width contained

**Section Variant:** N/A

**Background Treatment:**

- **Color:** #0a0908 (slightly darker than primary dark — deepest tone on the page)
- **Treatment:** Solid near-black. Per Visual System Section 9: "Darkest tone on the page."

**Components Contained:** Footer (Astro)

**Responsive Behavior:**

- **Desktop (lg+):** Centered, minimal layout. Business name, phone (clickable tel:), email (clickable mailto:), address, social links (Instagram, Facebook, TikTok icons). Copyright line. Max-width 1280px.
- **Tablet (md):** Same layout, narrower container.
- **Mobile (sm and below):** Same layout, stacked. Phone and email on separate lines.

**Estimated Height:** 120-160px

## 5. Component Tree

### Astro Components (Static / Server-Rendered)

**Component Name:** HeroVisualImpact

**File Path:** src/components/sections/Hero/HeroVisualImpact.astro

**Purpose:** Full-bleed background image hero with headline overlay, subheadline, primary + secondary CTAs, and trust badges. The dominant visual element of the landing page.

**Props:** headline: string, subheadline: string, primaryCta: CTA, secondaryCta: CTA, backgroundImageUrl: string, trustBadges: TrustItem[]

**Data Source:** src/data/hero.ts, src/data/trust.ts

**Child Components:** Button (primary), Button (secondary/ghost), TrustBadge × 2

---

**Component Name:** TrustBar

**File Path:** src/components/sections/TrustBar.astro

**Purpose:** Horizontal row of trust items (icon + label pairs) establishing baseline credibility immediately after the hero.

**Props:** items: TrustItem[]

**Data Source:** src/data/trust.ts

**Child Components:** TrustItem × 5

---

**Component Name:** TrustItem

**File Path:** src/components/ui/TrustItem.astro

**Purpose:** Single trust bar item — inline icon + label. Used inside TrustBar and Hero trust signals.

**Props:** icon: string (Lucide icon name), label: string, detail?: string

**Data Source:** Parent component props

**Child Components:** None

---

**Component Name:** GalleryTeaser

**File Path:** src/components/sections/GalleryTeaser.astro

**Purpose:** Visual proof section with asymmetric image grid showcasing completed landscape transformations. Gallery-viewing atmosphere on dark background.

**Props:** heading: string, images: GalleryImage[], cta: CTA

**Data Source:** src/data/gallery.ts

**Child Components:** Button (ghost/outline)

---

**Component Name:** ServicesVisual

**File Path:** src/components/sections/Services/ServicesVisual.astro

**Purpose:** Services section with Visual Board layout — featured service (Landscape Design & Installation) gets a wide hero-style card, remaining services in a 2-column grid. Each service has image + title + description + CTA.

**Props:** heading: string, introduction: string, services: Service[], featuredServiceIndex: number

**Data Source:** src/data/services.ts

**Child Components:** ServiceCard × 6, Button × 6 (per-service CTAs)

---

**Component Name:** ServiceCard

**File Path:** src/components/ui/ServiceCard.astro

**Purpose:** Individual service card with image, title, description, benefit bullets, and CTA button. Used in Services section.

**Props:** service: Service, isFeatured: boolean

**Data Source:** Parent component props (from services.ts)

**Child Components:** Button

---

**Component Name:** WhyChooseUs

**File Path:** src/components/sections/WhyChooseUs.astro

**Purpose:** Two-column editorial layout communicating the family business differentiator and 5 key benefits. Magazine spread feel.

**Props:** heading: string, introduction: string, benefits: Benefit[]

**Data Source:** src/data/copy.ts

**Child Components:** BenefitItem × 5, Button (CTA)

---

**Component Name:** BenefitItem

**File Path:** src/components/ui/BenefitItem.astro

**Purpose:** Single benefit item with inline icon, title, and description. Used in Why Choose Us section.

**Props:** icon: string (Lucide icon name), title: string, description: string

**Data Source:** Parent component props

**Child Components:** None

---

**Component Name:** AboutFounder

**File Path:** src/components/sections/AboutFounder.astro

**Purpose:** Founder/team introduction section with photo placeholder and personal story. Creates human connection to support the family business differentiator.

**Props:** heading: string, founderStory: FounderStory, photoUrl: string

**Data Source:** src/data/founder.ts

**Child Components:** None

---

**Component Name:** ProcessSteps

**File Path:** src/components/sections/Process/ProcessSteps.astro

**Purpose:** 4-step horizontal process flow on desktop, vertical on mobile. Numbered steps with connector lines.

**Props:** heading: string, introduction: string, steps: ProcessStep[]

**Data Source:** src/data/process.ts

**Child Components:** None

---

**Component Name:** TestimonialsHighlight

**File Path:** src/components/sections/Testimonials/TestimonialsHighlight.astro

**Purpose:** Single Highlight testimonial layout — one featured testimonial with large quote, two supporting testimonials in smaller cards.

**Props:** heading: string, testimonials: Testimonial[], featuredIndex: number, cta: CTA

**Data Source:** src/data/testimonials.ts

**Child Components:** TestimonialCard × 3

---

**Component Name:** TestimonialCard

**File Path:** src/components/ui/TestimonialCard.astro

**Purpose:** Individual testimonial card with decorative quote mark, quote text, and attribution. Used in Testimonials section.

**Props:** testimonial: Testimonial, isFeatured: boolean

**Data Source:** Parent component props

**Child Components:** None

---

**Component Name:** ServiceArea

**File Path:** src/components/sections/ServiceArea.astro

**Purpose:** Geographic coverage section listing communities served. Confirms eligibility for visitors.

**Props:** heading: string, description: string, communities: string[]

**Data Source:** src/data/serviceArea.ts

**Child Components:** None

---

**Component Name:** FinalCTA

**File Path:** src/components/sections/FinalCTA.astro

**Purpose:** Dramatic closing section with oversized headline, subheadline, and single dominant CTA button. Dark background.

**Props:** headline: string, subheadline: string, primaryCta: CTA, trustReminder: string

**Data Source:** src/data/copy.ts, src/data/ctas.ts

**Child Components:** Button (primary)

---

**Component Name:** Footer

**File Path:** src/components/sections/Footer.astro

**Purpose:** Minimal footer with business name, phone, email, address, social links, and copyright.

**Props:** businessName: string, phone: string, email: string, address: string, socialLinks: SocialLink[], copyright: string

**Data Source:** src/data/business.ts, src/data/footer.ts

**Child Components:** None

---

**Component Name:** LandingLayout

**File Path:** src/components/layouts/LandingLayout.astro

**Purpose:** Base layout for the landing page — includes <head> with SEO meta, font loading, global CSS, and <body> wrapper. All page content is slotted.

**Props:** seoData: SEOData, siteConfig: SiteConfig

**Data Source:** src/data/seo.ts, src/data/site.ts

**Child Components:** None (slots page content)

---

### React Components (Interactive / Client-Side)

**Component Name:** MobileMenu

**File Path:** src/components/ui/MobileMenu.tsx

**Purpose:** Mobile hamburger menu with slide-down panel, stacked nav links, and CTA button.

**Interactivity Justification:** Requires useState for open/close toggle state, useEffect for body scroll lock when menu is open (document.body.style.overflow = 'hidden'), and click-outside detection for closing the menu when clicking outside the panel.

**Client Directive:** client:load — The mobile menu must be immediately interactive on page load because users on mobile devices may tap the hamburger icon at any time. Lazy loading would cause a visible delay.

**Props:** navItems: NavItem[], cta: CTA

**Data Source:** src/data/nav.ts, src/data/ctas.ts

---

**Component Name:** FAQAccordion

**File Path:** src/components/sections/FAQ/FAQAccordion.tsx

**Purpose:** Accordion FAQ section with 10 expandable Q&A items. One item open at a time (exclusive).

**Interactivity Justification:** Requires useState for tracking which FAQ item is currently open (openIndex: number | null). Click handler toggles open/close state. Animated max-height transition on the answer container requires client-side DOM measurement and style manipulation.

**Client Directive:** client:visible — FAQ is below the fold and not needed immediately. client:visible hydrates the component when it enters the viewport, saving initial page load performance.

**Props:** faqs: FAQ[]

**Data Source:** src/data/faq.ts

---

### Shared UI Components

**Component Name:** Button

**File Path:** src/components/ui/Button.astro

**Purpose:** Reusable button component with multiple variants for CTAs throughout the landing page.

**Props:** text: string, href: string, variant: 'primary' | 'secondary' | 'ghost', intent: 'low' | 'medium' | 'high', fullWidth?: boolean

**Variants:**

- primary: bg-accent text-white font-semibold text-lg px-7 py-4 rounded-2xl hover:bg-accent-hover
- secondary: border border-white/20 text-white font-medium text-base px-6 py-3 rounded-2xl hover:bg-white/5 (on dark), border border-stone-300 text-stone-700 font-medium text-base px-6 py-3 rounded-2xl hover:bg-stone-50 (on light)
- ghost: no border, accent text color, hover underline

**Used In:** Hero (primary + secondary), Services (per-service primary), Why Choose Us (primary), Testimonials (ghost link), Final CTA (primary), MobileMenu (primary), Navigation (sticky header)

---

**Component Name:** SectionHeading

**File Path:** src/components/ui/SectionHeading.astro

**Purpose:** Reusable section heading component with consistent H2 styling, optional subtitle, and alignment options.

**Props:** heading: string, subtitle?: string, align: 'left' | 'center', darkMode: boolean

**Variants:**

- dark: text-white heading, text-stone-400 subtitle
- light: text-stone-900 heading, text-stone-500 subtitle

**Used In:** Gallery Teaser, Services, Why Choose Us, Process, Testimonials, Service Area, FAQ

---

### Variant Component Structure

```
src/components/sections/
  Hero/
    HeroVisualImpact.astro — Selected hero variant (A)
    index.astro — Hero variant selector (reads heroVariant from site.ts)
  Testimonials/
    TestimonialsHighlight.astro — Selected testimonials variant (B)
    index.astro — Testimonials variant selector
  Services/
    ServicesVisual.astro — Selected services variant (C)
    index.astro — Services variant selector
  Process/
    ProcessSteps.astro — Selected process variant (A)
    index.astro — Process variant selector
  FAQ/
    FAQAccordion.tsx — Selected FAQ variant (A)
    index.astro — FAQ variant selector
```

**Selected Variants for This Landing Page:**

| Section | Selected Variant | Variant Component File |
|---|---|---|
| Hero | A — Visual Impact | HeroVisualImpact.astro |
| Testimonials | B — Single Highlight | TestimonialsHighlight.astro |
| Services | C — Visual Board | ServicesVisual.astro |
| Process | A — Horizontal Steps | ProcessSteps.astro |
| FAQ | A — Accordion | FAQAccordion.tsx |

## 6. Project Structure

```
src/
├── components/
│   ├── sections/
│   │   ├── Hero/
│   │   │   ├── HeroVisualImpact.astro — Visual Impact hero with full-bleed image, headline overlay, CTAs, trust badges
│   │   │   └── index.astro — Hero variant selector
│   │   ├── Testimonials/
│   │   │   ├── TestimonialsHighlight.astro — Single Highlight testimonial layout with featured + supporting cards
│   │   │   └── index.astro — Testimonials variant selector
│   │   ├── Services/
│   │   │   ├── ServicesVisual.astro — Visual Board services layout with featured + grid cards
│   │   │   └── index.astro — Services variant selector
│   │   ├── Process/
│   │   │   ├── ProcessSteps.astro — Horizontal 4-step process flow with connector lines
│   │   │   └── index.astro — Process variant selector
│   │   ├── FAQ/
│   │   │   ├── FAQAccordion.tsx — React accordion FAQ with exclusive open state
│   │   │   └── index.astro — FAQ variant selector
│   │   ├── TrustBar.astro — Horizontal trust items row (icon + label pairs)
│   │   ├── GalleryTeaser.astro — Asymmetric image grid with section heading and CTA
│   │   ├── WhyChooseUs.astro — Two-column editorial layout with benefits list
│   │   ├── AboutFounder.astro — Founder story with photo placeholder and narrative
│   │   ├── ServiceArea.astro — Geographic coverage section with community list
│   │   ├── FinalCTA.astro — Dramatic closing section with oversized headline and single CTA
│   │   ├── Footer.astro — Minimal footer with business info, social links, copyright
│   │   └── Navigation.astro — Sticky header with logo, nav links, CTA button
│   ├── ui/
│   │   ├── Button.astro — Reusable CTA button (primary, secondary, ghost variants)
│   │   ├── TrustItem.astro — Single trust bar item (icon + label)
│   │   ├── ServiceCard.astro — Individual service card (image + title + description + CTA)
│   │   ├── BenefitItem.astro — Single benefit item (icon + title + description)
│   │   ├── TestimonialCard.astro — Individual testimonial card (quote + attribution)
│   │   ├── SectionHeading.astro — Reusable section heading (H2 + optional subtitle)
│   │   └── MobileMenu.tsx — React mobile hamburger menu with slide-down panel
│   └── layouts/
│       └── LandingLayout.astro — Base layout with SEO meta, font loading, global CSS
├── pages/
│   └── index.astro — Landing page entry point, imports and renders all sections
├── data/
│   ├── site.ts — Site-wide configuration (business name, URL, niche, visualProfile, heroVariant, sectionVariantSelections, conditionalSections, nicheVisualParams, componentTokens)
│   ├── business.ts — Business info (name, phone, email, address, hours, yearsInBusiness)
│   ├── services.ts — Services array (6 services, priority-ordered, with featured flag)
│   ├── testimonials.ts — Testimonials array (3 testimonials, with themes and isSelectedFor)
│   ├── trust.ts — Trust bar items (5 items with icons, labels, details)
│   ├── process.ts — Process steps array (4 steps, sequential)
│   ├── faq.ts — FAQ array (10 Q&A pairs, priority-ordered)
│   ├── copy.ts — All section copy (hero, why choose us, about/founder, final CTA, section headings, introductions)
│   ├── seo.ts — Meta title, meta description, OG tags, structured data (LocalBusiness schema)
│   ├── nav.ts — Navigation items (section anchors) and mobile menu data
│   ├── footer.ts — Footer content (links, legal text, copyright)
│   ├── ctas.ts — CTA objects array (text, href, intent, placement, variant)
│   ├── hero.ts — Hero-specific data (headline, subheadline, background image URL, CTAs)
│   ├── gallery.ts — Gallery teaser data (images array with alt, src, caption)
│   ├── founder.ts — Founder story data (names [REPLACE], founding year [REPLACE], origin story [REPLACE], photo URL [REPLACE])
│   ├── serviceArea.ts — Service area data (heading, description, communities list [REPLACE])
│   └── objections.ts — Objection handling data (objection, severity, refutation type, landing section, refutation copy)
├── styles/
│   └── global.css — Global styles (font-face declarations, base styles, Tailwind directives, accent color CSS custom properties, warm wash filter class)
├── types/
│   └── index.ts — Shared TypeScript interfaces and types for all data files and components
├── assets/
│   └── images/ — [placeholder — populated during build with actual business images]
└── config/
    └── site.ts — Site configuration constants (URLs, environment settings)
```

## 7. Data Files Plan

### site.ts

**Purpose:** Site-wide configuration that governs which variants, profiles, and sections are active. The Builder reads this file to make all structural decisions.

**Exported Constant:** export const siteConfig: SiteConfig = { ... }

**TypeScript Interface:**

```typescript
export interface SiteConfig {
  businessName: string
  businessSlug: string
  url: string
  niche: 'landscaping' | 'hvac' | 'plumbing' | 'dental' | 'legal' | 'fitness' | string
  visualProfile: 'precision' | 'warmth' | 'authority' | 'energy'
  heroVariant: 'A' | 'B' | 'C' | 'D'
  sectionVariantSelections: {
    testimonials: 'A' | 'B' | 'C' | 'D'
    services: 'A' | 'B' | 'C' | 'D'
    process: 'A' | 'B' | 'C' | 'D'
    faq: 'A' | 'B' | 'C'
  }
  conditionalSections: {
    has_founder_story: boolean
    has_service_area: boolean
    has_pricing: boolean
    has_emergency_service: boolean
    has_certifications: boolean
    has_gallery: boolean
    has_seasonal_angle: boolean
    has_insurance_info: boolean
    has_before_after: boolean
    has_brands_equipment: boolean
  }
  nicheVisualParams: {
    card_style: 'flat' | 'elevated' | 'bordered' | 'glass'
    image_treatment: 'full-bleed' | 'rounded' | 'framed' | 'circle'
    section_transition: 'hard-cut' | 'gradient' | 'angled' | 'wave'
    content_density: 'minimal' | 'standard' | 'rich'
    icon_style: 'line' | 'filled' | 'duotone' | 'none'
    animation_intensity: 'none' | 'subtle' | 'moderate'
    section_spacing: 'tight' | 'standard' | 'generous'
  }
  componentTokens: {
    card_radius: string
    card_shadow: string
    card_border: string
    card_border_light: string
    section_gap: string
    content_max_width: string
    button_radius: string
    animation_duration: string
    animation_easing: string
  }
}
```

**Data Source:** Landing Plan Sections 1, 2; Visual System Section 13; Research Section 1

---

### business.ts

**Purpose:** Core business information used across the landing page — header, footer, CTA links, structured data.

**Exported Constant:** export const businessData: BusinessData = { ... }

**TypeScript Interface:**

```typescript
export interface BusinessData {
  name: string
  phone: string
  email: string
  address: string
  city: string
  state: string
  zip: string
  hours: string | null
  yearsInBusiness: string | null
  socialLinks: {
    instagram: string
    facebook: string
    tiktok: string
  }
  logoUrl: string
}
```

**Data Source:** Research Section 1 (Business Overview), Section 16 (Missing Information)

---

### services.ts

**Purpose:** Services array with all 6 services, priority-ordered, with featured service flag for the Visual Board layout.

**Exported Constant:** export const servicesData: Service[] = { ... }

**TypeScript Interface:**

```typescript
export interface Service {
  id: string
  title: string
  headline: string
  description: string
  benefitBullets: string[]
  imageUrl: string
  imageAlt: string
  cta: CTA
  isFeatured: boolean
  priority: number
  keywords: string[]
}

export interface CTA {
  text: string
  href: string
  intent: 'low' | 'medium' | 'high'
  placement: string
  variant: 'primary' | 'secondary' | 'ghost' | 'emergency'
}
```

**Data Source:** Research Section 2 (Services), Section 13 (Copy Package — Services Copy)

---

### testimonials.ts

**Purpose:** Testimonials array with 3 testimonials, each with themes for matching to objections, and isSelectedFor to designate the featured testimonial.

**Exported Constant:** export const testimonialsData: Testimonial[] = { ... }

**TypeScript Interface:**

```typescript
export interface Testimonial {
  id: string
  quote: string
  author: string
  context?: string
  themes: string[]
  isSelectedFor: 'featured' | 'supporting'
  priority: number
}
```

**Data Source:** Research Section 6 (Testimonials), Content Strategy Section 8 (Testimonials content framework)

---

### trust.ts

**Purpose:** Trust bar items with icons, labels, and optional detail text. Used in TrustBar component and Hero trust signals.

**Exported Constant:** export const trustData: TrustItem[] = { ... }

**TypeScript Interface:**

```typescript
export interface TrustItem {
  id: string
  icon: string
  label: string
  detail?: string
  placement: 'trust-bar' | 'hero' | 'both'
}
```

**Data Source:** Research Section 6 (Trust and Authority), Section 8 (Competitive Advantages), Content Strategy Section 8 (Trust Bar content framework)

---

### process.ts

**Purpose:** Process steps array — 4 sequential steps for the Process section.

**Exported Constant:** export const processData: ProcessStepData[] = { ... }

**TypeScript Interface:**

```typescript
export interface ProcessStepData {
  id: string
  number: number
  title: string
  description: string
}
```

**Data Source:** Research Section 13 (Copy Package — Process Copy)

---

### faq.ts

**Purpose:** FAQ array — 10 Q&A pairs, priority-ordered, with soft CTA references.

**Exported Constant:** export const faqData: FAQData[] = { ... }

**TypeScript Interface:**

```typescript
export interface FAQData {
  id: string
  question: string
  answer: string
  softCta?: string
  priority: number
  category: 'objection' | 'pricing' | 'process' | 'credibility' | 'service-breadth'
}
```

**Data Source:** Research Section 13 (Copy Package — FAQ Copy)

---

### copy.ts

**Purpose:** All section copy that is not service-specific or testimonial-specific — hero copy, why choose us copy, about/founder copy, final CTA copy, section headings, and introductions.

**Exported Constant:** export const copyData: CopyData = { ... }

**TypeScript Interface:**

```typescript
export interface CopyData {
  hero: {
    headline: string
    subheadline: string
  }
  whyChooseUs: {
    heading: string
    introduction: string
    benefits: {
      title: string
      description: string
      icon: string
    }[]
  }
  aboutFounder: {
    heading: string
    story: string
    commitment: string
  }
  finalCta: {
    headline: string
    subheadline: string
    trustReminder: string
  }
  sectionHeadings: {
    gallery: string
    services: string
    servicesIntroduction: string
    process: string
    processIntroduction: string
    testimonials: string
    serviceArea: string
    faq: string
  }
}
```

**Data Source:** Research Section 13 (Copy Package), Content Strategy Section 8 (Content Framework Per Section)

---

### seo.ts

**Purpose:** SEO meta data, OG tags, and structured data for the landing page.

**Exported Constant:** export const seoData: SEOData = { ... }

**TypeScript Interface:**

```typescript
export interface SEOData {
  metaTitle: string
  metaDescription: string
  ogTitle: string
  ogDescription: string
  ogImage: string
  urlSlug: string
  structuredData: {
    type: 'LocalBusiness'
    name: string
    description: string
    url: string
    telephone: string
    email: string
    address: {
      streetAddress: string
      addressLocality: string
      addressRegion: string
      postalCode: string
      addressCountry: string
    }
    areaServed: string[]
    serviceType: string[]
    priceRange: string
    image: string
  }
}
```

**Data Source:** Research Section 9 (SEO Research), Section 14 (SEO Package)

---

### nav.ts

**Purpose:** Navigation items for the sticky header and mobile menu.

**Exported Constant:** export const navData: NavItem[] = { ... }

**TypeScript Interface:**

```typescript
export interface NavItem {
  id: string
  label: string
  href: string
}
```

**Data Source:** Landing Plan Section 1 (Final Section Sequence — anchors map to section IDs)

---

### footer.ts

**Purpose:** Footer content — business info, social links, legal text.

**Exported Constant:** export const footerData: FooterData = { ... }

**TypeScript Interface:**

```typescript
export interface FooterData {
  businessName: string
  phone: string
  email: string
  address: string
  socialLinks: {
    label: string
    url: string
    icon: string
  }[]
  copyright: string
  legalText?: string
}
```

**Data Source:** Research Section 1 (Business Overview), Section 10 (Content Extraction)

---

### ctas.ts

**Purpose:** CTA objects array — every CTA on the page with text, href, intent level, placement, and variant. Enables systematic CTA management.

**Exported Constant:** export const ctasData: CTA[] = { ... }

**TypeScript Interface:** (Uses shared CTA interface from types/index.ts)

**Data Source:** Content Strategy Section 5 (CTA Matrix), Research Section 10 (Content Extraction — CTAs)

---

### hero.ts

**Purpose:** Hero-specific data — headline, subheadline, background image URL, and CTA references.

**Exported Constant:** export const heroData: HeroData = { ... }

**TypeScript Interface:**

```typescript
export interface HeroData {
  headline: string
  subheadline: string
  backgroundImageUrl: string
  backgroundOverlay: string
  primaryCta: CTA
  secondaryCta: CTA
  trustBadges: string[]
}
```

**Data Source:** Research Section 13 (Copy Package — Hero Copy Variant 1 selected), Section 15 (Visual Direction — Hero)

---

### gallery.ts

**Purpose:** Gallery teaser images — 3-4 project photos with alt text, source URLs, and captions.

**Exported Constant:** export const galleryData: GalleryImage[] = { ... }

**TypeScript Interface:**

```typescript
export interface GalleryImage {
  id: string
  src: string
  alt: string
  caption?: string
  isFeatured: boolean
}
```

**Data Source:** Research Section 6 (Case Studies / Our Work), Section 15 (Visual Direction — Gallery)

---

### founder.ts

**Purpose:** Founder story data — names, founding year, origin story, photo. Multiple [REPLACE] placeholders.

**Exported Constant:** export const founderData: FounderStory = { ... }

**TypeScript Interface:**

```typescript
export interface FounderStory {
  name: string
  foundingYear: number | null
  originStory: string
  whyDifferent: string
  photoUrl: string
  placement: string
}
```

**Data Source:** Research Section 19 (Brand Voice Signals), Content Strategy Section 9 (Founder Story Strategy). Names, year, and photo are [REPLACE] placeholders.

---

### serviceArea.ts

**Purpose:** Service area data — communities list for geographic eligibility confirmation.

**Exported Constant:** export const serviceAreaData: ServiceAreaData = { ... }

**TypeScript Interface:**

```typescript
export interface ServiceAreaData {
  heading: string
  description: string
  communities: string[]
  contactCta: string
}
```

**Data Source:** Research Section 1 (Service Areas), Section 21 (Gap #2). Communities list is [REPLACE] placeholder.

---

### objections.ts

**Purpose:** Objection handling data for QA reference — maps objections to sections and refutation content.

**Exported Constant:** export const objectionsData: Objection[] = { ... }

**TypeScript Interface:**

```typescript
export interface Objection {
  id: string
  objection: string
  severity: number
  refutationType: 'testimonial' | 'data' | 'process'
  landingSection: string
  refutationCopy: string
}
```

**Data Source:** Content Strategy Section 6 (Objection Handling Map)

---

### types/index.ts

**Purpose:** Shared TypeScript interfaces and types used across all data files and components.

**Exported Contents:**

```typescript
export interface CTA {
  text: string
  href: string
  intent: 'low' | 'medium' | 'high'
  placement: string
  variant: 'primary' | 'secondary' | 'ghost' | 'emergency'
}

export interface Service {
  id: string
  title: string
  headline: string
  description: string
  benefitBullets: string[]
  imageUrl: string
  imageAlt: string
  cta: CTA
  isFeatured: boolean
  priority: number
  keywords: string[]
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  context?: string
  themes: string[]
  isSelectedFor: 'featured' | 'supporting'
  priority: number
}

export interface FAQData {
  id: string
  question: string
  answer: string
  softCta?: string
  priority: number
  category: 'objection' | 'pricing' | 'process' | 'credibility' | 'service-breadth'
}

export interface ProcessStepData {
  id: string
  number: number
  title: string
  description: string
}

export interface TrustItem {
  id: string
  icon: string
  label: string
  detail?: string
  placement: 'trust-bar' | 'hero' | 'both'
}

export interface SEOData {
  metaTitle: string
  metaDescription: string
  ogTitle: string
  ogDescription: string
  ogImage: string
  urlSlug: string
  structuredData: Record<string, unknown>
}

export interface SiteConfig {
  businessName: string
  businessSlug: string
  url: string
  niche: string
  visualProfile: 'precision' | 'warmth' | 'authority' | 'energy'
  heroVariant: 'A' | 'B' | 'C' | 'D'
  sectionVariantSelections: {
    testimonials: 'A' | 'B' | 'C' | 'D'
    services: 'A' | 'B' | 'C' | 'D'
    process: 'A' | 'B' | 'C' | 'D'
    faq: 'A' | 'B' | 'C'
  }
  conditionalSections: {
    has_founder_story: boolean
    has_service_area: boolean
    has_pricing: boolean
    has_emergency_service: boolean
    has_certifications: boolean
    has_gallery: boolean
    has_seasonal_angle: boolean
    has_insurance_info: boolean
    has_before_after: boolean
    has_brands_equipment: boolean
  }
  nicheVisualParams: {
    card_style: 'flat' | 'elevated' | 'bordered' | 'glass'
    image_treatment: 'full-bleed' | 'rounded' | 'framed' | 'circle'
    section_transition: 'hard-cut' | 'gradient' | 'angled' | 'wave'
    content_density: 'minimal' | 'standard' | 'rich'
    icon_style: 'line' | 'filled' | 'duotone' | 'none'
    animation_intensity: 'none' | 'subtle' | 'moderate'
    section_spacing: 'tight' | 'standard' | 'generous'
  }
  componentTokens: {
    card_radius: string
    card_shadow: string
    card_border: string
    card_border_light: string
    section_gap: string
    content_max_width: string
    button_radius: string
    animation_duration: string
    animation_easing: string
  }
}

export interface Objection {
  id: string
  objection: string
  severity: number
  refutationType: 'testimonial' | 'data' | 'process'
  landingSection: string
  refutationCopy: string
}

export interface FounderStory {
  name: string
  foundingYear: number | null
  originStory: string
  whyDifferent: string
  photoUrl: string
  placement: string
}

export interface VoiceParams {
  person: '1st-person-plural' | '1st-person-singular' | '3rd-person'
  formality: 'casual' | 'professional' | 'formal'
  sentenceLength: 'short' | 'mixed' | 'long'
  vocabulary: 'plain-english' | 'trade-specific' | 'premium-elevated'
  humor: 'none' | 'subtle' | 'moderate'
  emotionalAngle: string
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
  caption?: string
  isFeatured: boolean
}

export interface NavItem {
  id: string
  label: string
  href: string
}

export interface SocialLink {
  label: string
  url: string
  icon: string
}

export interface Benefit {
  icon: string
  title: string
  description: string
}
```

**Data Source:** Landing Plan Sections 5, 6, 7; Content Strategy Section 4 (Voice Params); Research Section 19 (Brand Voice Signals)

## 8. Typography Scale

| Element | Font Family | Size (Mobile) | Size (Desktop) | Weight | Letter Tracking | Line Height | Color on Dark | Color on Light |
|---|---|---|---|---|---|---|---|---|
| H1 | DM Sans | text-4xl (2.25rem/36px) | text-5xl md:text-6xl lg:text-7xl (3rem→3.75rem→4.5rem) | font-bold (700) | tracking-tight (-0.025em) | leading-tight (1.25) | #ffffff | N/A (H1 only on dark) |
| H2 | DM Sans | text-2xl (1.5rem/24px) | text-3xl md:text-4xl (1.875rem→2.25rem) | font-semibold (600) | tracking-tight (-0.025em) | leading-tight (1.25) | #ffffff | #1c1917 |
| H3 | DM Sans | text-xl (1.25rem/20px) | text-xl md:text-2xl (1.25rem→1.5rem) | font-semibold (600) | tracking-tight (-0.025em) | leading-snug (1.375) | #ffffff | #1c1917 |
| H4 | DM Sans | text-lg (1.125rem/18px) | text-lg (1.125rem/18px) | font-semibold (600) | tracking-normal | leading-snug (1.375) | #ffffff | #1c1917 |
| Body / Paragraph | Plus Jakarta Sans | text-lg (1.125rem/18px) | text-lg (1.125rem/18px) | font-normal (400) | tracking-normal | leading-relaxed (1.625) | #a8a29e | #78716c |
| Body Large / Lead | Plus Jakarta Sans | text-lg (1.125rem/18px) | text-xl (1.25rem/20px) | font-normal (400) | tracking-normal | leading-relaxed (1.625) | #a8a29e | #78716c |
| Small / Caption | Plus Jakarta Sans | text-sm (0.875rem/14px) | text-sm (0.875rem/14px) | font-normal (400) | tracking-normal | leading-normal (1.5) | #a8a29e | #78716c |
| CTA Primary Button | DM Sans | text-lg (1.125rem/18px) | text-lg (1.125rem/18px) | font-semibold (600) | tracking-normal | leading-none | #ffffff (on accent) | N/A (always on accent) |
| CTA Secondary Button | DM Sans | text-base (1rem/16px) | text-base (1rem/16px) | font-medium (500) | tracking-normal | leading-none | #ffffff (on dark) | #1c1917 (on light) |
| Navigation | DM Sans | text-sm (0.875rem/14px) | text-base (1rem/16px) | font-medium (500) | tracking-normal | leading-none | #ffffff | N/A (nav always on dark) |
| Trust Bar Text | Plus Jakarta Sans | text-sm (0.875rem/14px) | text-base (1rem/16px) | font-semibold (600) | tracking-normal | leading-normal (1.5) | N/A (trust bar on light) | #1c1917 |
| Testimonial Quote | Plus Jakarta Sans | text-lg (1.125rem/18px) | text-xl (1.25rem/20px) | font-normal (400) | tracking-normal | leading-relaxed (1.625) | #ffffff | N/A (testimonials on dark) |
| Testimonial Author | Plus Jakarta Sans | text-sm (0.875rem/14px) | text-base (1rem/16px) | font-semibold (600) | tracking-normal | leading-normal (1.5) | #a8a29e | N/A |
| FAQ Question | DM Sans | text-base (1rem/16px) | text-lg (1.125rem/18px) | font-semibold (600) | tracking-normal | leading-snug (1.375) | N/A (FAQ on light) | #1c1917 |
| FAQ Answer | Plus Jakarta Sans | text-base (1rem/16px) | text-lg (1.125rem/18px) | font-normal (400) | tracking-normal | leading-relaxed (1.625) | N/A (FAQ on light) | #78716c |
| Process Step Number | DM Sans | text-5xl (3rem/48px) | text-5xl (3rem/48px) | font-bold (700) | tracking-tight | leading-none | N/A (process on light) | #c2704e (accent at 20% opacity → text-accent/20) |
| Process Step Title | DM Sans | text-lg (1.125rem/18px) | text-xl (1.25rem/20px) | font-semibold (600) | tracking-tight | leading-snug (1.375) | N/A | #1c1917 |

**Font Loading Specification:**

```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
```

Weights loaded:
- DM Sans: 400 (normal), 500 (medium), 600 (semibold), 700 (bold), 400i (italic), 500i (italic)
- Plus Jakarta Sans: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

No extra weights loaded. display=swap ensures text remains visible during font load.

**Tailwind Configuration Notes:**

```javascript
// tailwind.config.mjs
export default {
  theme: {
    extend: {
      fontFamily: {
        heading: ['DM Sans', 'system-ui', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        accent: '#c2704e',
        'accent-hover': '#a85d3f',
        dark: '#1a1410',
        'dark-variant': '#1c1917',
        'dark-footer': '#0a0908',
      },
      fontSize: {
        // H1 mobile override — text-4xl for mobile base
        // Standard Tailwind scale handles md/lg breakpoints
      },
    },
  },
}
```

Key customizations:
- fontFamily.heading → DM Sans
- fontFamily.body → Plus Jakarta Sans
- Custom accent color (#c2704e) and hover variant (#a85d3f)
- Custom dark background colors (#1a1410, #1c1917, #0a0908)
- All font sizes use standard Tailwind scale (no custom sizes needed)

## 9. Spacing System

### Section Padding

| Section | Vertical Padding (Mobile) | Vertical Padding (Desktop) | Horizontal Padding (Mobile) | Horizontal Padding (Desktop) |
|---|---|---|---|---|
| All standard sections | py-16 (64px) | py-24 md:py-32 (96px→128px) | px-4 (16px) | px-6 md:px-8 (24px→32px) |
| Hero | py-24 (96px) | py-24 md:py-32 lg:py-40 or min-h-screen | px-4 (16px) | px-6 md:px-8 (24px→32px) |
| Trust Bar | py-6 (24px) | py-8 (32px) | px-4 (16px) | px-6 md:px-8 (24px→32px) |
| Final CTA | py-20 (80px) | py-24 md:py-32 (96px→128px) | px-4 (16px) | px-6 md:px-8 (24px→32px) |
| Footer | py-10 (40px) | py-12 (48px) | px-4 (16px) | px-6 md:px-8 (24px→32px) |

### Container Widths

| Breakpoint | Max Width | Tailwind Class |
|---|---|---|
| Default (mobile) | 100% | max-w-full |
| sm (640px+) | 640px | max-w-screen-sm |
| md (768px+) | 768px | max-w-screen-md |
| lg (1024px+) | 1280px | max-w-7xl |
| xl (1280px+) | 1280px | max-w-7xl |

Content max-width within containers: max-w-2xl (672px / 42rem) per Warmth profile's content_max_width token for body text blocks. Section-level containers use max-w-7xl for grid layouts.

### Element Gaps

| Context | Gap Value (Mobile) | Gap Value (Desktop) | Tailwind Class |
|---|---|---|---|
| Section heading to content | mt-8 (32px) | mt-8 md:mt-12 (32px→48px) | mt-8 md:mt-12 |
| Card grid gap | gap-4 (16px) | gap-6 md:gap-8 (24px→32px) | gap-4 md:gap-6 lg:gap-8 |
| Between cards internal elements | gap-3 (12px) | gap-4 (16px) | gap-3 md:gap-4 |
| CTA button group gap | gap-3 (12px) | gap-4 (16px) | gap-3 md:gap-4 |
| Trust bar item gap | gap-6 (24px) | gap-8 md:gap-12 (32px→48px) | gap-6 md:gap-8 lg:gap-12 |
| FAQ item gap | gap-0 (divider-based) | gap-0 (divider-based) | border-t border-stone-200 (light) / border-white/10 (dark) |
| Process step gap | gap-6 (24px) | gap-8 (32px) | gap-6 md:gap-8 |
| Benefit item gap | gap-6 (24px) | gap-8 md:gap-10 (32px→40px) | gap-6 md:gap-8 lg:gap-10 |
| Testimonial card gap | gap-4 (16px) | gap-6 (24px) | gap-4 md:gap-6 |
| Headline to subheadline | mt-4 (16px) | mt-6 (24px) | mt-4 md:mt-6 |
| Subheadline to CTA | mt-8 (32px) | mt-10 (40px) | mt-8 md:mt-10 |

### Component Internal Padding

| Component | Padding (Mobile) | Padding (Desktop) | Tailwind Class |
|---|---|---|---|
| Card (standard) | p-5 (20px) | p-6 md:p-8 (24px→32px) | p-5 md:p-6 lg:p-8 |
| Card (compact — trust, testimonial) | p-4 (16px) | p-5 md:p-6 (20px→24px) | p-4 md:p-5 lg:p-6 |
| Button (primary CTA) | px-6 py-3.5 | px-7 py-4 | px-6 py-3.5 md:px-7 md:py-4 |
| Button (secondary CTA) | px-5 py-2.5 | px-6 py-3 | px-5 py-2.5 md:px-6 md:py-3 |
| Input field | px-4 py-3 | px-4 py-3 | px-4 py-3 |
| Section heading area | pb-0 | pb-0 | — (heading has its own margin-bottom via component) |

**Spacing Scale Note:** All spacing values use the standard Tailwind spacing scale. No custom values need to be added to tailwind.config.mjs. The generous section_spacing parameter is achieved through py-24 md:py-32 (which maps to Tailwind's default 6rem/8rem scale), consistent with the Warmth profile's section_gap: 100px target.

**Niche Spacing Alignment:** The spacing values align with the generous section_spacing parameter from Niche Visual Parameters (Section 2). Section padding of py-24 md:py-32 delivers the generous vertical breathing room. Card padding of p-6 md:p-8 provides comfortable internal spacing. Element gaps of gap-6 md:gap-8 maintain the open, unhurried feel. This is consistent with the Warmth profile's component_tokens.section_gap: py-24 md:py-32.

## 10. Responsive Breakpoints

### Navigation

**Default (base / mobile-first):** Logo left, hamburger icon right. Height 56px. Background: dark with backdrop-blur. Mobile menu panel slides down with stacked nav links and CTA button at bottom.

**sm (640px+):** No change from base.

**md (768px+):** No change from base (mobile menu still active).

**lg (1024px+):** Hamburger hidden. Logo left, horizontal nav links center, CTA button right. Height 72px. All items visible in single row.

**xl (1280px+):** Same as lg. Wider container spacing.

### Hero

**Default (base / mobile-first):** Min-height 80vh. Headline text-4xl, centered. Subheadline text-base, centered. CTAs stacked vertically (primary on top, secondary below), centered, full-width. Background image with bg-black/60 overlay, no parallax (background-attachment: scroll). Trust badges wrap to 2 columns at bottom.

**sm (640px+):** Headline text-4xl. CTAs still stacked but auto-width.

**md (768px+):** Headline text-5xl. CTAs side by side, centered, auto-width. Trust badges in single row.

**lg (1024px+):** Min-height 100vh (full viewport). Headline text-6xl. Subheadline text-lg. Background parallax enabled (background-attachment: fixed). Trust badges anchored bottom-center.

**xl (1280px+):** Headline text-7xl. Wider max-width on headline (max-w-4xl).

### Trust Bar

**Default (base / mobile-first):** Items wrap to 2 rows (3 top, 2 bottom). Icon above label, centered. No dividers. py-6, px-4.

**sm (640px+):** Items in 2 rows, slightly more horizontal space. Icon left of label.

**md (768px+):** 5 items in a single row, compact. Vertical dividers between items (border-r border-stone-200). py-8.

**lg (1024px+):** 5 items evenly spaced in single row. Generous gap. py-8.

**xl (1280px+):** No change from lg.

### Gallery Teaser

**Default (base / mobile-first):** Single column stack. All images full-width with rounded-2xl. Section heading left-aligned. CTA link right-aligned below images. py-16, px-4.

**sm (640px+):** No change from base.

**md (768px+):** Featured image full-width, supporting images in 2-column grid. Section heading and CTA on same row (heading left, CTA right). py-24.

**lg (1024px+):** Asymmetric grid — featured image spans 2 columns, supporting images in 2-column grid. py-24, max-w-7xl container. py-24 md:py-32.

**xl (1280px+):** Same layout, wider container.

### Services

**Default (base / mobile-first):** Single column stack. All service cards full-width. Featured service card: image top, content below (same layout as others but with larger image). Standard cards: image top, title, description, bullets, CTA. py-16, px-4.

**sm (640px+):** No change from base.

**md (768px+):** Featured service card: horizontal split (image left 50%, content right 50%). Supporting services: 2-column grid. py-24.

**lg (1024px+):** Featured service card: wider horizontal split (image left 60%, content right 40%). Supporting services: 2-column grid with 3 rows. py-24 md:py-32, max-w-7xl container.

**xl (1280px+):** Same layout, wider container. Supporting services: 3-column grid with 2 rows (featured spans full width above).

### Why Choose Us

**Default (base / mobile-first):** Single column stack. Heading top, centered. Benefits list below, each item stacked vertically (icon + title inline, description below). CTA button full-width at bottom. py-16, px-4.

**sm (640px+):** No change from base.

**md (768px+):** Two-column layout begins: heading left (50%), benefits right (50%). CTA auto-width. py-24.

**lg (1024px+):** Two-column editorial: heading left (40%, vertically centered), benefits right (60%). Magazine spread feel with generous whitespace. py-24 md:py-32.

**xl (1280px+):** Same layout, wider container.

### About / Founder

**Default (base / mobile-first):** Single column stack. Photo placeholder top (aspect-[3/2], rounded-2xl). Story content below. py-16, px-4.

**sm (640px+):** No change from base.

**md (768px+):** Two-column split: photo left (50%), content right (50%). py-24.

**lg (1024px+):** Two-column split: photo left (40%), content right (60%). py-24 md:py-32.

**xl (1280px+):** Same layout, wider container.

### Process

**Default (base / mobile-first):** Vertical stack. Steps numbered 1-4 with vertical connector line on left. Step number, title, description stacked per step. py-16, px-4.

**sm (640px+):** No change from base.

**md (768px+):** 2×2 grid — 2 steps per row. Horizontal connector within rows, vertical connector between rows. py-24.

**lg (1024px+):** 4-column horizontal flow, left to right. Horizontal connector line between steps. Large step numbers as visual anchors. py-24 md:py-32.

**xl (1280px+):** Same layout, wider container.

### Testimonials

**Default (base / mobile-first):** Single column stack. Featured testimonial first (full-width card, large quote). Supporting testimonials stacked below. "Read More Reviews" link at bottom. py-16, px-4.

**sm (640px+):** No change from base.

**md (768px+):** Featured testimonial full-width. Supporting testimonials in 2-column side-by-side. py-24.

**lg (1024px+):** Featured testimonial full-width with generous padding. Supporting testimonials in 2-column layout below. py-24 md:py-32.

**xl (1280px+):** Same layout, wider container. Larger quote text on featured.

### Service Area

**Default (base / mobile-first):** Single column, centered. Heading and description. Community list wraps naturally. py-16, px-4.

**sm (640px+):** No change from base.

**md (768px+):** Wider container. Community list in 2-column layout. py-24.

**lg (1024px+):** Centered, max-w-4xl. Community list in 3-column layout. py-24 md:py-32.

**xl (1280px+):** No change from lg.

### FAQ

**Default (base / mobile-first):** Single column accordion, full-width. Question text-base, answer text-base. Chevron icon right-aligned. py-16, px-4.

**sm (640px+):** No change from base.

**md (768px+):** Accordion max-w-3xl, centered. Question text-lg, answer text-lg. py-24.

**lg (1024px+):** Accordion max-w-3xl (680px per Warmth content_max_width), centered. py-24 md:py-32.

**xl (1280px+):** No change from lg.

### Final CTA

**Default (base / mobile-first):** Centered layout. Headline text-3xl. Subheadline text-base. CTA button full-width. Trust reminder in small text. py-20, px-4.

**sm (640px+):** CTA button auto-width.

**md (768px+):** Headline text-4xl. CTA auto-width. py-24.

**lg (1024px+):** Headline text-5xl. Subheadline text-lg. CTA large with px-7 py-4. py-24 md:py-32.

**xl (1280px+):** Headline text-6xl. Same CTA sizing.

### Footer

**Default (base / mobile-first):** Single column, centered. Business name, phone, email, address stacked. Social links as icon row, centered. Copyright centered. py-10, px-4.

**sm (640px+):** No change from base.

**md (768px+):** Same layout, slightly more horizontal spacing. py-12.

**lg (1024px+):** Same layout, max-w-7xl container. py-12.

**xl (1280px+):** Same layout.

### Global Breakpoint Rules

**Typography scaling:** H1: text-4xl base → text-5xl at md → text-6xl at lg → text-7xl at xl. H2: text-2xl base → text-3xl at md → text-4xl at lg. Body: text-lg at all breakpoints (18px minimum per Visual System).

**Container width:** max-w-full base → max-w-7xl at lg (1280px). Content blocks: max-w-2xl (672px) for body text per Warmth profile.

**Section padding scaling:** py-16 base → py-24 at md → py-24 md:py-32 at lg.

**Navigation behavior:** Hamburger menu below lg, horizontal nav at lg+.

**CTA button sizing:** w-full below md, auto width at md+. Primary CTA always px-7 py-4 on desktop, px-6 py-3.5 on mobile.

## 11. Plan Validation Checklist

| Check | Status | Notes |
|---|---|---|
| Section sequence matches niche template (or adaptation justified) | ✅ | Visual Trades template used with 6 documented adaptations (removed Before/After and Seasonal, added Trust Bar, Why Choose Us, About/Founder, Navigation) |
| Hero variant aligns with Message Framework (Content Strategy §1) | ✅ | Hero A (Visual Impact) selected — aligns with Before→After framework per Content Strategy Section 1 |
| All conditional sections have data dependencies verified | ✅ | 10 conditional sections evaluated with include/exclude decisions and research source citations |
| Niche visual parameters defined and justified | ✅ | All 7 parameters defined with justification citing niche, profile, and research data |
| Typography pairing matches niche category | ✅ | DM Sans / Plus Jakarta Sans — matches Warmth profile mapping for Visual Trades/landscaping niche |
| Dark/light map creates visual rhythm (no 3+ consecutive same) | ✅ | D-L-D-L-L-D-L-D-L-L-D-D — two adjacent light pairs differentiated by stone-50 vs stone-100 |
| H1 includes primary keyword from Research §9 | ✅ | H1 is conversion-optimized ("Your Yard, Transformed..."); "landscaping Orlando" appears in meta title, first paragraph, H2s, URL slug, and structured data per Content Strategy Section 7 |
| Every section has a conversion objective from Content Strategy §3 | ✅ | All 13 sections have conversion objectives cited from Content Strategy Section 3 |
| Every section has a section variant selected and justified | ✅ | Hero A, Testimonials B, Services C, Process A, FAQ A — all justified with content volume, niche aesthetic, and conversion objective |
| Component tree lists all components with Astro/React justification | ✅ | 15 Astro components + 2 React components (MobileMenu, FAQAccordion) with specific interactivity justifications |
| Every data file has a defined interface and data source | ✅ | 15 data files + types/index.ts, all with full TypeScript interfaces and cited data sources |
| Responsive breakpoints defined for every section | ✅ | All 13 sections have base/sm/md/lg/xl breakpoint specifications |
| Non-negotiable decision from Research §17 respected | ✅ | "The landing page must feel like a personal introduction to a trusted family business" — Warmth profile selected, terracotta accent (not generic green), personal About/Founder section included, warm dark backgrounds, humanist typography, editorial layouts — all reinforce the personal, non-corporate identity |
| No section included without data to populate it | ✅ | Before/After excluded (no structured content), Seasonal excluded (no data), Pricing excluded (no numbers). Conditional sections with partial data use [REPLACE] placeholders. |
| CTA assignments from Content Strategy §5 reflected in section architecture | ✅ | Hero: primary + secondary; Services: per-service medium; Why Choose Us: medium; Process: medium; Testimonials: low (Read More Reviews); FAQ: soft CTAs in answers; Final CTA: high (Call for Your Free Estimate) |
| Founder story placement matches Content Strategy §9 | ✅ | About/Founder section placed between Why Choose Us and Testimonials per Content Strategy Section 9 recommendation |
