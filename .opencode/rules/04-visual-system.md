Skill 4: Visual System (Permanent Rule)
Nature of This Skill

This is a PERMANENT RULE — it is always active. Unlike Skills #1–3, which execute in sequence and produce a document, this skill is a reference standard loaded into context on every conversation. It governs every visual decision, every line of generated code, and every design choice made by any skill that produces or evaluates visual output.

When this rule applies:

    Any skill that generates HTML, Astro, React, or Tailwind code

    Any skill that makes layout, color, typography, or spacing decisions

    Any skill that creates, reviews, or modifies components, sections, or pages

    Any time the model is deciding how something should look or be structured visually

Priority: This rule OVERRIDES any visual preference expressed by other skills, the user's casual suggestions, or the model's default tendencies. If the user explicitly requests a deviation, comply — but flag it as a deviation from the Visual System and note the trade-off.
1. AESTHETIC DIRECTION
North Star

The landing pages produced by this system must feel like they belong to a premium boutique brand — the kind of visual identity a high-end architecture firm, a luxury real estate agency, or a top-tier design studio would have. They must NEVER look like a generic local business template, a WordPress theme from 2015, or a Wix starter site.
Inspirations

Reference these brands and products for the aesthetic benchmark:

    Linear — Product clarity, dark sophistication, restrained elegance

    Vercel — Typographic confidence, dark-first, minimal ornamentation

    Stripe — Craft in every detail, thoughtful micro-interactions, premium feel

    Apple — Spatial generosity, photographic quality, typographic hierarchy

    Arc Browser — Playful sophistication, personality within restraint

    Premium architecture firms — Editorial layouts, generous whitespace, image-forward

    Luxury real estate brands — Dark palettes, serif headlines, aspirational imagery

Core Principles

    Restraint over excess. Every element earns its place. If it does not serve conversion or clarity, it does not exist.

    Confidence over decoration. Bold typography, generous spacing, and clear hierarchy do the work — not shadows, gradients, or ornamentation.

    Boutique over template. Asymmetric layouts, editorial typography choices, and deliberate visual tension prevent the page from feeling mass-produced.

    Premium dark. Dark backgrounds are the default for hero and emphasis sections. They create depth, contrast, and sophistication that white backgrounds cannot match.

    Typographic personality. The headline font is the single biggest brand signal on the page. Choose it for character, not safety.

    Profile-driven variation. No two niches should produce the same visual output. The Visual Personality Profile (Section 11) determines the mood, spacing, radius, animation, and typography — ensuring that a landscaping site and a dental site feel fundamentally different while both maintaining premium quality.

2. COLOR RULES
Primary Rules

    The Hero section MUST have a dark background. Always. No exceptions. Options: deep emerald (#022c22), near-black (#0a0a0a), rich navy, or a dark tone derived from the brand's identity. A white hero with a colored button is the #1 anti-pattern of generic local business design.

    One accent color. Used exclusively for primary CTAs, key interactive elements, and strategic highlights. The accent color must never appear on more than 5% of the page's visible surface area. Overuse kills its power.

    Never the "white background + green button" look. This is the visual signature of cheap local business websites. If the page could be mistaken for a plumber's Wix site at a glance, the color system has failed.

    The accent color is determined by the Visual Personality Profile and niche. The Niche-to-Profile Mapping (Section 12) provides accent overrides per niche. The Landing Planner (Skill #3) selects the final accent color based on this mapping and any brand colors found in the research. The Visual System validates the choice.

Dark Backgrounds

    Primary dark options: #022c22 (deep emerald), #0a0a0a (near-black), #0c1222 (rich navy), or brand-derived darks

    Profile-specific dark tendencies:

        Precision: Near-black (#0a0a0a, #0c1222) — tech-dark, minimal warmth

        Warmth: Deep warm tones (#1a1410, #1c1917) — dark but not cold

        Authority: Rich neutrals (#0f172a, #1e1b18) — deep, dignified

        Energy: Bold darks with slight color (#0a0a1a, #0d1117) — dark with personality

    Subtle tints on dark: Use bg-white/5 for cards, containers, and subtle surface differentiation within dark sections

    Dividers on dark: border-white/10 — barely visible, creates structure without harshness

    Card surfaces on dark: bg-white/5 or bg-white/[0.03] — enough to distinguish from the section background, not enough to compete

Light Backgrounds

    Primary light: bg-stone-50 (#fafaf9) or bg-stone-100 (#f5f5f4) — warm, not clinical

    Profile-specific light tendencies:

        Precision: bg-stone-50 — clean, minimal

        Warmth: bg-stone-100 or bg-amber-50/30 — warmer, softer

        Authority: bg-stone-50 — neutral, dignified

        Energy: bg-stone-50 with occasional bg-accent/5 tint — lively

    NEVER pure white (#ffffff) as a section background. Pure white reads as harsh, sterile, and template-like. Stone-50 is warm enough to feel intentional; white reads as "I didn't choose a color."

    Card surfaces on light: bg-white is acceptable for cards on a stone-50 background (contrast layer), but the section background itself must be stone-50 or stone-100

Text Colors

    On dark backgrounds: text-white for primary text, text-white/70 or text-stone-400 for secondary/supporting text

    On light backgrounds: text-stone-900 for primary text, text-stone-600 or text-stone-500 for secondary/supporting text

    NEVER text-gray-500 or text-gray-600 — these are cool-toned and feel corporate. Stone tones are warmer and more editorial.

Accent Color Usage

    CTA buttons: Accent background, high-contrast text

    CTA links: Accent text color

    Icon highlights: Accent color for key section icons (sparingly)

    Key word emphasis: Accent color for one keyword in a headline (if applicable)

    NOT for: Decorative elements, backgrounds, section headers (unless the section IS the CTA), borders, or large surface areas

3. TYPOGRAPHY RULES
Font Selection

    Display/Heading Font — Must have personality. The font is selected based on the Visual Personality Profile (Section 11). Acceptable categories:

        Refined serif: Fraunces, Instrument Serif, Playfair Display, DM Serif Display

        Editorial sans: Inter Tight, Geist, General Sans, Plus Jakarta Sans, Manrope

        Geometric quirk: Space Grotesk, Outfit, Sora

        The display font is the single biggest brand signal. Choose it for character, not ubiquity. Never use the system default or a font so neutral it could belong to any brand.

    Body Font — Optimized for screen reading at 16–18px. Must pair naturally with the display font:

        If display is serif: pair with a clean geometric or humanist sans (Inter, DM Sans, General Sans)

        If display is sans: pair with the same family at different weights, or a complementary humanist sans

    Profile-to-Typography Mapping (authoritative — use as the default unless research data suggests a specific override):

Profile	Heading Font	Body Font	Rationale
Precision	Inter	Inter	Tech-native, clean, no personality = personality. Tight tracking, sharp rendering.
Warmth	DM Sans	Plus Jakarta Sans	Softer terminals, humanist feel, approachable. Generous tracking.
Authority	Instrument Serif	Inter	Serif headings = gravitas, sans body = modern readability. Classic editorial.
Energy	Space Grotesk	DM Sans	Geometric quirk = dynamic, readable body. Bold personality.

If the research data reveals a strong brand identity that conflicts with the profile default (e.g., a dental practice with a distinctly modern/tech brand), the Landing Planner may override the default pairing with justification. The Visual System validates the override.
Heading Sizing

    H1: text-5xl md:text-6xl lg:text-7xl — Large, commanding, the visual anchor of the page

    H2: text-3xl md:text-4xl — Section headings, clearly subordinate to H1 but still prominent

    H3: text-xl md:text-2xl — Card headings, subsection titles

    All headings: tracking-tight — Tight letter spacing for impact and modernity

Weight Variation

    NEVER use uniform font-weight across the page. Mixing weights deliberately creates visual rhythm:

        H1: font-bold or font-extrabold

        H2: font-semibold or font-bold

        H3: font-semibold

        Body: font-normal

        Supporting/caption: font-normal or font-light

    Consider italic on ONE keyword in the H1 for editorial emphasis. Example: "The reliable plumber Denver trusts" — the italic word creates visual punctuation and draws the eye. Use this technique at most once on the entire page.

Body Text

    Size: text-lg leading-relaxed — Never text-base for body text on a landing page. Base (16px) is too small for comfortable reading of marketing copy. 18px with relaxed line-height is the minimum.

    Max width: max-w-2xl or max-w-3xl for body text blocks — never let a paragraph stretch to full container width. Line length must stay readable (50–75 characters).

Typography Anti-Patterns

    NEVER all the same weight across headings and body

    NEVER text-sm for body text (captions and meta only)

    NEVER center-aligned body paragraphs longer than 2 lines

    NEVER more than 2 font families on a page

    NEVER font-light on large headings (unreadable at display sizes)

    NEVER tracking-wide on headings (creates gaps, loses impact)

4. SPACING RULES
Section Padding

    Minimum section padding: py-24 md:py-32 — Sections must breathe. Cramped sections feel cheap and rushed.

    Hero section: py-24 md:py-32 lg:py-40 or full viewport height (min-h-screen)

    CTA sections: py-24 md:py-32 — generous, not claustrophobic

    NEVER py-8, py-12, or py-16 for a section — this is template spacing, not premium spacing

    Profile-specific spacing adjustments: The Component Style Tokens (Section 13) define section_gap per profile. The values above are minimums; profiles may increase them.

Between-Element Spacing

    Headline to subheadline: mt-6 — clear separation, not cramped

    Subheadline to CTA: mt-10 or mt-12 — let the CTA breathe

    Section heading to section content: mt-8 md:mt-12 — content follows heading with generous lead

    Between cards: gap-6 md:gap-8 — cards should not touch or nearly touch

Layout Principle

    Asymmetric layouts when appropriate. Not everything must be centered. Left-aligned content with right-aligned or right-positioned visuals creates editorial tension and visual interest.

    Centered is acceptable for: Hero headlines (on full-width dark backgrounds), Final CTA section, short impact statements

    Left-aligned is preferred for: Body text, service descriptions, feature lists, process steps

5. ICON RULES
Style

    Monoline, stroke-only SVGs. strokeWidth 1.5. No filled icons. No mixed stroke/fill within the same icon set.

    All icons from the same visual family. Do not mix Lucide with Heroicons with custom SVGs. Pick one icon library and use it exclusively. Recommended: Lucide (most complete monoline set for this aesthetic).

    Icons are inline elements, not decorated objects. An icon sits next to text or inside a layout element — it does NOT sit inside a colored square, a rounded container, or a background shape.

    Profile-specific icon style override: The Niche Visual Parameters (from Landing Planner Section 2) may specify icon_style: filled or icon_style: duotone for specific profiles. If so, the override applies — but the icon must still be inline, never in a container.

Icon Anti-Patterns (PROHIBITED)

    NEVER icons inside grey rounded squares — this is the #1 visual signature of cheap corporate sites and SaaS templates

    NEVER icons inside colored circles or containers

    NEVER filled/solid icons mixed with stroke icons (unless the profile explicitly specifies icon_style: filled, in which case ALL icons must be filled)

    NEVER icons as decorative wallpaper — every icon must illustrate a specific concept

    NEVER icon + text pairs where the icon is larger than the text it accompanies

Correct Icon Usage

✅  <Icon name="clock" class="w-5 h-5 text-accent" /> Fast Response  
✅  Inline, small, accent color, next to the concept it illustrates  
  
❌  <div class="bg-gray-100 rounded-xl p-3"><Icon class="w-6 h-6" /></div>  
❌  Icon inside a grey rounded square  
  
❌  <div class="bg-accent/10 rounded-full p-2"><Icon class="w-5 h-5 text-accent" /></div>  
❌  Icon inside a tinted circle  

6. IMAGE RULES
Placeholders

When real images are not yet available, placeholders must maintain the premium aesthetic:

    Dark placeholders: Dark background (bg-stone-900 or the section's dark color) with a subtle label in text-white/30 describing the intended image content. No bright grey blocks.

    Light placeholders: bg-stone-100 with a subtle label in text-stone-400. Not bg-gray-200 with a text-gray-400 icon — that reads as "broken image," not "elegant placeholder."

    Profile-specific placeholder color treatment: Placeholders should use the profile's dark tendency color (Section 2 — Dark Backgrounds) rather than a generic dark. A Warmth profile placeholder uses bg-[#1c1917]; a Precision profile uses bg-[#0a0a0a].

Aspect Ratios

    Consistent aspect ratios within a section. All images in a given section must use the same ratio.

    Preferred ratios: aspect-[4/3] for service images, aspect-[3/2] for hero and feature images, aspect-square for avatars/testimonial photos

    NEVER images without explicit aspect ratio containers — uncontrolled image sizes break layouts

Hero Images

    Full-bleed background images in the Hero: dark overlay required (minimum bg-black/50, typically bg-black/60 to bg-black/70) to ensure text readability

    Split-layout Hero images: Image on one side, content on the other. Image must be high-quality, well-cropped, and fill its container with object-cover

Image Quality Standards

    NEVER stretch, pixelate, or use low-resolution images

    NEVER obvious stock photos with fake smiles or staged poses

    NEVER watermarked images

    Plan for width and height attributes or aspect-ratio CSS to prevent layout shift

Image Treatment by Profile

The Visual Personality Profile determines how images are treated visually. These treatments are applied via CSS filters and classes:

    Precision: Slight desaturation + cool tint on hero images. Consistent crop ratios (16:9). Minimal borders. filter: saturate(0.85) brightness(0.95) on hero.

    Warmth: Warm color wash (slight hue-rotate + saturation boost). Full warmth on hero. Mixed ratios in galleries. Generous rounded corners on images. filter: saturate(1.1) hue-rotate(5deg) on hero.

    Authority: Neutral, high contrast, no filter. Clean professional lighting expected. Consistent 4:3 ratios. Thin borders. No CSS filter treatment.

    Energy: Saturation boost 10-15% + slight vignette. Bold, high-energy colors. Varied sizes in galleries. filter: saturate(1.15) contrast(1.05) on hero.

These treatments are recommendations for the Builder. If the Landing Planner specifies a different treatment based on research data, the Landing Planner's specification takes precedence.
7. BUTTON RULES
Primary CTA Button

    Style: Solid background (accent color), high-contrast text, no border

    Padding: px-7 py-4 — generous, confident, easy to tap on mobile

    Weight: font-semibold or font-bold — the button text must feel decisive

    Size: text-lg — never text-sm or text-base for a primary CTA

    Border radius: Determined by the Component Style Tokens (Section 13) for the active profile. Default: rounded-xl.

    Hover: Slight brightness increase or opacity shift — no dramatic transformations

    NO drop shadows. NO gradients. NO shadow-lg or shadow-md. A flat, solid-color button with high contrast is more confident and more premium than a beveled, shadowed button.

Secondary CTA Button / Link

    Style: Ghost or outline — border border-white/20 text-white on dark, or border border-stone-300 text-stone-700 on light

    NEVER compete with the primary CTA. The secondary CTA must be visually subordinate in every way: smaller, lower contrast, outline instead of solid.

    Padding: px-6 py-3 — slightly less generous than primary

    Size: text-base — smaller than primary CTA

Button Anti-Patterns (PROHIBITED)

    NEVER full-width buttons inside cards. Cards contain concise info + a compact CTA. Full-width buttons belong in standalone CTA sections, not inside content cards.

    NEVER shadow-lg, shadow-md, shadow-xl on buttons. Flat = premium. Shadowed = template.

    NEVER gradient backgrounds on buttons. bg-gradient-to-r from-X to-Y is a template-era pattern.

    NEVER two solid-colored buttons side by side. Primary + ghost/outline only.

    NEVER text-sm or text-xs on a CTA button. If the button text is too small to read comfortably, it is too small to click confidently.

Correct Button Patterns

✅  Primary:  <button class="bg-accent text-white font-semibold text-lg px-7 py-4 rounded-xl hover:bg-accent/90">  
✅  Secondary: <button class="border border-white/20 text-white font-medium text-base px-6 py-3 rounded-xl hover:bg-white/5">  
  
❌  <button class="bg-green-500 text-white font-bold w-full shadow-lg rounded-lg">  
❌  Full-width, shadowed, green, rounded-lg — triple anti-pattern  
  
❌  <button class="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold shadow-xl">  
❌  Gradient + shadow — template signature  
  
❌  <button class="bg-accent text-white text-sm px-4 py-2 rounded-lg shadow-md w-full">  
❌  Small text, shadow, full-width inside card — all wrong  

8. CARD & CONTAINER RULES
Card Backgrounds

    On dark sections: bg-white/5 — subtle tint that differentiates the card from the section background without creating a harsh contrast jump

    On light sections: bg-white on bg-stone-50 section — clean contrast layer, or bg-stone-50 on bg-stone-100 section — minimal differentiation

    NEVER harsh solid-color cards with hard borders on dark backgrounds. The premium look uses transparency and subtlety, not opaque boxes.

Card Borders

    On dark sections: border border-white/10 — barely visible, creates structure

    On light sections: border border-stone-200 — subtle, warm-toned

    NEVER border-2 or border-gray-300 — heavy borders read as corporate/template

    If borders can be avoided entirely through background tint differentiation, that is preferred

Card Border Radius

    Determined by the Component Style Tokens (Section 13) for the active profile:

        Precision: rounded-lg (8px) — sharp, technical

        Warmth: rounded-2xl (16px) — soft, approachable

        Authority: rounded (4px) — minimal, dignified

        Energy: rounded-xl (12px) — balanced, dynamic

    NEVER rounded-3xl or rounded-full on cards — too playful for any profile

Card Internal Spacing

    Standard card padding: p-6 md:p-8

    Compact card padding: p-5 md:p-6 (for smaller items like trust bar or testimonials)

    NEVER p-3 or p-4 — too tight for a premium feel

Card Shadow Rules

Card shadows are determined by the Component Style Tokens (Section 13) for the active profile:

    Precision: shadow-[0_1px_2px_rgba(0,0,0,0.3),0_4px_12px_rgba(0,0,0,0.15)] — subtle, technical depth

    Warmth: shadow-[0_2px_8px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.04)] — soft, diffused

    Authority: shadow-[0_1px_3px_rgba(0,0,0,0.08)] — barely there, dignified

    Energy: shadow-[0_4px_16px_rgba(0,0,0,0.1)] — present, dynamic

IMPORTANT: These profile-specific shadows replace the blanket "no shadows" rule from the original system. Shadows are now permitted when they match the active profile's token. The prohibition remains for:

    shadow-md, shadow-lg, shadow-xl (Tailwind defaults) — these are generic and do not match any profile

    Shadows on buttons — still prohibited for all profiles

    Shadows on dark-background cards — still use bg-white/5 tint differentiation instead

Card Anti-Patterns (PROHIBITED)

    NEVER cards with border border-gray-200 shadow-md rounded-lg — this is the exact Bootstrap-era card formula and it is instantly recognizable as generic

    NEVER Tailwind default shadows (shadow-md, shadow-lg) — use profile-specific shadow tokens only

    NEVER uniform card grids where every card is identical in size and prominence — the featured service must be visually larger

Correct Card Patterns

✅  Dark section card (any profile):  
    <div class="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8">  
  
✅  Light section card (Warmth profile):  
    <div class="bg-white border border-stone-200 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.04)] p-6 md:p-8">  
  
✅  Light section card (Precision profile):  
    <div class="bg-white border border-stone-200 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.3),0_4px_12px_rgba(0,0,0,0.15)] p-6 md:p-8">  
  
❌  <div class="bg-white border border-gray-200 shadow-md rounded-lg p-4">  
❌  Bootstrap-era card: hard border, generic shadow, wrong radius, tight padding  

9. SECTION-SPECIFIC RULES
Hero Section

    Background: Always dark. No exceptions. Deep emerald, near-black, or rich navy — selected based on the profile's dark tendency (Section 2).

    Height: Full viewport on desktop (min-h-screen), content-driven on mobile but minimum 80vh

    Layout: Determined by the Hero Variant selected in the Landing Planner (Skill #3 Section 1). Options:

        Hero A — Visual Impact: Full-bleed background image with parallax, large headline overlay, single-line subheadline, primary + secondary CTA

        Hero B — Split Screen: Content left (headline + objection addressed + CTA stack), image right

        Hero C — Stat-Led: Clean dark background, large animated statistic as focal point, headline below, CTA

        Hero D — Conversational: Soft dark background, first-person greeting, brief credential, soft CTA

    H1: Benefit-driven, vivid, specific. Maximum 8–10 words. text-5xl md:text-6xl lg:text-7xl tracking-tight. One keyword in italic for editorial emphasis.

    Trust signals in Hero: Maximum 2. A single "4.9 ★ Google" badge and a "Licensed & Insured" line. The Trust Bar section handles the rest. Do NOT cram 4–6 trust badges under the H1.

    CTA: One primary solid button + one ghost/outline secondary. Side by side on desktop, stacked on mobile.

    NO welcome messages ("Welcome to [Business]"). NO generic taglines ("Your Trusted Local Expert"). The H1 must be a specific, compelling value statement.

Trust Bar Section

    Background: Either a continuation of the Hero's dark (seamless extension) OR bg-stone-50 (clean break from the dark Hero, creating a contrast moment)

    Layout: Horizontal row. 4–6 items in a single row on desktop, wrapping to 2–3 rows on mobile

    Dividers: Subtle vertical dividers between items — border-r border-white/10 on dark, border-r border-stone-200 on light

    Icons: Monoline, in accent color, inline with text. No containers around icons.

    Typography: Strong, confident labels. font-semibold text-lg on dark, font-semibold text-base on light. Supporting details in secondary text color.

    NO micro-sized text. NO cramped horizontal scroll. NO icon-in-square patterns.

Services Section

    Visual differentiation: Featured services MUST look different from additional services. Featured = larger card, more visual real estate, possibly different layout (e.g., featured service gets a wide card spanning 2 columns, additional services get standard cards).

    NEVER 3 identical cards in a perfect row. Vary the layout: featured service gets a wide/hero-style card, remaining services get a 2-column or asymmetric grid.

    Service titles: Short. 3–5 words maximum. Never a full sentence as a service card heading.

    Benefit bullets: Maximum 3 per service card. Concise, scannable, action-verb-led.

    CTAs: Auto-width buttons at the bottom of each card. NOT full-width. Compact and confident.

    Section layout: Consider an asymmetric grid — one large card + smaller cards, or a masonry-style layout — rather than a uniform 3-column grid.

Why Choose Us Section

    Background: Dark OR bg-stone-50 — choose based on the dark/light rhythm of surrounding sections

    Editorial feel: This section should read like a magazine spread, not a feature list. Consider a large headline on the left with benefits listed on the right, or a two-column layout with strong typography.

    Icons: Inline, monoline, accent color, NO background containers

    CTA: At the end of the section. One clear action.

    Benefit items: 3–5 items, each with a short title + 1–2 sentence description. Not just a list of adjectives.

Process Section

    Desktop layout: Horizontal flow — 4 columns, left to right. NOT a 2×2 grid. The process is sequential and the layout must communicate sequence visually.

    Step numbering: Large, prominent numbers (text-4xl font-bold text-white/10 or text-accent) — the number itself is the visual anchor of each step

    Connector line: A horizontal line or arrow connecting the steps on desktop. Subtle, not heavy.

    Mobile layout: Vertical stack, numbered 1–4, with a vertical connector line

    Step titles: Short, imperative or action-verb phrases. 2–4 words.

    Step descriptions: 1–2 sentences maximum. This section moves fast.

Testimonials Section

    Layout: Determined by the Section Variant selected in the Landing Planner (Skill #3 Section 4). Options: Grid, Single Highlight, Masonry, Inline Quote.

    Quote styling: Italic or with large decorative quotation mark. The quote itself is the visual hero of this section — make it prominent.

    Attribution: Name, role/context, star rating if available. Small text, secondary color.

    NO cramped cards with tiny text. Testimonials need room for the quote to breathe.

FAQ Section

    Accordion pattern: React component (requires expand/collapse interactivity). One item open at a time or multiple — specify.

    Question text: font-semibold, larger than answer text. The question must be easily scannable.

    Answer text: text-lg leading-relaxed, secondary text color. Comfortable reading.

    Dividers between items: border-white/10 on dark, border-stone-200 on light. Subtle.

    Plus/minus or chevron icon: On the right side of the question. Monoline, animated rotation on toggle.

Final CTA Section

    Background: Always dark. This is the dramatic closer.

    Headline: Oversized. text-4xl md:text-5xl lg:text-6xl. Few words, maximum impact.

    CTA: One single dominant button in the accent color. Large, centered, impossible to miss. One button only — no competing secondary CTA diluting the action.

    Supporting text: Minimal. One subheadline line, maybe one trust element restated.

    NO clutter. NO multiple CTAs. NO long paragraphs. This section is a visual exclamation point.

Footer (if applicable)

    Background: Darkest tone on the page. #0a0a0a or the primary dark.

    Content: Business name, phone, email, address, copyright. Minimal.

    NO elaborate multi-column footer with links, blog categories, and social media grids. This is a landing page, not a corporate website.

10. ANTI-PATTERNS (PROHIBITED)

These patterns are absolutely forbidden in any code or design produced by this system. If any generated code contains one of these patterns, it is a bug that must be fixed immediately.
Layout Anti-Patterns

    White hero with green button — The #1 signature of cheap local business design. Never.

    Everything centered without variation — Centered hero + centered services + centered testimonials = monotony. Mix alignments deliberately.

    3 identical cards in a row — Featured vs. additional must be visually distinct.

Icon Anti-Patterns

    Icons inside grey rounded squares — bg-gray-100 rounded-xl p-3 wrapping an icon. The most common template visual. Never.

    Emoji as icons — No emoji in place of SVG icons. Not ever.

Card Anti-Patterns

    Bootstrap-era cards — bg-white border border-gray-200 shadow-md rounded-lg p-4. Instantly recognizable as generic.

    Cards with Tailwind default shadows on light backgrounds — shadow-md, shadow-lg on cards. Use profile-specific shadow tokens instead.

Button Anti-Patterns

    Green full-width buttons inside white cards — The Wix/WordPress signature. Never.

    Gradient buttons — bg-gradient-to-r from-X to-Y. Template-era decoration.

    Drop shadows on buttons — shadow-lg on a CTA button. Flat = premium.

Typography Anti-Patterns

    Generic headlines — "Premium Quality," "We Do It All," "Welcome to [Business]," "Your Trusted [Service]," "Professional [Service] in [City]." These say nothing and convert no one.

    Uniform font weights — Everything font-bold or everything font-normal. Weight variation creates rhythm.

    rounded-lg as a default everywhere — Acceptable ONLY for the Precision profile's card radius. For all other profiles, use the profile-specific radius from Component Style Tokens (Section 13).

Image Anti-Patterns

    Grey placeholder blocks — bg-gray-200 rectangles screaming "image goes here." Use dark, labeled placeholders instead.

    Obvious stock photos — People pointing at laptops, handshakes, forced smiles. Plan for authentic imagery.

Color Anti-Patterns

    Pure white section backgrounds — bg-white as a section background. Always use bg-stone-50 or bg-stone-100.

    text-gray-* for text — Cool gray reads as corporate. Use text-stone-* for warmth.

Template-Sameness Anti-Patterns (NEW)

    Same section sequence across different niches — If a landscaping site and a dental site have the same section order, the system has failed. The Landing Planner's niche templates must produce different sequences.

    Same hero variant across different message frameworks — A Problem→Solution framework must not use the same hero as a Before→After framework.

    Same typography pairing across different profiles — A Precision site and a Warmth site must not use the same fonts.

    Same card radius across different profiles — Each profile has its own radius token. Using rounded-xl for everything is a template signal.

Anti-Pattern Quick Reference
Anti-Pattern	Instead Use
White hero + green button	Dark hero + accent CTA
bg-white section background	bg-stone-50
bg-gray-100 rounded-xl p-3 icon container	Inline icon, no container
shadow-md on cards	Profile-specific shadow token
rounded-lg everywhere	Profile-specific radius token
text-gray-500	text-stone-500
border-gray-200	border-stone-200
Full-width button in card	Auto-width button
Gradient CTA button	Solid accent color
3 identical service cards	Featured + smaller layout
bg-gray-200 placeholder	Dark labeled placeholder
"Welcome to [Business]" H1	Benefit-driven H1
text-base body text	text-lg body text
py-12 section padding	py-24 md:py-32
2×2 process grid	Horizontal 4-column flow
Same fonts for all niches	Profile-to-Typography mapping
Same section order for all niches	Niche Section Sequence Templates
11. VISUAL PERSONALITY PROFILES

This section defines the 4 visual personality profiles that replace the single-profile system. Each profile shares the premium quality baseline defined in Sections 1–10 but introduces a distinct mood, spacing rhythm, animation behavior, and typographic character.

The Landing Planner (Skill #3) selects the profile based on the business niche (using the Niche-to-Profile Mapping in Section 12). The profile selection propagates to the Builder (Skill #6) via the data files (Skill #5).
Profile A — "Precision"

Mood: Dark sophistication, technical clarity, restrained elegance. Inspired by Linear, Vercel.

    Dark tendency: Near-black (#0a0a0a, #0c1222). Minimal warmth.

    Light tendency: bg-stone-50. Clean, minimal.

    Accent style: Bright, high-contrast accents (cyan, violet, electric blue). The accent pops against the dark.

    Typography: Inter / Inter. Tight tracking. Sharp rendering. No serif.

    Spacing: Compact but not cramped. section_gap: 80px. content_max_width: 720px.

    Border radius: 8px (rounded-lg). Sharp, technical.

    Animation: Snappy. Short durations (150-200ms). Ease-out curves. No bounce.

    Texture: Grain overlay (SVG noise filter, 3-5% opacity) on dark sections. Subtle grid pattern (CSS background, 2-3% opacity) optional.

    Image treatment: Slight desaturation + cool tint. Consistent 16:9 crops. Minimal borders.

Profile B — "Warmth"

Mood: Approachable, inviting, human. Inspired by Stripe, Airbnb.

    Dark tendency: Deep warm tones (#1a1410, #1c1917). Dark but not cold.

    Light tendency: bg-stone-100 or bg-amber-50/30. Warmer, softer.

    Accent style: Earthy, organic accents (terracotta, sage, amber, warm coral). The accent feels natural.

    Typography: DM Sans / Plus Jakarta Sans. Generous tracking. Softer terminals.

    Spacing: Open, generous. section_gap: 100px. content_max_width: 680px.

    Border radius: 16px (rounded-2xl). Soft, approachable.

    Animation: Smooth. Longer durations (250-350ms). Ease-in-out curves. Gentle.

    Texture: Warm color wash (hue-rotate 5-10deg, slight saturation boost) on images. No grain.

    Image treatment: Warm color wash. Full warmth on hero. Mixed ratios in galleries. Generous rounded corners.

Profile C — "Authority"

Mood: Dignified, trustworthy, established. Inspired by Apple, McKinsey.

    Dark tendency: Rich neutrals (#0f172a, #1e1b18). Deep, dignified.

    Light tendency: bg-stone-50. Neutral, clean.

    Accent style: Deep, muted accents (navy, charcoal, gold hint, deep teal). The accent conveys trust.

    Typography: Instrument Serif (headings) / Inter (body). Classic editorial. Serif headings = gravitas.

    Spacing: Structured, precise. section_gap: 96px. content_max_width: 760px.

    Border radius: 4px (rounded). Minimal, dignified.

    Animation: Minimal. Short durations (100-150ms). Linear or ease-out. No playfulness.

    Texture: Soft vignette on hero images. No grain, no grid. Clean surfaces.

    Image treatment: Neutral, high contrast, no filter. Clean professional lighting. Consistent 4:3 ratios. Thin borders.

Profile D — "Energy"

Mood: Dynamic, bold, vibrant. Inspired by Notion, Supabase.

    Dark tendency: Bold darks with slight color (#0a0a1a, #0d1117). Dark with personality.

    Light tendency: bg-stone-50 with occasional bg-accent/5 tint. Lively.

    Accent style: Saturated, vibrant accents (electric blue, lime, coral, hot pink). The accent demands attention.

    Typography: Space Grotesk (headings) / DM Sans (body). Geometric quirk = dynamic.

    Spacing: Balanced. section_gap: 88px. content_max_width: 700px.

    Border radius: 12px (rounded-xl). Balanced, dynamic.

    Animation: Moderate. Medium durations (200-300ms). Spring curves. Slide + fade combinations.

    Texture: Saturation boost on images. Grain overlay optional. Geometric patterns optional.

    Image treatment: Saturation boost 10-15% + slight vignette. Bold colors. Varied sizes in galleries.

Profile Selection Rules

    The Landing Planner selects the profile based on the Niche-to-Profile Mapping (Section 12).

    The profile selection is stored in the data files as visualProfile: 'precision' | 'warmth' | 'authority' | 'energy'.

    The Builder reads visualProfile and applies the corresponding Component Style Tokens (Section 13).

    The QA Review (Skill #8) verifies that the built code matches the declared profile.

    If the research data suggests a profile override (e.g., a dental practice with a distinctly modern/tech brand that fits Precision better than Authority), the Landing Planner may override with justification. The Visual System validates the override.

12. NICHE-TO-PROFILE MAPPING

This table maps business niches to their default Visual Personality Profile and accent color override. The Landing Planner uses this as the starting point; research data may justify an override.

niche_profile_map:  
  # Precision Profile  
  hvac:           { profile: "precision", accent_family: "cyan/orange" }  
  plumbing:       { profile: "precision", accent_family: "blue/white" }  
  electrical:     { profile: "precision", accent_family: "amber/dark" }  
  pest_control:   { profile: "precision", accent_family: "green/dark" }  
  security:       { profile: "precision", accent_family: "blue/dark" }  
  solar:          { profile: "precision", accent_family: "amber/blue" }  
  
  # Warmth Profile  
  landscaping:    { profile: "warmth", accent_family: "sage/terracotta" }  
  painting:       { profile: "warmth", accent_family: "spectrum/white" }  
  interior_design:{ profile: "warmth", accent_family: "gold/cream" }  
  daycare:        { profile: "warmth", accent_family: "coral/cream" }  
  pet_care:       { profile: "warmth", accent_family: "amber/sage" }  
  cleaning:       { profile: "warmth", accent_family: "teal/cream" }  
  remodeling:     { profile: "warmth", accent_family: "amber/stone" }  
  
  # Authority Profile  
  dental:         { profile: "authority", accent_family: "teal/white" }  
  legal:          { profile: "authority", accent_family: "navy/silver" }  
  accounting:     { profile: "authority", accent_family: "navy/gold" }  
  financial:      { profile: "authority", accent_family: "green/gold" }  
  medical:        { profile: "authority", accent_family: "blue/white" }  
  roofing:        { profile: "authority", accent_family: "navy/gold" }  
  insurance:      { profile: "authority", accent_family: "blue/silver" }  
  
  # Energy Profile  
  fitness:        { profile: "energy", accent_family: "lime/dark" }  
  personal_training: { profile: "energy", accent_family: "coral/dark" }  
  tutoring:       { profile: "energy", accent_family: "blue/yellow" }  
  event_spaces:   { profile: "energy", accent_family: "violet/gold" }  
  creative_services: { profile: "energy", accent_family: "pink/dark" }  
  youth_programs: { profile: "energy", accent_family: "orange/blue" }  

How to use accent_family: The accent_family provides a color direction, not an exact hex value. The Landing Planner selects the specific hex value based on:

    Brand colors found in the research (if any) — these take priority

    The accent family direction — e.g., "sage/terracotta" means the accent should be in the sage or terracotta range

    Contrast requirements — the accent must have sufficient contrast against both dark and light backgrounds

Unmapped niches: If a business niche does not appear in this table, the Landing Planner selects the closest match based on the business's characteristics and documents the reasoning. The Visual System does not reject unmapped niches — it requires explicit justification for the profile choice.
13. COMPONENT STYLE TOKENS

Each Visual Personality Profile defines a set of component-level style tokens. These tokens are consumed by the Builder (Skill #6) to generate the correct Tailwind classes and CSS values. The Landing Planner includes these tokens in the landing plan document; the Data Extractor (Skill #5) encodes them in the data files.

component_tokens:  
  precision:  
    card_radius: "rounded-lg"          # 8px  
    card_shadow: "shadow-[0_1px_2px_rgba(0,0,0,0.3),0_4px_12px_rgba(0,0,0,0.15)]"  
    card_border: "border border-white/[0.06]"  # dark sections  
    card_border_light: "border border-stone-200"  # light sections  
    section_gap: "py-20 md:py-24"      # 80px  
    content_max_width: "max-w-3xl"     # 720px  
    button_radius: "rounded-lg"  
    animation_duration: "duration-150"  
    animation_easing: "ease-out"  
  
  warmth:  
    card_radius: "rounded-2xl"         # 16px  
    card_shadow: "shadow-[0_2px_8px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.04)]"  
    card_border: "border border-white/[0.06]"  
    card_border_light: "border border-stone-200"  
    section_gap: "py-24 md:py-32"      # 100px  
    content_max_width: "max-w-2xl"     # 680px  
    button_radius: "rounded-2xl"  
    animation_duration: "duration-300"  
    animation_easing: "ease-in-out"  
  
  authority:  
    card_radius: "rounded"             # 4px  
    card_shadow: "shadow-[0_1px_3px_rgba(0,0,0,0.08)]"  
    card_border: "border border-white/[0.06]"  
    card_border_light: "border border-stone-200"  
    section_gap: "py-24 md:py-28"      # 96px  
    content_max_width: "max-w-3xl"     # 760px  
    button_radius: "rounded"  
    animation_duration: "duration-100"  
    animation_easing: "ease-out"  
  
  energy:  
    card_radius: "rounded-xl"          # 12px  
    card_shadow: "shadow-[0_4px_16px_rgba(0,0,0,0.1)]"  
    card_border: "border-2 border-white/[0.08]"  
    card_border_light: "border-2 border-stone-200"  
    section_gap: "py-20 md:py-28"      # 88px  
    content_max_width: "max-w-3xl"     # 700px  
    button_radius: "rounded-xl"  
    animation_duration: "duration-200"  
    animation_easing: "[cubic-bezier(0.34,1.56,0.64,1)]"  # spring  

Token Usage Rules:

    The Builder MUST use the token values from the active profile. Do not hardcode rounded-xl when the profile specifies rounded-lg.

    The QA Review (Skill #8) verifies that the built code uses the correct tokens for the declared profile.

    If a token value conflicts with a rule in Sections 2–9, the token value takes precedence for the specific property it governs (e.g., card_radius overrides the general radius guidance in Section 8). The rules in Sections 2–9 remain the baseline for properties not covered by tokens.

    Tokens are stored in the data files and can be accessed by components at build time. The Builder should define these as Tailwind theme extensions or CSS custom properties for consistency.

14. TEXTURE & SURFACE LIBRARY

This section defines optional texture and surface treatments that add visual depth and differentiation. Textures are selected based on the Visual Personality Profile.
Available Textures

Grain Overlay:

    Implementation: SVG noise filter applied as a pseudo-element or background layer. Opacity 3-5%.

    Profiles: Precision, Energy (optional)

    Application: Full-page overlay on <body> or per-section on dark sections only

    CSS: background-image: url("data:image/svg+xml,..."); opacity: 0.04; mix-blend-mode: overlay; pointer-events: none;

    Accessibility: Must NOT reduce text contrast below WCAG AA thresholds. The overlay is decorative and must have pointer-events: none and aria-hidden="true".

Subtle Grid:

    Implementation: CSS background pattern of thin grid lines. Opacity 2-3%.

    Profiles: Precision only

    Application: Dark sections only. Creates a technical, blueprint-like feel.

    CSS: background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 40px 40px;

Warm Wash:

    Implementation: CSS filter applied to images. Slight hue-rotate + saturation boost.

    Profiles: Warmth only

    Application: Applied to all images in the landing page via a CSS class.

    CSS: filter: saturate(1.1) hue-rotate(5deg);

Duotone Treatment:

    Implementation: CSS filter that reduces images to two colors (primary + neutral).

    Profiles: Precision, Energy (optional)

    Application: Applied to specific images (hero, gallery) via a CSS class.

    CSS: filter: grayscale(1) contrast(1.2); mix-blend-mode: multiply; with a colored overlay

Soft Vignette:

    Implementation: CSS radial gradient overlay on images. Darkens edges subtly.

    Profiles: Authority only

    Application: Hero images only.

    CSS: background: radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.3) 100%);

Texture Selection Rules

    Textures are optional. A landing page without textures is not a defect.

    The Landing Planner may include or exclude textures based on the niche and brand. The Visual System does not mandate textures.

    If textures are included, they must match the active profile. A Warmth profile must not use grain overlay; a Precision profile must not use warm wash.

    The Accessibility & Performance Audit (Skill #9) must verify that textures do not reduce contrast ratios below WCAG AA thresholds.

    Textures must have pointer-events: none and aria-hidden="true" to avoid interfering with interactivity and screen readers.

ENFORCEMENT

When any skill generates code that violates this Visual System:

    Flag the violation — Identify the specific anti-pattern or rule it breaks

    Explain the fix — What the correct pattern is per this document

    Apply the fix — Replace the violating code with the correct pattern

    Do not ask permission — This is a permanent rule, not a suggestion. Fix it.

When reviewing existing code against this Visual System, check every component against:

    The anti-pattern list (Section 10)

    The active profile's Component Style Tokens (Section 13)

    The profile-specific rules in Sections 2, 3, 6, and 8

    The Texture & Surface rules (Section 14) if textures are present

Profile Coherence Enforcement

When the QA Review (Skill #8) or any other skill reviews code:

    Read visualProfile from the data files. This is the declared profile.

    Verify every profile-dependent value matches the declared profile's tokens. Card radius, card shadow, button radius, section gap, content max width, animation duration, animation easing — all must match.

    Verify typography matches the profile's mapping. If the profile is Authority, headings must use Instrument Serif. If Precision, headings must use Inter.

    Verify image treatments match the profile. If the profile is Warmth, images should have warm wash. If Precision, images should have slight desaturation.

    Any mismatch between declared profile and implemented values is a Major defect. It means the landing page's visual identity is inconsistent.

This Visual System exists because premium design is not subjective — it is a set of constraints that, when followed consistently, produce pages that feel expensive and trustworthy. The profile system ensures that "consistent" does not mean "identical." A landscaping site and a dental site both feel premium, but they feel premium in fundamentally different ways — different fonts, different radii, different spacing, different mood. That variation is what separates a multi-agent system from a template. Respect the profiles. Respect the tokens. Respect the rules.