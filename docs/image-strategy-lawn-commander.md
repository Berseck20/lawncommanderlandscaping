# Image Strategy: Lawn Commander LLC

## 1. Image Profile Summary

**Business:** Lawn Commander LLC

**Niche:** Landscaping

**Visual Profile:** Warmth [FROM PROFILE — Profile B "Warmth"]

**Hero Variant:** visual-impact [FROM LANDING PLAN — Section 1]

**Image Treatment:** rounded [FROM siteConfig.nicheVisualParams.imageTreatment]

**Image Density Target:** 8–12 images (image-heavy niche — visual trades) [FROM VISUAL SYSTEM — Section 6, Image Density Rules]

**Role Priority:** proof → emotional → attention → trust → contextual → objection [FROM VISUAL SYSTEM — Section 6, Image Role Rules: visual trades niche]

**Profile CSS Filter:** `filter: saturate(1.1) hue-rotate(5deg);` [FROM PROFILE — Warmth default]

**Active Conditional Sections Requiring Images:** Gallery (4 image slots — GalleryTeaser renders galleryImages[0] as featured + galleryImages[1–3] as supporting), Founder Portrait (1 slot — hasFounderStory: true) [FROM siteConfig.conditionalSections]

**Excluded Conditional Sections:** Before/After (hasBeforeAfter: false), Brands/Equipment (hasBrandsEquipment: false), Certifications (hasCertifications: false) [FROM siteConfig.conditionalSections]

---

## 2. Image Inventory

| Slot ID | Section | Role | Type | Description | Composition | Orientation | Aspect Ratio | Min Dimensions (2x) | CSS Treatment | Alt Text | Priority |
|---|---|---|---|---|---|---|---|---|---|---|---|
| hero-bg | Hero | attention | hero-background | A stunning completed Orlando landscape transformation — lush green lawn, colorful plantings (pentas, crotons), clean hardscape borders, residential home visible in background. Morning golden-hour light casting warm tones across the yard. The image must represent the "after" that the target customer desires — the aspirational end result. Subject should occupy the right 60% of frame; left 40% reserved for headline overlay area. Must NOT include: competitor logos, workers without PPE, messy work-in-progress debris, watermarks. | wide-shot, 3/4-angle from slightly elevated position showing the full front yard transformation | landscape | 16/9 | 2400×1350 px | Filter: `filter: saturate(1.1) hue-rotate(5deg);` (via .image-warm-wash). Overlay: `bg-black/60`. Object fit: `object-cover`. Image treatment class: `.image-warm-wash`. Border radius: `rounded-none` (full-bleed, edge-to-edge). Responsive: `block` at all breakpoints. | Completed landscape transformation in Orlando by Lawn Commander | Critical |
| service-featured | Services | proof | service-photo | The crown-jewel landscape design and installation project — a complete front or back yard overhaul showing custom plantings, hardscape installation, sod, and mulch. This is the single most important proof image on the page after the hero. Must clearly show design intentionality — not random plantings but a thoughtful, designed landscape with color coordination, texture contrast, and clear lines. Morning or late-afternoon light. Must NOT include: before-state debris, competitor vehicles/logos, unfinished edges. | medium-shot, 3/4-angle showing the installed landscape from a viewer's perspective approaching the home | landscape | 4/3 | 1600×1200 px | Filter: `filter: saturate(1.1) hue-rotate(5deg);` (via .image-warm-wash). Overlay: none. Object fit: `object-cover`. Image treatment class: `.image-warm-wash`. Border radius: `rounded-2xl`. Container: `md:w-3/5 aspect-[4/3] overflow-hidden rounded-2xl`. Loading: `lazy`. Responsive: `block` at all breakpoints. | Completed landscape design and installation project by Lawn Commander in Orlando | Critical |
| service-lawncare | Services | proof | service-photo | A well-maintained residential lawn after a Lawn Commander service visit — crisp mowing lines, edged borders, healthy green grass, no weeds visible. Shows the recurring maintenance result, not a one-time cleanup. The lawn should look like it belongs on a magazine cover — the aspirational standard for a maintenance customer. Must NOT include: patchy grass, weeds, brown spots, messy edging. | medium-shot, straight-on view of a manicured lawn with clean lines | landscape | 4/3 | 1600×1200 px | Filter: `filter: saturate(1.1) hue-rotate(5deg);` (via .image-warm-wash). Overlay: none. Object fit: `object-cover`. Image treatment class: `.image-warm-wash`. Border radius: `rounded-2xl`. Container: `aspect-[4/3] overflow-hidden rounded-2xl mb-6`. Loading: `lazy`. Responsive: `block` at all breakpoints. | Well-maintained Orlando lawn by Lawn Commander | Important |
| service-property | Services | proof | service-photo | A property after a full clean-up and brush removal — the dramatic "reclaimed" look. Overgrown bushes and trees cleared, yard restored to a clean and presentable state. This image should convey the transformation from "unmanageable" to "enjoyable." A clean yard with visible cleared areas, fresh mulch or clean ground. Must NOT include: the before-state mess visible in the same frame (that's for before/after pairs), unsafe working conditions, worker without PPE. | wide-shot showing the cleaned-up property from the street view | landscape | 4/3 | 1600×1200 px | Filter: `filter: saturate(1.1) hue-rotate(5deg);` (via .image-warm-wash). Overlay: none. Object fit: `object-cover`. Image treatment class: `.image-warm-wash`. Border radius: `rounded-2xl`. Container: `aspect-[4/3] overflow-hidden rounded-2xl mb-6`. Loading: `lazy`. Responsive: `block` at all breakpoints. | Property cleanup and brush removal by Lawn Commander | Important |
| service-pressure | Services | proof | service-photo | A sidewalk or walkway surface after professional pressure washing — one half visibly clean and bright, the other half showing the before-state discoloration (if possible to show the contrast in a single shot). This demonstrates the dramatic difference pressure washing makes. Alternatively, a fully cleaned walkway with visible clean concrete lines and no mildew. Must NOT include: standing water, unsafe wet surfaces with people walking, damaged concrete. | medium-shot, straight-on or slight downward angle showing the clean surface texture | landscape | 4/3 | 1600×1200 px | Filter: `filter: saturate(1.1) hue-rotate(5deg);` (via .image-warm-wash). Overlay: none. Object fit: `object-cover`. Image treatment class: `.image-warm-wash`. Border radius: `rounded-2xl`. Container: `aspect-[4/3] overflow-hidden rounded-2xl mb-6`. Loading: `lazy`. Responsive: `block` at all breakpoints. | Pressure washing results by Lawn Commander in Orlando | Important |
| service-sod | Services | proof | service-photo | Fresh sod installation on a residential yard — lush, even, bright green new sod laid in clean rows with fresh mulch in adjacent beds. The contrast between the new sod and any remaining old lawn should be visible to demonstrate the transformation. This is a key "before→after" proof image for the sod service. Must NOT include: brown or dying sod patches, uneven laying, exposed dirt. | wide-shot from slightly elevated position showing the full sodded area | landscape | 4/3 | 1600×1200 px | Filter: `filter: saturate(1.1) hue-rotate(5deg);` (via .image-warm-wash). Overlay: none. Object fit: `object-cover`. Image treatment class: `.image-warm-wash`. Border radius: `rounded-2xl`. Container: `aspect-[4/3] overflow-hidden rounded-2xl mb-6`. Loading: `lazy`. Responsive: `block` at all breakpoints. | Fresh sod and mulch installation by Lawn Commander | Important |
| service-irrigation | Services | proof | service-photo | An irrigation system component — sprinkler head in action with clean water spray pattern over a green lawn, or a technician repairing/troubleshooting a sprinkler system. This image should communicate expertise and system functionality. If showing a technician, they should be in branded uniform (if available) and appear professional and focused. Must NOT include: broken/water-wasting sprinklers, flooded areas, unbranded competitor uniforms. | close-up or medium-shot of sprinkler head in operation, or detail-shot of repair work | landscape | 4/3 | 1600×1200 px | Filter: `filter: saturate(1.1) hue-rotate(5deg);` (via .image-warm-wash). Overlay: none. Object fit: `object-cover`. Image treatment class: `.image-warm-wash`. Border radius: `rounded-2xl`. Container: `aspect-[4/3] overflow-hidden rounded-2xl mb-6`. Loading: `lazy`. Responsive: `block` at all breakpoints. | Irrigation system repair by Lawn Commander in Orlando | Nice-to-have |
| gallery-featured | Gallery | proof | project-photo | The single best landscape transformation photo in the portfolio — a front yard before→after or a completed project that makes visitors say "I want that." This is the gallery's hero image and spans 2 columns in the grid. Must show a complete, high-impact transformation with lush plantings, clean lines, and a finished, polished appearance. This image competes directly with competitor galleries and must be the strongest visual proof on the page. Morning golden-hour light preferred. Must NOT include: unfinished work, debris, competitor logos. | wide-shot, 3/4-angle from street view showing the complete front yard transformation | landscape | 16/9 | 2400×1350 px | Filter: `filter: saturate(1.1) hue-rotate(5deg);` (via .image-warm-wash). Overlay: none. Object fit: `object-cover`. Image treatment class: `.image-warm-wash`. Border radius: `rounded-2xl`. Container: `md:col-span-2 aspect-[16/9] overflow-hidden rounded-2xl`. Loading: `lazy`. Responsive: `block` at all breakpoints. | Complete front yard landscape transformation in Orlando | Critical |
| gallery-2 | Gallery | proof | project-photo | A custom landscape installation showing new plantings, mulch beds, and hardscape details — a different project than gallery-featured, showcasing variety in the portfolio. Mid-stage or recently-completed installation with visible design intentionality. Must NOT include: same project as gallery-featured, before-state debris, competitor logos. | medium-shot, 3/4-angle showing the installed landscape details | landscape | 4/3 | 1600×1200 px | Filter: `filter: saturate(1.1) hue-rotate(5deg);` (via .image-warm-wash). Overlay: none. Object fit: `object-cover`. Image treatment class: `.image-warm-wash`. Border radius: `rounded-2xl`. Container: `aspect-[4/3] overflow-hidden rounded-2xl`. Loading: `lazy`. Responsive: `block` at all breakpoints. | Custom landscape installation with new plantings and mulch | Important |
| gallery-3 | Gallery | proof | project-photo | Fresh sod installation showing a lush, even, bright green lawn — a close rival to gallery-featured for visual impact. The image should make the viewer feel the texture of the grass and want that result for their own yard. Must NOT include: patchy or dying sod, visible seams, bare edges. | medium-shot or wide-shot showing the sodded area from a viewer's perspective | landscape | 4/3 | 1600×1200 px | Filter: `filter: saturate(1.1) hue-rotate(5deg);` (via .image-warm-wash). Overlay: none. Object fit: `object-cover`. Image treatment class: `.image-warm-wash`. Border radius: `rounded-2xl`. Container: `aspect-[4/3] overflow-hidden rounded-2xl`. Loading: `lazy`. Responsive: `block` at all breakpoints. | Fresh sod installation creating a lush green lawn | Important |
| gallery-4 | Gallery | proof | project-photo | A property after clean-up and brush removal — showing the dramatic restoration from overgrown to clean. This image demonstrates the "reclaim your yard" value proposition visually. Must NOT include: before-state visible in same frame, unsafe conditions. | wide-shot showing the cleaned property from street level | landscape | 4/3 | 1600×1200 px | Filter: `filter: saturate(1.1) hue-rotate(5deg);` (via .image-warm-wash). Overlay: none. Object fit: `object-cover`. Image treatment class: `.image-warm-wash`. Border radius: `rounded-2xl`. Container: `aspect-[4/3] overflow-hidden rounded-2xl`. Loading: `lazy`. Responsive: `block` at all breakpoints. | Property clean-up and brush removal results | Important |
| founder-portrait | Founder/About | trust | team-photo | The Lawn Commander team — a warm, approachable, professional photo of the founders/team members. Casual but professional setting — standing in front of a completed project, in a yard they've transformed, or at their workspace. Smiling, making eye contact with camera, wearing branded clothing or clean work attire if available. This image transforms the business from "a company" to "real people you can trust." Warm, golden-hour lighting preferred. Must NOT include: competitor logos, messy backgrounds, unprofessional poses, faces obscured. | environmental-portrait, medium-shot showing 1–4 team members from waist up, with a landscape backdrop | landscape | 3/2 | 1600×1066 px | Filter: none (faces must not be color-shifted). Overlay: none. Object fit: `object-cover`. Image treatment class: none. Border radius: `rounded-2xl`. Container: `aspect-[3/2] rounded-2xl overflow-hidden`. Loading: `lazy`. Responsive: `block` at all breakpoints. | Lawn Commander family team — Orlando landscaping professionals | Important |
| logo | Header | trust | logo | The Lawn Commander LLC web logo — the existing PNG logo hosted on Squarespace CDN. White/transparent background, horizontal layout, clean rendering at 40px (mobile) and 48px (desktop) display height. SVG format preferred for sharpness at all sizes, but existing PNG is acceptable. | straight-on, product shot | landscape | N/A | Original file dimensions minimum | Filter: none. Overlay: none. Object fit: `object-contain`. Image treatment class: none. Border radius: `rounded-none`. Container: `h-10 md:h-12`. Loading: `eager`. Responsive: `block` at all breakpoints. | Lawn Commander | Critical |
| og-image | SEO/Meta | attention | og-image | A branded Open Graph image for social media sharing — 1200×630px. Dark warm background (#1a1410), business name "Lawn Commander LLC" in DM Sans bold white text, tagline "Your Yard, Transformed" in Plus Jakarta Sans, accent terracotta (#c2704e) underline or accent element, subtle landscape silhouette or gradient. This image does NOT appear on the page — it is used only when the page URL is shared on Facebook, LinkedIn, or iMessage. | graphic/branded layout | landscape | 1200/630 | 1200×630 px | N/A — not rendered in page CSS. Format: PNG or WebP. Typography: DM Sans (display font) + Plus Jakarta Sans (body font) per profile. | N/A (decorative — use `og:image` meta tag, no visible alt text) | Critical |

**Inventory Summary:** 14 image slots (1 logo + 1 hero background + 6 service photos + 4 gallery photos + 1 founder portrait + 1 OG image). Target range: 8–12 substantive photographs. Active inventory: 12 substantive photos (excluding logo and OG image) — within target range.

**Priority Breakdown:** Critical: 4 (hero-bg, service-featured, gallery-featured, logo). Important: 7 (service-lawncare, service-property, service-pressure, service-sod, gallery-2, gallery-3, gallery-4, founder-portrait). Nice-to-have: 1 (service-irrigation). Plus 1 Critical OG image (not a page-visible photo).

**[CLIENT MUST PROVIDE] Markings:** All image slots except `logo` and `og-image` are marked [CLIENT MUST PROVIDE] — no real project photography was available on the business website at the time of research. The Instagram feed @thelawncommander contains project photos but they were not accessible for extraction.

---

## 3. Shot List for Client

### Critical Images (Must Have Before Launch)

**hero-bg:** We need a photo of your best completed landscape transformation — a full front yard with lush lawn, colorful plantings, clean borders, and a finished, polished look. Ideally shot from a slightly elevated 3/4 angle showing the whole yard. The photo should be landscape (horizontal) and at least 2400 pixels wide. This image will appear in the hero section — the first thing visitors see. **Why it matters:** This is the first thing visitors see — it needs to immediately show the quality of your work and make them want that result for their own yard.

**service-featured:** We need a photo of your most impressive landscape design and installation project — a complete front or back yard overhaul showing custom plantings, hardscape, sod, and mulch in a designed, intentional arrangement. Ideally shot from a viewer's perspective approaching the home at 3/4 angle. The photo should be landscape and at least 1600 pixels wide. This image will appear in the featured service card. **Why it matters:** Landscape design is your highest-ticket service and your strongest differentiator — the photo needs to prove you can deliver a stunning, designed result.

**gallery-featured:** We need a photo of your single best landscape transformation — the project that makes people say "I want that yard." This should be a different project than the hero image, or a different angle of the same project. Ideally shot from the street showing the full front yard. The photo should be landscape and at least 2400 pixels wide. This image will appear as the large, featured gallery image spanning the full width of the gallery grid. **Why it matters:** Your gallery is your proof-of-work portfolio — visitors who are uncertain will scroll here to verify that your results are real and consistent.

**logo:** Your existing web logo is already in use. If you have a higher-resolution or SVG version, please provide it — it will render sharper at all screen sizes. **Why it matters:** The logo is your brand identity — a vector/SVG version ensures it looks crisp on retina displays and in the browser tab.

### Important Images (Should Have Before Launch)

**service-lawncare:** We need a photo of a well-maintained lawn after one of your service visits — crisp mowing lines, edged borders, healthy green grass, no weeds. Ideally shot straight-on showing clean parallel mowing stripes. The photo should be landscape and at least 1600 pixels wide. This image will appear in the lawn care service card. **Why it matters:** Lawn care is your most common service — the photo needs to prove your maintenance standard is above average.

**service-property:** We need a photo of a property after a full clean-up and brush removal — a dramatic "reclaimed yard" result. Ideally shot from the street view showing the clean, presentable outdoor space. The photo should be landscape and at least 1600 pixels wide. This image will appear in the property maintenance service card. **Why it matters:** Customers with overgrown yards need to see that you can handle the heavy clearing and deliver a clean result.

**service-pressure:** We need a photo of a sidewalk or walkway after pressure washing — showing clean, bright concrete with no mildew or stains. If possible, capture a single shot showing one half cleaned and one half uncleaned to demonstrate the dramatic difference. The photo should be landscape and at least 1600 pixels wide. This image will appear in the pressure washing service card. **Why it matters:** Pressure washing results are hard to describe in words — a photo showing the before/after contrast in a single frame sells the service instantly.

**service-sod:** We need a photo of a fresh sod installation — lush, even, bright green new sod laid in clean rows with fresh mulch in adjacent beds. Ideally shot from a slightly elevated position showing the full sodded area. The photo should be landscape and at least 1600 pixels wide. This image will appear in the sod and mulch service card. **Why it matters:** Sod installation is a visual transformation — customers need to see the "day one" result to feel confident investing.

**gallery-2:** We need a photo of a custom landscape installation — a different project than the hero and gallery-featured, showing new plantings, mulch beds, and hardscape details. Ideally a medium-shot showing the details of your design work. The photo should be landscape and at least 1600 pixels wide. **Why it matters:** Multiple projects in the gallery prove consistency — one great project could be lucky, but three or more proves reliable quality.

**gallery-3:** We need a photo of a sod installation result — a lush, even green lawn that makes the viewer feel the texture of the grass. The photo should be landscape and at least 1600 pixels wide. **Why it matters:** Sod is a high-impact, high-demand service — showing it in your gallery cross-sells visitors who came for landscape design.

**gallery-4:** We need a photo of a property after clean-up and restoration — showing the dramatic "reclaimed" result from overgrown to clean. The photo should be landscape and at least 1600 pixels wide. **Why it matters:** Property clean-up customers are often embarrassed about their yard — seeing a dramatic restoration gives them hope and confidence to call.

**founder-portrait:** We need a warm, professional photo of you and your team — standing in front of a completed project or in a yard you've transformed. Casual but professional. Smiling, making eye contact with the camera. Branded clothing or clean work attire if you have it. The photo should be landscape and at least 1600 pixels wide. This image will appear in the "Meet the Family" section. **Why it matters:** People hire people, not companies. A photo of your team transforms the page from "a business" to "real people I can trust with my yard."

### Nice-to-Have Images (Can Add After Launch)

**service-irrigation:** We need a photo of a sprinkler head in action with a clean water spray pattern over a green lawn, or a technician repairing an irrigation system component. The photo should be landscape and at least 1600 pixels wide. This image will appear in the irrigation repair service card. **Why it matters:** Irrigation repair is your lowest-priority service visually — the card still works without a photo, but a good image adds credibility.

### General Photography Guidelines for the Client

**Lighting:** Natural light preferred. Avoid harsh flash. Golden hour (early morning or late afternoon) produces the best results for outdoor work — warm tones that make landscapes look their best.

**Style:** Authentic, not overly staged. Clean and professional. Show real work in real environments. The photos should look like they were taken by a professional photographer on-site, not staged in a studio.

**Wardrobe:** Uniforms or branded clothing if available. Clean and presentable. No competitor logos visible anywhere in the frame.

**Settings:** Real job sites, real completed projects. Not studios. The authenticity of real Orlando properties is what sells.

**What to avoid:** Blurred faces, cluttered backgrounds, competitor logos, unsafe conditions, watermarked images, screenshots from social media, low-resolution phone photos sent via text message.

**File format:** High-resolution JPEG or RAW. Minimum dimensions per spec above. Do NOT send screenshots, compressed social media downloads, or photos taken from a phone's messaging app.

**Quantity:** Take 3–5 shots per slot so there are options. Variety in angle and framing helps — a wide shot, a medium shot, and a detail shot for each project gives the designer choices.

**Delivery:** Original files via Google Drive, Dropbox, or email. Not via text message (compression destroys quality).

---

## 4. Placeholder Specifications

### hero-bg

**Slot ID:** hero-bg

**Background Color:** bg-amber-950/80 (dark section — Warmth profile) [FROM PROFILE — Warmth placeholder for dark sections]

**Label Text:** `Completed landscape transformation — 16:9`

**Label Style:** `text-white/30 text-sm font-mono`

**Container Dimensions:** `aspect-[16/9] w-full` (full-bleed)

**Accent Border:** `border border-accent/20` (Critical priority — draws attention to the placeholder)

**Current Implementation:** The HeroVisualImpact component renders a gradient fallback `bg-gradient-to-b from-primary-dark to-primary-dark-variant` when the image URL starts with `[REPLACE`. This is acceptable — the gradient provides a dark, premium-looking fallback. When a real image is provided, the `<img>` tag will render with `absolute inset-0 w-full h-full object-cover` plus `bg-black/60` overlay.

**Responsive Behavior:** `block` at all breakpoints.

### service-featured

**Slot ID:** service-featured

**Background Color:** bg-amber-50 (light section — Warmth profile) [FROM PROFILE — Warmth placeholder for light sections]

**Label Text:** `Landscape design project — 4:3`

**Label Style:** `text-stone-400 text-sm font-mono`

**Container Dimensions:** `md:w-3/5 aspect-[4/3] overflow-hidden rounded-2xl`

**Accent Border:** `border border-accent/20` (Critical priority)

**Current Implementation:** The ServiceCard component renders an `<img>` tag for featured services with `w-full h-full object-cover image-warm-wash`. The `[REPLACE]` URL will cause a broken image — needs a conditional fallback similar to the hero.

**Responsive Behavior:** `block` at all breakpoints.

### service-lawncare

**Slot ID:** service-lawncare

**Background Color:** bg-amber-50 (light section)

**Label Text:** `Lawn care result — 4:3`

**Label Style:** `text-stone-400 text-sm font-mono`

**Container Dimensions:** `aspect-[4/3] overflow-hidden rounded-2xl mb-6`

**Accent Border:** none (Important priority, not Critical)

**Current Implementation:** ServiceCard renders `<img>` with `w-full h-full object-cover image-warm-wash`. Broken image on [REPLACE] URL.

**Responsive Behavior:** `block` at all breakpoints.

### service-property

**Slot ID:** service-property

**Background Color:** bg-amber-50 (light section)

**Label Text:** `Property clean-up result — 4:3`

**Label Style:** `text-stone-400 text-sm font-mono`

**Container Dimensions:** `aspect-[4/3] overflow-hidden rounded-2xl mb-6`

**Accent Border:** none

**Current Implementation:** Same as service-lawncare.

**Responsive Behavior:** `block` at all breakpoints.

### service-pressure

**Slot ID:** service-pressure

**Background Color:** bg-amber-50 (light section)

**Label Text:** `Pressure washing result — 4:3`

**Label Style:** `text-stone-400 text-sm font-mono`

**Container Dimensions:** `aspect-[4/3] overflow-hidden rounded-2xl mb-6`

**Accent Border:** none

**Current Implementation:** Same as service-lawncare.

**Responsive Behavior:** `block` at all breakpoints.

### service-sod

**Slot ID:** service-sod

**Background Color:** bg-amber-50 (light section)

**Label Text:** `Sod installation result — 4:3`

**Label Style:** `text-stone-400 text-sm font-mono`

**Container Dimensions:** `aspect-[4/3] overflow-hidden rounded-2xl mb-6`

**Accent Border:** none

**Current Implementation:** Same as service-lawncare.

**Responsive Behavior:** `block` at all breakpoints.

### service-irrigation

**Slot ID:** service-irrigation

**Background Color:** bg-amber-50 (light section)

**Label Text:** `Irrigation repair — 4:3`

**Label Style:** `text-stone-400 text-sm font-mono`

**Container Dimensions:** `aspect-[4/3] overflow-hidden rounded-2xl mb-6`

**Accent Border:** none

**Current Implementation:** Same as service-lawncare.

**Responsive Behavior:** `block` at all breakpoints.

### gallery-featured

**Slot ID:** gallery-featured

**Background Color:** bg-amber-950/80 (dark section — Warmth profile) [FROM PROFILE — Warmth placeholder for dark sections]

**Label Text:** `Front Yard Transformation — 16:9`

**Label Style:** `text-white/30 text-sm font-mono`

**Container Dimensions:** `md:col-span-2 aspect-[16/9] overflow-hidden rounded-2xl`

**Accent Border:** `border border-accent/20` (Critical priority)

**Current Implementation:** GalleryTeaser renders a placeholder div with `bg-[#1c1917]` and the caption text. No `<img>` tag present — needs to be upgraded to include an `<img>` element when real images are provided.

**Responsive Behavior:** `block` at all breakpoints.

### gallery-2

**Slot ID:** gallery-2

**Background Color:** bg-amber-950/80 (dark section)

**Label Text:** `Custom Landscape Installation — 4:3`

**Label Style:** `text-white/30 text-sm font-mono`

**Container Dimensions:** `aspect-[4/3] overflow-hidden rounded-2xl`

**Accent Border:** none

**Current Implementation:** Same placeholder div pattern as gallery-featured.

**Responsive Behavior:** `block` at all breakpoints.

### gallery-3

**Slot ID:** gallery-3

**Background Color:** bg-amber-950/80 (dark section)

**Label Text:** `Sod Installation — 4:3`

**Label Style:** `text-white/30 text-sm font-mono`

**Container Dimensions:** `aspect-[4/3] overflow-hidden rounded-2xl`

**Accent Border:** none

**Current Implementation:** Same placeholder div pattern.

**Responsive Behavior:** `block` at all breakpoints.

### gallery-4

**Slot ID:** gallery-4

**Background Color:** bg-amber-950/80 (dark section)

**Label Text:** `Property Clean-up & Restoration — 4:3`

**Label Style:** `text-white/30 text-sm font-mono`

**Container Dimensions:** `aspect-[4/3] overflow-hidden rounded-2xl`

**Accent Border:** none

**Current Implementation:** Same placeholder div pattern.

**Responsive Behavior:** `block` at all breakpoints.

### founder-portrait

**Slot ID:** founder-portrait

**Background Color:** bg-amber-950/80 (dark section — Warmth profile)

**Label Text:** `Team photo — 3:2`

**Label Style:** `text-white/30 text-sm font-mono`

**Container Dimensions:** `aspect-[3/2] rounded-2xl overflow-hidden`

**Accent Border:** none

**Current Implementation:** FounderSection renders a placeholder div with `bg-[#1c1917]` and hardcoded `[REPLACE: Team photo]` text. The data field `founderStory.photoUrl` is NOT wired to this component — this is a bug that needs to be fixed. The component should import `founderStory` and conditionally render an `<img>` when `photoUrl` does not start with `[REPLACE`.

**Responsive Behavior:** `block` at all breakpoints.

### og-image

**Slot ID:** og-image

**Background Color:** N/A (not a page-visible element)

**Label Text:** N/A

**Container Dimensions:** 1200×630 px (fixed graphic)

**Accent Border:** N/A

**Current Implementation:** The `seoData.ogImage` field exists in the data but is NOT rendered as a `<meta property="og:image">` tag in `Layout.astro`. This needs to be added.

**OG Image Placeholder:** Generate a branded OG image using the business name "Lawn Commander LLC," tagline "Your Yard, Transformed," accent color #c2704e, and the Warmth profile's dark background (#1a1410). Dimensions: 1200×630px. Format: PNG or WebP. Typography: DM Sans (display font) for the business name, Plus Jakarta Sans (body font) for the tagline. This image does not appear on the page — it is used only when the page is shared on social media.

---

## 5. Niche Image Treatment Specifications

**Active Profile:** Warmth [FROM siteConfig.visualProfile]

### Default Image Filter

```css
.image-warm-wash {
  filter: saturate(1.1) hue-rotate(5deg);
}
```

[FROM PROFILE — Warmth: warm color wash, slight hue-rotate + saturation boost]

[FROM VISUAL SYSTEM — Section 14, Warm Wash texture]

### Hero Image Treatment

**Filter:** `filter: saturate(1.1) hue-rotate(5deg);` (via .image-warm-wash class)

**Overlay:** `bg-black/60` — dark overlay ensuring white headline text meets WCAG AA contrast ratio (4.5:1 minimum)

**Additional:** No grain, no duotone. Warmth profile uses natural color enhancement only. [FROM PROFILE — Warmth: no grain, no duotone, warm wash on images]

### Gallery/Proof Image Treatment

**Crop consistency:** Mixed ratios acceptable — gallery-featured uses 16/9, supporting gallery images use 4/3 [FROM PROFILE — Warmth: mixed ratios in galleries]

**Border radius:** `rounded-2xl` (16px — from Warmth component tokens) [FROM VISUAL SYSTEM — Section 13, Warmth tokens: card_radius: "rounded-2xl"]

**Border:** none — images are flush within their containers

**Spacing between gallery items:** `gap-4 md:gap-6` — generous spacing per Warmth profile sectionSpacing: 'generous' [FROM siteConfig.nicheVisualParams.sectionSpacing]

### Avatar Image Treatment

**Shape:** `rounded-full` (all profiles) — not currently used; testimonials have no avatar photos

**Size:** 64px display, 128px source (2x) — not currently rendered

**Border:** `border-2 border-white/10` on dark, `border-2 border-stone-200` on light

**Filter:** None — faces should not be color-shifted [FROM VISUAL SYSTEM — Section 6]

### Before/After Image Treatment (NOT ACTIVE)

Before/After section is disabled (`hasBeforeAfter: false`). If activated in the future:

- Both images MUST use identical aspect ratio (4/3), dimensions, and crop
- Side-by-side layout
- No filter on before/after images — accuracy is critical
- Label overlay: "Before" / "After" in `text-sm font-medium` with semi-transparent background

### Background Image Treatment

**Hero background:** Warm wash filter + `bg-black/60` overlay. Object-fit: `object-cover`. Image is absolutely positioned: `absolute inset-0 w-full h-full`.

**Final CTA background:** No background image — solid dark background per Visual System rules [FROM RESEARCH — Section 15, Final CTA: "Dark background — no photo required. Solid dark color or subtle gradient."]

**Section backgrounds with images:** `object-cover`, Warmth wash filter, appropriate overlay for text readability (minimum contrast ratio 4.5:1 for text over image).

---

## 6. Image Optimization Rules

### File Format Rules

**Primary format:** WebP — Superior compression with excellent quality. All photographs must be converted to WebP for production.

**Fallback format:** JPEG — For browsers that do not support WebP. Use progressive JPEG encoding.

**Transparency:** PNG-24 or WebP with alpha — Only for images that require transparency (logo, overlay graphics). Never for photographs.

**Never:** GIF, BMP, TIFF, or uncompressed formats.

**SVG:** For icons, logos (if vector version available), and simple graphics. Not for photographs.

### Compression Targets

| Image Type | Quality (WebP) | Target File Size | Notes |
|---|---|---|---|
| Hero / full-width | 80% | < 150KB | Largest image; most compression tolerance due to overlay |
| Service photos | 82% | < 100KB | Must show detail; slightly higher quality |
| Team / avatars | 85% | < 50KB | Faces need higher quality; small display size |
| Gallery photos | 80% | < 120KB | Multiple images; balance quality vs. total page weight |
| Before/after pairs | 85% | < 100KB each | Detail accuracy is critical for comparison (not currently active) |
| Background textures | 75% | < 80KB | Decorative; heavy compression acceptable |
| Logo | N/A (SVG) | < 10KB | Vector format preferred |
| OG image | 85% | < 300KB | Social platforms recompress; start higher |
| Founder portrait | 85% | < 80KB | Face quality matters; moderate display size |

### Lazy Loading Strategy

**`loading="eager"` + `fetchpriority="high"`:** Hero image (above the fold, critical for LCP). Preload in `<head>` with `<link rel="preload" as="image">`.

**`loading="lazy"`:** All below-the-fold images — service photos, gallery photos, founder portrait.

**`decoding="async"`:** All images (allows the browser to decode images off the main thread).

### Sizes Attribute Recommendations

**Hero image (visual-impact):** `sizes="100vw"`

**Service images (grid):** `sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"`

**Service featured image:** `sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 66vw"`

**Gallery images:** `sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"`

**Gallery featured image:** `sizes="(max-width: 768px) 100vw, (max-width: 1280px) 66vw"`

**Founder portrait:** `sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"`

### Responsive Image Strategy

**Hero (visual-impact):** srcset at 800w, 1200w, 1600w, 2400w

**Service images:** srcset at 400w, 600w, 800w, 1200w

**Gallery images:** srcset at 400w, 600w, 800w, 1200w

**Gallery featured:** srcset at 800w, 1200w, 1600w, 2400w

**Founder portrait:** srcset at 400w, 600w, 800w

### Alt Text SEO Guidelines

- Include the primary service keyword ("landscaping Orlando" or "landscape design Orlando") naturally in at least 2–3 image alt texts across the page
- Include the city/location modifier "Orlando" in the hero image and featured service image alt texts
- Alt text must describe the actual image content — never use alt text to stuff keywords unrelated to what the image shows
- Maximum 125 characters per alt text
- Never start alt text with "image of" or "photo of" — screen readers already announce the element as an image
- Decorative images (hero background) use `alt=""` with `role="presentation"` — not meaningful alt text
- Before/after images: Include "before" or "after" in the alt text (not currently active)

### Image Delivery Checklist

Before launch, verify:

- [ ] All images are WebP format with JPEG fallback
- [ ] All images have `width` and `height` attributes (or `aspect-ratio` CSS) to prevent CLS
- [ ] Hero image is preloaded in `<head>` with `<link rel="preload" as="image">`
- [ ] All below-the-fold images use `loading="lazy"`
- [ ] All images have meaningful alt text (or `alt=""` for decorative backgrounds)
- [ ] No image exceeds its target file size from the compression table
- [ ] No image is stretched, pixelated, or watermarked
- [ ] OG image is specified and renders correctly when shared
- [ ] All [REPLACE] placeholders have been replaced with real images
- [ ] Profile-specific CSS filter (`.image-warm-wash`) is applied to all non-avatar, non-logo images
- [ ] Image border radius matches the profile's `imageTreatment` parameter (`rounded-2xl`)
- [ ] Gallery images follow the profile's mixed-ratio rule (16:9 featured + 4:3 supporting)
- [ ] Total page image weight is under 800KB (all images combined, after compression)
- [ ] `<meta property="og:image">` tag is added to `Layout.astro`
- [ ] Founder portrait `<img>` is wired to `founderStory.photoUrl` data field
- [ ] Gallery `<img>` tags are added to `GalleryTeaser.astro` (currently only placeholder divs)
