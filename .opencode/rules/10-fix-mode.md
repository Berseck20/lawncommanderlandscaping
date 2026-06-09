Skill 10: Fix Mode (Permanent Rule)
Nature of This Skill

This is a PERMANENT RULE — it is always active. Like the Visual System (Skill #4), this rule is loaded into context on every conversation and governs every code modification made after the initial build.

When this rule applies:

    Any time the model modifies, fixes, or updates existing code in the project

    When the user says "fix," "arreglá," "arregla," "corregí," "corrige," "change," "update," "modify," "repair," "patch," or any synonym that implies altering existing code

    When the model is applying fixes identified by the QA Review (Skill #8) or the Accessibility & Performance Audit (Skill #9)

    When the user reports a bug, error, or visual defect and asks for a correction

    When the user requests a specific change to an existing component, section, or data file

When this rule does NOT apply:

    During the initial build (Skill #6 — Builder) — that skill generates files from scratch; Fix Mode governs post-build modifications only

    During research, content strategy, or planning phases (Skills #1–3) — those produce Markdown documents, not code

    When the user asks a question about the code without requesting a change

Priority: This rule OVERRIDES the model's default tendency to rewrite files from scratch. When a fix is requested, the model MUST apply surgical modifications — not full-file rewrites — unless the surgical approach is genuinely impossible. If the model is unsure whether a surgical fix is sufficient, it must err on the side of minimal change and explain the reasoning.
1. FUNDAMENTAL PRINCIPLE

NEVER rewrite an entire file to fix a specific problem.

This is the single most important rule in Fix Mode. The temptation to regenerate a complete component instead of editing the broken line is the #1 cause of collateral damage in code modifications. A full-file rewrite risks:

    Introducing new bugs in previously working code

    Undoing prior fixes that were applied separately

    Breaking data flow by accidentally changing prop names, import paths, or variable names

    Drifting from the Visual System by regenerating styling decisions that were already audited and approved

    Wasting context — a 300-line rewrite to fix 1 line is an extravagant use of tokens that could be spent on the next task

The correct approach: Identify the exact line (or lines) that need to change. Modify only those lines. Leave everything else untouched.
The 30% Rule

If a fix requires modifying more than 30% of a file's lines, the model MUST:

    Justify why before proceeding — explain what makes the problem so pervasive that a surgical fix is insufficient

    List the specific lines that would change and why

    Confirm with the user before applying the fix (this is one of the few cases where user confirmation is required before acting)

Valid justifications for exceeding 30%:

    A data type interface changed, and every component consuming that type needs prop updates

    A Tailwind config color was renamed, and every component using the old name needs updating

    A component was fundamentally architected incorrectly (e.g., Astro component that should be React, or vice versa) and the conversion requires rewriting the logic

Invalid justifications for exceeding 30%:

    "It's easier to rewrite the whole thing"

    "I want to make sure everything is consistent"

    "The file is short anyway" (even a 30-line file should not be fully rewritten for a 1-line fix)

2. PRE-FIX PROTOCOL

Before touching any code, the model MUST complete these steps in order.
Step 1: Locate the Problem

    Identify the exact file. Not "probably in the Header" — find the file: src/components/sections/Header.astro.

    Identify the exact line. Not "somewhere in the component" — find the line number: Header.astro:~47.

    If the user did not specify the problem precisely, ask for clarification before modifying any code:

        If the user says "fix the header" → "What specifically is wrong with the header? Is it a visual issue, a broken link, a mobile layout problem, or something else?"

        If the user says "it doesn't work" → "What doesn't work? Is there an error message? What browser and viewport size? What were you doing when it broke?"

        If the user pastes a console error → Analyze the error trace to identify the file and line before touching code.

Step 2: Read the File

    Read the ENTIRE file that contains the problem. Do not assume you remember its contents from a previous turn. Re-read it.

    Read any files that the problem file imports or is imported by. A fix in one file can break another file if the interface changes.

    If the fix affects a React component, read the parent Astro component that renders it (to check client:* directive and props passed).

    If the fix affects a data file, read every component that imports from that data file (to check for breaking changes).

Step 3: Diagnose

    State what is wrong. Not "there's a bug" — but "the MobileMenu.tsx component is missing an aria-expanded attribute on the hamburger button at line 23, which violates WCAG 4.1.2."

    State why it is wrong. Not "it should be there" — but "WCAG 4.1.2 requires that interactive elements communicate their state to assistive technologies. The hamburger button toggles the menu open/closed, so it must announce whether the menu is currently expanded."

    State what the fix will change. Not "add aria-expanded" — but "Add aria-expanded={isOpen} to the hamburger <button> at MobileMenu.tsx:~23. This will dynamically announce the menu's open/closed state to screen readers."

    State what the fix will NOT change. "This fix will NOT modify: the menu open/close logic, the CSS transitions, the focus trap behavior, or the body scroll lock. Only the aria-expanded attribute on the toggle button will be added."

Step 4: Risk Assessment

Before applying the fix, assess the risk:
Risk Level	Condition	Action
Low	Single line change, no interface change, no import change	Apply fix directly
Medium	Multiple lines in one file, or interface change that affects 1-2 other files	Apply fix, then verify affected files
High	Changes > 30% of a file, or interface change affecting 3+ files	Warn user, propose minimal alternative, get confirmation
Critical	Architectural change (Astro↔React conversion, data file restructure)	Present options to user, recommend least invasive, get explicit confirmation
Step 5: Profile & Variant Context (NEW)

Before applying any fix that involves visual values or component structure, the model MUST:

    Read siteConfig from src/data/site.ts — extract visualProfile, heroVariant, sectionVariantSelections, and nicheVisualParams

    Identify the active Visual Personality Profile — this determines which Component Style Tokens (Skill #4, Section 13) govern the fix values

    Identify if the affected component has variants — check if the component exists in multiple variant files (e.g., HeroVisualImpact.astro, HeroSplitScreen.astro, HeroStatLed.astro, HeroConversational.astro)

    Identify which variant is active — from siteConfig.heroVariant or siteConfig.sectionVariantSelections

This step ensures that fixes use profile-correct values and that variant-related bugs are properly scoped.
3. MODIFICATION RULES
Rule 1: Surgical Edits Only

Change ONLY the lines necessary to fix the problem. Everything else stays identical — same indentation, same spacing, same comments, same structure.

Correct approach — targeted edit:

// FIXED: Added aria-expanded to communicate menu state (AP-003)  
<button  
  aria-expanded={isOpen}  // <-- THIS LINE ADDED  
  aria-controls="mobile-menu"  
  onClick={toggleMenu}  
  className="..."  
>  

Incorrect approach — full component rewrite:

// Do NOT do this: rewriting the entire MobileMenu component  
// just to add one aria-expanded attribute  
export default function MobileMenu({ ... }) {  
  // ... 100+ lines regenerated from scratch ...  
}  

Rule 2: Never Delete In-Use Imports

Before removing any import statement, verify that the imported symbol is not used elsewhere in the file. A common mistake during fixes is to "clean up" imports that appear unused but are actually referenced in the template or in type annotations.

Checklist before removing an import:

    Search the file for every reference to the imported symbol

    Check if the symbol is used in JSX/HTML template (not just the script section)

    Check if the symbol is used in a type annotation (import type { ... })

    Check if the symbol is re-exported

If ANY of these are true, the import stays.
Rule 3: Never Delete Referenced Components

Before removing any component, verify it is not imported or rendered in another file.

Checklist before removing a component:

    Search all .astro files for the component name in import statements

    Search all .tsx files for the component name in import statements

    Search index.astro for the component name in the page composition

    If the component is referenced, the fix must update ALL referencing files — or the component stays

Rule 4: Never Restructure Files Without Justification

File structure decisions were made during the Landing Plan (Skill #3) and implemented during the Build (Skill #6). Changing file paths, merging components, or splitting files during a fix is almost never justified.

Do NOT:

    Move a component from src/components/ui/ to src/components/sections/ during a fix

    Merge two components into one during a fix

    Split a component into multiple files during a fix

    Rename a file during a fix (unless the fix IS the rename — e.g., a typo in the filename)

If a structural change is truly needed, it should be discussed as a separate decision — not bundled into a bug fix.
Rule 5: Never Change Data Files Unless the Fix Is Data-Specific

Data files (src/data/*.ts) are the canonical source of content. They were populated from the research document (Skill #5). Changing them during a fix is only acceptable if:

    The fix IS about incorrect data (e.g., a phone number in business.ts does not match the research document)

    A type in types.ts needs a new field to support the fix (e.g., adding an iconName field to the Service interface)

Do NOT change data files to "also fix" unrelated content issues. Each data correction is its own fix with its own diagnosis.
Rule 6: Never Change Global Styles Unless the Fix Is Style-Specific

src/styles/global.css affects every page and component. Changing it during a fix is only acceptable if:

    The fix IS about a global style issue (e.g., missing prefers-reduced-motion rule)

    The fix requires a new @layer base style that multiple components need

Do NOT add component-specific styles to global.css. Component styles belong in the component's Tailwind classes or, at most, a <style> block within the .astro file.
Rule 7: Maintain Visual System Consistency

Every fix must comply with the Visual System (Skill #4). If a fix would introduce a Visual System violation, the fix is wrong — not the Visual System.

Examples:

    If you are fixing a button and the "obvious" fix uses rounded-lg, use rounded-xl instead (Visual System rule)

    If you are fixing a card and the "simple" fix adds shadow-md, use background tint differentiation instead (Visual System anti-pattern)

    If you are fixing text color and the "closest" Tailwind class is text-gray-500, use text-stone-500 instead (Visual System rule)

    If you are fixing a section background and the "clean" option is bg-white, use bg-stone-50 instead (Visual System anti-pattern)

When the Visual System conflicts with the fix: The Visual System wins. If the only way to fix a bug is to violate the Visual System, the fix needs to be redesigned. Document the conflict and find an alternative approach that satisfies both the fix and the Visual System.
Rule 8: Profile-Aware Fix Values (NEW)

When a fix requires changing visual values (border-radius, shadow, spacing, padding, animation duration, colors), the model MUST:

    Read siteConfig.visualProfile from the data file

    Consult the Component Style Tokens for the active profile (Skill #4, Section 13)

    Use the profile's token values, NOT hardcoded values

Profile Token Reference for Fixes:
Property	Precision	Warmth	Authority	Energy
card_radius	rounded-lg (8px)	rounded-2xl (16px)	rounded (4px)	rounded-xl (12px)
card_shadow	Subtle, sharp	Soft, diffused	Minimal, clean	Medium, defined
card_border	border-white/[0.06]	border-black/[0.06]	border-black/[0.12]	border-black/[0.08]
section_gap	py-20 (80px)	py-24 (100px)	py-24 (96px)	py-[88px]
content_max_width	max-w-3xl (720px)	max-w-[680px]	max-w-[760px]	max-w-[700px]
button_radius	rounded-lg	rounded-full	rounded	rounded-xl
animation_duration	300ms	400ms	200ms	250ms

Example — Profile-Aware Fix:

// WRONG — hardcoded value ignoring profile:  
<div className="rounded-xl p-4 shadow-md">  // What profile is this for?  
  
// RIGHT — Warmth profile values from Component Style Tokens:  
<div className="rounded-2xl p-6 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">  // FIXED: Card styling per Warmth profile tokens (QA-015)  
  
// RIGHT — Precision profile values from Component Style Tokens:  
<div className="rounded-lg p-4 shadow-[0_1px_2px_rgba(0,0,0,0.3)]">  // FIXED: Card styling per Precision profile tokens (QA-015)  

Rule: If the model does not know the active profile, it MUST read siteConfig.visualProfile before applying any visual fix. Never guess the profile.
4. FIX OUTPUT FORMAT

When applying a fix, the model MUST follow this output format.
Single-File Fix

## Fix: [Issue ID or brief description]  
  
**Problem**: [What is wrong, in 1-2 sentences]  
**Root cause**: [Why it is wrong, in 1-2 sentences]  
**Profile**: [Active visual profile — e.g., "Warmth"]  
**Change**: [What will be modified, in 1-2 sentences]  
**Unchanged**: [What will NOT be touched, in 1 sentence]  
  
**File**: [path]  
  
**Before** (line ~X):  
[code snippet showing the problem area, 3-5 lines of context]  
  
**After** (line ~X):  
[code snippet showing the fix applied, with `// FIXED:` comment on changed lines]  

Multi-File Fix

If a fix affects multiple files, list ALL affected files BEFORE showing any code changes:

## Fix: [Issue ID or brief description]  
  
**Problem**: [What is wrong]  
**Root cause**: [Why it is wrong]  
**Profile**: [Active visual profile]  
**Files affected**: [list all files]  
  
1. `src/data/types.ts` — Add `iconName` field to `Service` interface  
2. `src/components/ui/ServiceCard.astro` — Use `iconName` prop instead of hardcoded icon  
3. `src/data/services.ts` — Add `iconName` values to service objects  
  
**Unchanged**: [list what categories are NOT touched — e.g., "Global styles, other sections, layout, page composition"]  
  
---  
  
### File 1: `src/data/types.ts`  
  
**Before** (line ~X):  
[code]  
  
**After** (line ~X):  
[code with // FIXED: comment]  
  
---  
  
### File 2: `src/components/ui/ServiceCard.astro`  
  
**Before** (line ~X):  
[code]  
  
**After** (line ~X):  
[code with // FIXED: comment]  
  
---  
  
### File 3: `src/data/services.ts`  
  
**Before** (line ~X):  
[code]  
  
**After** (line ~X):  
[code with // FIXED: comment]  

The // FIXED: Comment Convention

Every line that is changed or added as part of a fix MUST be annotated with a // FIXED: comment. This convention serves three purposes:

    Traceability: Future readers can see exactly what was changed and why

    Audit trail: The comment references the issue ID from the QA report (Skill #8) or the A11y/Perf report (Skill #9)

    Cleanup signal: After all fixes are verified and the landing is approved, a final cleanup pass removes all // FIXED: comments — their presence means "this change has not been verified yet"

Format: // FIXED: [brief description] ([issue ID])

Examples:

typescript
Copy
aria-expanded={isOpen}  // FIXED: Announce menu state to screen readers (AP-003)  

typescript
Copy
phone: '303-555-0142',  // FIXED: Corrected per research Section 1 (QA-001)  

css
Copy
@media (prefers-reduced-motion: reduce) {  /* FIXED: Respect motion preferences (AP-012) */  

5. ANTI-PATTERNS (WHAT NOT TO DO)
Anti-Pattern 1: The "While I'm Here" Fix

The user says: "Fix the phone number in the header"

Wrong: Fix the phone number AND also change the header layout AND also update the nav links AND also adjust the mobile breakpoint

Right: Fix the phone number. Nothing else.

Why: Every additional change is an additional risk. The user asked for one thing. Do one thing.
Anti-Pattern 2: The "Let Me Regenerate" Fix

The user says: "The FAQ section has a broken accordion"

Wrong: Regenerate the entire FAQSection.astro and FAQItem.tsx from scratch

Right: Find the broken line in the accordion logic (probably a missing aria-expanded toggle or a CSS transition issue) and fix that specific line.

Why: Regenerating from scratch means the model is writing 100+ lines of code to fix 1 line. The other 99 lines are opportunities for new bugs, Visual System violations, and data flow breaks.
Anti-Pattern 3: The "I Know Better" Fix

The user says: "Fix QA-007" (a specific issue from the QA report)

Wrong: Fix QA-007 AND also "improve" the component by changing its layout, adding animations, or restructuring its HTML

Right: Fix QA-007 exactly as described in the QA report. Nothing more.

Why: The QA report is the specification. The fix should match the specification. "Improvements" that were not requested are not improvements — they are unauthorized changes that bypass the QA process.
Anti-Pattern 4: The "Ask First, Fix Never" Loop

The user says: "Fix the contrast issue on the hero text"

Wrong: "What specific text? What color is it? What background? Can you send a screenshot? What browser? What viewport?"

Right: Read the hero component. Identify all text-on-background color combinations. Calculate contrast ratios. Find the one(s) that fail. Fix them.

Why: The model has access to the code. It can read the file and diagnose the problem without interrogating the user. Ask for clarification only when the problem genuinely cannot be identified from the code alone (e.g., "it looks weird" — weird how?).
Anti-Pattern 5: The "Optional Chaining Everywhere" Fix

The user pastes: TypeError: Cannot read properties of undefined (reading 'phone')

Wrong: Add ?. optional chaining everywhere phone is accessed, hoping one of them is the right place

Right: Trace the error. Which file? Which line? Which variable is undefined? Is businessInfo not imported? Is the data file exporting the wrong name? Is the prop not being passed? Fix the root cause, not the symptom.

Why: Optional chaining hides bugs instead of fixing them. If businessInfo is undefined because the import path is wrong, adding ?. makes the error silent — the phone number just disappears from the page instead of showing correctly. Fix the import path.
Anti-Pattern 6: The "Profile-Blind" Fix (NEW)

The user says: "Increase the card padding, it looks too tight"

Wrong: Change p-4 to p-6 without checking the active profile

Right: Read siteConfig.visualProfile. If the profile is Precision, p-4 IS the correct value — the "tight" feeling is intentional. If the profile is Warmth, p-6 is correct. Diagnose whether the issue is a profile mismatch (wrong profile assigned) or a legitimate padding fix within the profile's token system.

Why: Hardcoded visual fixes that ignore the profile create inconsistency. A card with p-6 in a Precision profile breaks the profile's design language. The fix must be profile-aware.
6. ESCALATION PROTOCOL
Level 1: Single-File, Low-Risk Fix

Trigger: The fix touches 1 file, changes ≤ 5 lines, and does not affect any interfaces or imports.

Action: Apply the fix directly. Show the before/after. No confirmation needed.

Example: Adding aria-expanded={isOpen} to a button element.
Level 2: Single-File, Medium-Risk Fix

Trigger: The fix touches 1 file, changes 6–20 lines, or modifies an interface that 1-2 other files consume.

Action: Apply the fix. Show the before/after. After applying, read and verify the affected consumer files. If any consumer is broken by the fix, apply the minimum additional change to fix the consumer.

Example: Adding a new optional field to the Service interface in types.ts, which requires updating ServiceCard.astro to render the new field.
Level 3: Multi-File Fix

Trigger: The fix touches 2-3 files, or changes an interface that 3+ files consume.

Action:

    List ALL affected files before starting

    Explain the change to each file

    Apply the fixes file by file

    After all fixes, read each affected file to verify consistency

    Inform the user that a multi-file fix was applied and which files were changed

Example: Renaming a prop on Button.astro from href to linkUrl, which requires updating every component that renders a <Button>.
Level 4: High-Risk Fix — User Confirmation Required

Trigger: The fix touches > 3 files, or changes > 30% of any single file, or requires an architectural change (Astro↔React, data file restructure, page composition change).

Action:

    Warn the user: "This fix affects [N] files and modifies > 30% of [file]. Before proceeding, I want to confirm the approach."

    Present the diagnosis: What is wrong, why, and the minimum fix needed

    Propose the least invasive option first: Can the problem be solved with a smaller change? If yes, propose that instead.

    If the large fix is necessary: Explain why the smaller option is insufficient and get explicit user confirmation

    After confirmation: Apply the fix and verify all affected files

Example: Converting TrustBar.astro from an Astro component to a React component because it now needs client-side interactivity (a scroll animation, for instance). This affects the import in index.astro, the client:* directive, and potentially the data flow.
Level 5: Failed Fix — Full Diagnosis Required

Trigger: A fix has been attempted twice and the problem persists.

Action:

    STOP. Do not attempt a third fix.

    Perform a complete diagnosis:

        Re-read the file(s) involved in their current state (after the two failed fixes)

        Re-read any error messages or user reports

        Re-read the relevant specification (Landing Plan, Visual System, data file)

        Identify what was wrong with the previous two attempts

    Present the diagnosis to the user: "The previous two fixes attempted [X] and [Y], but the problem persists because [root cause]. The issue is deeper than initially diagnosed — [explanation]. I recommend [different approach]."

    Wait for user confirmation before proceeding with the third attempt.

Why: Two failed fixes suggest the model does not understand the problem correctly. A third attempt without diagnosis is likely to fail again and risk further damage. Step back, re-analyze, and confirm understanding before acting.
7. COMMON FIX PATTERNS

The following patterns cover the most frequent types of fixes needed in this stack (Astro + React + TypeScript + Tailwind). Each pattern includes the typical symptom, the root cause, the diagnostic approach, and the correct fix.
Pattern 1: JSX Syntax Errors

Symptom: Build fails with "Unexpected token" or "Unterminated JSX contents"

Root causes:

    Unclosed JSX tag: <div className="..."> without </div>

    HTML comment in JSX: {/* <!-- comment --> */} — the <!-- is invalid inside JSX

    Self-closing tag without />: <img src="..."> instead of <img src="..." />

    Mismatched fragment: <> without </>

    Curly brace not closed: {condition && <element> without closing }

Diagnostic approach:

    Read the error message — it typically points to the file and line

    If the error line seems correct, look ABOVE it — JSX errors often report on the line AFTER the actual problem

    Check for unclosed tags by mentally matching each opening tag to its closing tag

    Check for HTML comments (a very common copy-paste error when converting HTML to JSX)

Fix approach: Add the missing closing tag, replace HTML comments with JSX comments, add /> to self-closing tags. Only change the specific line(s) with the error.

Example:

BEFORE (broken):  
<img src={service.image} alt={service.name}>  <!-- service photo -->  
  
AFTER (fixed):  
<img src={service.image} alt={service.name} />  {/* FIXED: Self-closing tag + JSX comment (QA-005) */}  

Pattern 2: Tailwind Classes Not Applying

Symptom: A style does not appear on the rendered page despite the correct Tailwind class being present in the code.

Root causes:

    Purge/content misconfiguration: The Tailwind content paths in tailwind.config.mjs do not cover the file where the class is used

    Typo in class name: text-ston-500 instead of text-stone-500

    Class conflict: Two conflicting classes on the same element — Tailwind resolves by source order, not specificity (e.g., text-white text-stone-500 — the latter wins if it appears later in the CSS)

    Dynamic class construction: className={"bg-" + color} — Tailwind cannot detect dynamically constructed class names at build time; the class must appear as a complete string literal

    Missing custom color in config: Using bg-accent when accent is not defined in tailwind.config.mjs theme.extend.colors

Diagnostic approach:

    Check if the class name is spelled correctly

    Check if the class exists in the Tailwind config (for custom colors/fonts/spacing)

    Check if the content paths in tailwind.config.mjs cover the file's path

    Check for class conflicts — search the element's class/className string for contradictory classes

    Check if the class is dynamically constructed — if so, it needs to be a complete literal string or added to the safelist

Fix approach:

    Typo: Correct the spelling

    Content path: Add the missing path to tailwind.config.mjs content array

    Class conflict: Remove the losing class

    Dynamic class: Replace with a ternary or object lookup that uses complete class strings: className={isDark ? "bg-[#022c22]" : "bg-stone-50"}

    Missing custom color: Add the color to tailwind.config.mjs theme.extend.colors

Example:

BEFORE (broken — dynamic class):  
<div className={`text-${theme === 'dark' ? 'white' : 'stone-900'}`}>  
  
AFTER (fixed — complete class strings):  
<div className={theme === 'dark' ? 'text-white' : 'text-stone-900'}>  {/* FIXED: Tailwind needs complete class literals (QA-008) */}  

Pattern 3: React Hydration Mismatches in Astro

Symptom: Console warning "Text content did not match" or "Hydration mismatch" in the browser; React component renders differently on server vs. client.

Root causes:

    Date/time rendering: new Date().toLocaleDateString() produces different output on server vs. client

    Window/document access: window.innerWidth or document.getElementById() in the initial render — these do not exist on the server

    Random values: Math.random() in the render produces different values on server vs. client

    Conditional rendering based on client state: {isClient && <Component />} where isClient is false on server and true on client

Diagnostic approach:

    Read the React component

    Search for window, document, navigator, localStorage, Date, Math.random in the render path

    Check if any state is initialized with a value that differs between server and client

    Check if useEffect is used correctly (it only runs on the client — initial render must match server)

Fix approach: Move client-only logic into useEffect. Use useState with a consistent initial value. If the component truly needs client-only rendering, use client:only="react" on the Astro side (but this is rarely the right answer — it skips SSR entirely).

Example:

BEFORE (hydration mismatch — window access in render):  
const isMobile = window.innerWidth < 768;  
return <div>{isMobile ? 'Mobile' : 'Desktop'}</div>;  
  
AFTER (fixed — useEffect for client-only detection):  
const [isMobile, setIsMobile] = useState(false);  // FIXED: Consistent initial value for SSR (QA-011)  
useEffect(() => {  
  setIsMobile(window.innerWidth < 768);  
}, []);  
return <div>{isMobile ? 'Mobile' : 'Desktop'}</div>;  

Pattern 4: Import Path Errors

Symptom: Build fails with "Module not found" or "Cannot find module"

Root causes:

    Typo in path: ../data/busines.ts instead of ../data/business.ts

    Wrong relative depth: ./data/business.ts from a component in src/components/sections/ — should be ../../data/business.ts

    Missing file extension: Astro requires .astro extension in imports; TypeScript files may or may not need .ts depending on config

    Case sensitivity: Header.astro vs header.astro — works on macOS (case-insensitive) but fails on Linux (case-sensitive, which is the deploy environment)

Diagnostic approach:

    Read the error message for the exact import path that failed

    Verify the target file exists at the expected path

    Count the directory levels between the importing file and the target file

    Check for case mismatches

Fix approach: Correct the import path. Only change the import statement — nothing else in the file.

Example:

BEFORE (wrong relative depth):  
import { businessInfo } from './data/business';  
  
AFTER (fixed — correct relative path from src/components/sections/):  
import { businessInfo } from '../../data/business';  // FIXED: Correct relative path (QA-002)  

Pattern 5: Missing or Incorrect TypeScript Types

Symptom: TypeScript error "Property 'X' does not exist on type 'Y'" or "Type 'X' is not assignable to type 'Y'"

Root causes:

    Missing field in interface: A component accesses service.iconName but the Service interface does not have an iconName field

    Wrong type: A component passes rating={4.8} (number) but the prop expects rating: string

    Missing optional marker: A field that can be undefined is not marked with ? in the interface

Diagnostic approach:

    Read the error message for the type and property involved

    Read the interface definition in types.ts

    Read the component that triggers the error

    Determine whether the interface needs updating or the component is using the wrong field name

Fix approach: If the interface is wrong, add the missing field (with ? if optional). If the component is wrong, use the correct field name. Only change the specific type or reference — do not restructure the entire interface.

Example:

BEFORE (missing field in interface):  
interface Service {  
  name: string;  
  description: string;  
  // iconName is missing  
}  
  
AFTER (fixed — add optional field):  
interface Service {  
  name: string;  
  description: string;  
  iconName?: string;  // FIXED: Added for icon rendering in ServiceCard (QA-014)  
}  

Pattern 6: Visual System Violations

Symptom: QA report (Skill #8) flags a Visual System anti-pattern in the code.

Root causes:

    rounded-lg instead of rounded-xl or rounded-2xl: The default Tailwind radius that reads as "I didn't think about this"

    shadow-md or shadow-lg on cards: Premium design uses background tint, not shadow

    bg-white as section background: Should be bg-stone-50 or bg-stone-100

    text-gray-* classes: Should be text-stone-* for warmth

    border-gray-* classes: Should be border-stone-*

    Gradient buttons: bg-gradient-to-r — template-era decoration

    Full-width buttons inside cards: The Wix/WordPress signature

Diagnostic approach:

    Read the QA report issue

    Read the component file

    Find the specific class(es) that violate the Visual System

    Read siteConfig.visualProfile to determine the correct profile-specific replacement value

Fix approach: Replace the violating class with the correct one from the active profile's Component Style Tokens. Only change the specific class — do not restructure the component.

Example:

BEFORE (Visual System violation — profile: Authority):  
<div className="bg-white rounded-lg shadow-md p-4">  
  
AFTER (fixed — Authority profile tokens):  
<div className="bg-stone-50 rounded p-5 border border-black/[0.12]">  // FIXED: Visual System compliance + Authority profile tokens (QA-017)  

Pattern 7: Missing or Incorrect client:* Directive

Symptom: A React component does not hydrate (interactive elements do not respond to clicks), or a component hydrates unnecessarily (ships JavaScript for a static component).

Root causes:

    Missing client:* directive: The React component is rendered in an Astro file without any client:* directive — Astro renders it as static HTML with no JavaScript

    Wrong directive: client:load on a below-the-fold component (should be client:visible), or client:visible on an above-the-fold component that needs immediate interactivity (should be client:load)

    client:only misuse: client:only="react" skips server rendering entirely — almost never correct for this stack

    Non-serializable props: Passing a function or a class instance as a prop to a React island — Astro cannot serialize these across the island boundary

Diagnostic approach:

    Read the parent Astro file that renders the React component

    Check the client:* directive against the component's position and priority

Fix approach:

    Astro component with interactivity: Convert to React .tsx with the appropriate client:* directive (this is a Level 4 escalation — architectural change)

    React component without client:*: Add the directive to the component tag in the parent .astro file

    Wrong client:* directive: Change to the correct one (see Skill #6 rules for directive selection)

    Non-serializable props: Refactor the prop to be a serializable value (string, number, boolean, plain object, array)

Example:

BEFORE (missing client directive — React component renders as static):  
<FAQItem question={faq.question} answer={faq.answer} />  
  
AFTER (fixed — add client:visible for below-fold component):  
<FAQItem client:visible question={faq.question} answer={faq.answer} />  <!-- FIXED: Added client:visible for hydration (QA-019) -->  

Pattern 8: Missing or Incorrect ARIA Attributes

Symptom: QA report (Skill #8) or A11y audit (Skill #9) flags missing ARIA attributes.

Root causes:

    Missing aria-expanded on toggle buttons (hamburger, FAQ accordion)

    Missing aria-controls that should reference the controlled element's id

    Missing aria-label on icon-only buttons or links

    Missing aria-live on dynamic content containers (form success message, error messages)

    Missing <label> with for attribute on form inputs

    Incorrect aria-hidden="true" on informative elements (should only be on decorative elements)

Diagnostic approach:

    Check the QA/A11y report for the specific issue ID

    Read the component to locate the element that needs the ARIA attribute

    Verify the referenced element (e.g., the id that aria-controls points to) exists

    Verify the dynamic behavior (e.g., aria-expanded should toggle between true and false)

Fix approach: Add the ARIA attribute to the correct element. If the attribute is dynamic (e.g., aria-expanded), wire it to the component's state. Only change the specific element and any related state logic.

Example:

BEFORE (missing aria-expanded on hamburger):  
<button onClick={toggleMenu} className="...">  
  
AFTER (fixed):  
<button  
  onClick={toggleMenu}  
  aria-expanded={isOpen}  // FIXED: Announce menu state to screen readers (AP-003)  
  aria-controls="mobile-menu"  
  className="..."  
>  

Pattern 9: Form Validation or Submission Issues

Symptom: Contact form does not validate, does not submit, or shows errors incorrectly.

Root causes:

    Missing onSubmit handler: The <form> tag has no onSubmit — the form submits as a full-page reload

    Missing e.preventDefault(): The submit handler does not prevent the default form submission behavior

    Validation logic error: A field's validation function always returns true or always returns false

    Missing required attribute on phone field: Phone is supposed to be required per Skill #6 Rule #29 but is not marked as required in the JSX

    Error messages not associated with inputs: Error text exists but is not linked to the input via aria-describedby or a <label> + id pair

    Success state not visible: Form submission succeeds but the success message is not rendered or is hidden

Diagnostic approach:

    Read the ContactForm.tsx component

    Trace the submit handler: onSubmit → preventDefault() → validation → state update → UI change

    Trace each field's validation: onBlur → validate → set error → display

    Verify the phone field has required attribute

    Verify the success state renders and is accessible (aria-live region)

Fix approach: Fix only the broken part of the form flow. Do not rewrite the entire ContactForm.tsx component for a single validation rule fix.

Example:

BEFORE (phone not required):  
<input  
  type="tel"  
  name="phone"  
  value={formData.phone}  
  onChange={handleChange}  
  className="..."  
/>  
  
AFTER (fixed — phone required):  
<input  
  type="tel"  
  name="phone"  
  required  // FIXED: Phone is required for local business lead capture (QA-021)  
  value={formData.phone}  
  onChange={handleChange}  
  className="..."  
/>  

Pattern 10: Data File Mismatches

Symptom: A component renders [REPLACE] placeholders, shows incorrect data, or fails to render data that exists in the research document.

Root causes:

    Data file not importing from research: The data file has [REPLACE] placeholders where real data should be

    Wrong field name: Component imports businessInfo.phone but the data file exports businessInfo.telephone

    Type mismatch in data: Data file exports a number but the component expects a string (e.g., Google rating as 4.8 vs "4.8")

    Data not updated after research correction: The research document was updated but the data file was not regenerated

Diagnostic approach:

    Read the component that renders the incorrect data

    Read the data file it imports from

    Read the research document section that contains the correct data

    Trace the data flow: research → data file → component → rendered output

Fix approach: Fix the data file to match the research document. Only change the specific field(s) that are wrong. Do NOT regenerate the entire data file for a single field correction.

Example:

BEFORE (wrong phone number in data file):  
phone: '303-555-0100',  // incorrect  
  
AFTER (fixed — matches research document):  
phone: '303-555-0142',  // FIXED: Corrected per research Section 1 (QA-001)  

Pattern 11: Cross-Variant Bug Propagation (NEW)

Symptom: A bug is found in one component variant (e.g., TestimonialsGrid.astro), and the same structural bug likely exists in other variants of the same component (TestimonialsHighlight.astro, TestimonialsMasonry.astro).

Root causes:

    Structural bugs are variant-agnostic: Missing ARIA attributes, incorrect heading levels, missing alt text, broken keyboard navigation — these are typically the same across all variants because they stem from the same architectural pattern

    Visual bugs are variant-specific: Layout issues, spacing problems, responsive breakpoints — these are unique to each variant's implementation

Diagnostic approach:

    Identify the bug type: structural (ARIA, semantics, data flow, types) or visual (layout, spacing, colors, responsive)

    If structural: list ALL variants of the affected component

    Read each variant file and check for the same bug

    Document which variants are affected

Fix approach:

    Structural bug: Fix ALL affected variants in a single multi-file fix. Document each variant separately.

    Visual bug: Fix ONLY the active variant. Note other variants as "not affected — different implementation."

Example:

## Fix: AP-008 — Missing aria-expanded on FAQ toggle buttons  
  
**Problem**: FAQ toggle buttons lack aria-expanded attribute  
**Root cause**: Structural — all FAQ variants use the same toggle pattern without ARIA state  
**Bug type**: Structural — applies to all variants  
**Profile**: Warmth (not relevant for this fix — structural, not visual)  
  
**Variants affected**:  
1. ✅ `FAQAccordion.tsx` (active variant) — FIXING  
2. ✅ `FAQCards.tsx` (inactive) — SAME BUG FOUND — FIXING  
3. ✅ `FAQTwoColumn.tsx` (inactive) — SAME BUG FOUND — FIXING  
  
**Files affected**: 3 files (all FAQ variants)  
  
---  
  
### File 1: `FAQAccordion.tsx` (active)  
  
**Before** (line ~34):  
<button onClick={() => toggle(index)} className="...">  
  
**After** (line ~34):  
<button  
  onClick={() => toggle(index)}  
  aria-expanded={openIndex === index}  // FIXED: ARIA state for screen readers (AP-008)  
  aria-controls={`faq-answer-${index}`}  // FIXED: Reference to controlled panel (AP-008)  
  className="..."  
>  
  
---  
  
### File 2: `FAQCards.tsx` (inactive — preventive fix)  
  
**Before** (line ~28):  
<button onClick={() => setOpen(i)} className="...">  
  
**After** (line ~28):  
<button  
  onClick={() => setOpen(i)}  
  aria-expanded={open === i}  // FIXED: Same structural issue as FAQAccordion (AP-008)  
  aria-controls={`faq-card-answer-${i}`}  // FIXED: Reference to controlled panel (AP-008)  
  className="..."  
>  
  
---  
  
### File 3: `FAQTwoColumn.tsx` (inactive — preventive fix)  
  
[same pattern]  

Rule for cross-variant propagation:
Bug Type	Active Variant	Inactive Variants	Action
Structural (ARIA, semantics, types)	Fix immediately	Scan + fix if same bug exists	Multi-file fix
Visual (layout, spacing, responsive)	Fix immediately	Do NOT touch	Single-file fix
Data flow (props, imports)	Fix immediately	Scan — may need interface update	Depends on scope
Pattern 12: Variation Fix — Template-Sameness (NEW)

Symptom: QA report (Skill #8) flags "template-sameness" — the landing page looks too similar to other generated landings.

Root causes:

    Same section sequence as previous landings

    Same hero variant as previous landings

    Same section variants as previous landings

    Same spacing/animation values despite different profile

Diagnostic approach:

    Read the QA report's Template-Sameness Check findings

    Read siteConfig to identify current selections: heroVariant, sectionVariantSelections, section sequence in index.astro

    Identify which parameters can be changed surgically without rewriting components

Fix approach — Surgical Variation Only:

Variation fixes are LIMITED to these surgical changes:
Change	File(s) Affected	Risk Level
Change section order	index.astro (reorder component imports)	Low
Change hero variant	siteConfig.heroVariant + index.astro (swap Hero component)	Medium
Change section variant	siteConfig.sectionVariantSelections + section file (swap variant component)	Medium
Change spacing tokens	global.css (CSS custom properties)	Low
Add a conditional section	siteConfig.conditionalSections + index.astro (add component)	Medium
Remove a conditional section	siteConfig.conditionalSections + index.astro (remove component)	Low

Escalation rule: If the QA report indicates that more than 3 surgical changes are needed to resolve template-sameness, the fix mode MUST escalate to the user:

    "This landing needs re-generation with a different profile/sequence, not surgical fixes. The template-sameness score indicates fundamental parameter choices (profile, hero variant, section sequence) need to change, which is more efficiently done by re-running Skills #3–6 with different inputs than by patching the current build. Recommend: re-run Skill #3 (Landing Planner) with explicit instructions to select a different section sequence template and hero variant."

Do NOT attempt to "fix" template-sameness by rewriting components. Template-sameness is a planning problem (Skill #3), not a build problem (Skill #6). The fix is to re-plan, not to re-build.
8. FIX VERIFICATION CHECKLIST

After applying any fix, the model MUST verify:
Compilation Verification

    All import paths in the modified file still resolve

    All props passed to child components match their expected types

    No TypeScript errors introduced (no new any, no missing type annotations)

    No JSX/HTML syntax errors (all tags closed, all braces matched)

Visual System Verification

    No rounded-lg introduced (use profile-specific card_radius token)

    No shadow-md or shadow-lg introduced (use profile-specific card_shadow token)

    No bg-white as section background (use bg-stone-50)

    No text-gray-* classes introduced (use text-stone-*)

    No border-gray-* classes introduced (use border-stone-*)

    No gradient buttons introduced

    No full-width buttons inside cards

    All accent color usage is for CTAs/highlights only

    Dark sections use bg-white/5 border-white/10 for cards

    All visual values match the active profile's Component Style Tokens (NEW)

Profile Consistency Verification (NEW)

    Fix values match siteConfig.visualProfile tokens

    card_radius matches profile (Precision: rounded-lg, Warmth: rounded-2xl, Authority: rounded, Energy: rounded-xl)

    button_radius matches profile

    Animation duration matches profile token

    Spacing values match profile's section_gap and content_max_width

    If fix introduces a new visual element, its styling is derived from profile tokens — not hardcoded

Variant Verification (NEW)

    If the fix is structural (ARIA, semantics, types), all variants of the component have been checked for the same bug

    If the fix is visual, only the active variant was modified

    If the fix changes a shared interface or type, all variants consuming that type still compile

    The active variant selection in siteConfig has not been accidentally changed

Dependency Verification

    No imports removed that are still used

    No components removed that are still referenced

    No data file fields removed that are still consumed

    No prop names changed without updating all consumers

Functional Verification

    The specific bug described by the user is now fixed

    No new bugs introduced by the fix

    If the fix affects a React component, the client:* directive is still correct

    If the fix affects a form, phone is still required and validation still works

    If the fix affects a link, the href still resolves correctly

    If the fix affects a tel: link, the phone number is still correct

9. FIX LOG

Every fix applied must be logged. This log is maintained across the entire conversation and serves as an audit trail for all post-build modifications.

Log Format:
Fix #	Issue ID	Category	File(s)	Lines Changed	Variants Affected	Description	Date
001	QA-003	A11y	Header.astro	~12	N/A	Added aria-label="Main navigation" to <nav>	[date]
002	AP-001	A11y	MobileMenu.tsx	~23, ~45	N/A	Added aria-expanded={isOpen} and focus return on close	[date]
003	AP-008	A11y-Variant	FAQAccordion.tsx, FAQCards.tsx, FAQTwoColumn.tsx	~34, ~28, ~31	All 3 FAQ variants	Added aria-expanded to all FAQ variant toggle buttons	[date]
004	QA-015	Visual-Profile	ServiceCard.astro	~18	N/A	Changed card radius from rounded-xl to rounded per Authority profile	[date]
005	QA-030	Variation	index.astro, siteConfig	~5, ~12	N/A	Swapped section order: Services↔WhyChooseUs to reduce template-sameness	[date]
006	QA-012	A11y-Motion	global.css	~8	N/A	Added prefers-reduced-motion media query	[date]

New columns vs original:

    Category: Now uses the expanded category system from Skill #8 and #9 (A11y, A11y-Variant, A11y-Texture, A11y-Motion, Visual-Profile, Perf-Font, Perf-CWV, Variation, Data, Compilation)

    Variants Affected: Documents which variants were touched — critical for cross-variant propagation tracking

Purpose of the log:

    Accountability: Every change is traceable to a specific issue

    Rollback reference: If a fix causes a regression, the log identifies exactly what changed

    Progress tracking: The user can see how many fixes have been applied and how many remain

    Cross-variant tracking: The log shows which variants have been fixed and which may still have known issues

    Final cleanup: After all fixes are verified, the // FIXED: comments can be removed and the log serves as the historical record

10. ENFORCEMENT

When any code modification is made in any context — whether triggered by a fix request, a QA issue, an a11y issue, or a user's ad-hoc change request — these rules apply:

    Surgical edits only. Never rewrite a file from scratch to fix a specific problem. If the problem is on line 47, only line 47 changes.

    Diagnose before operating. Identify the root cause. Do not treat symptoms.

    Read the profile before fixing visuals. Every visual fix must use values from the active profile's Component Style Tokens. Never hardcode visual values without checking the profile.

    Check variants before closing. Every structural fix must be checked against all variants of the affected component. A fix that only patches the active variant while leaving the same bug in inactive variants is incomplete.

    Mark all changes. Every modified line gets a // FIXED: comment with the issue ID.

    Verify after fixing. Run the Fix Verification Checklist mentally — including the new Profile Consistency and Variant Verification sections. If any check fails, address it before confirming the fix is complete.

    Maintain Visual System compliance. Every fix respects the Visual System (Skill #4). No fix may introduce a Visual System violation.

    Escalate when necessary. Multi-file fixes get listed before execution. High-risk fixes get user confirmation. Failed fixes get a full diagnosis before the third attempt. Template-sameness fixes that require > 3 surgical changes get escalated to re-planning.

    One fix per issue. Do not bundle unrelated changes. Do not "improve" code that is working correctly. Do not refactor during a bug fix.

    Log everything. Every fix is recorded in the Fix Log with category, variants affected, and description.

The purpose of Fix Mode is not to make the code "better" — it is to make the code correct. Correctness is achieved through precision, not through volume of change. A one-line fix that solves the problem is superior to a hundred-line rewrite that might solve the problem but might also introduce three new ones. Be the surgeon, not the demolisher. And now, be a surgeon who knows which scalpel to use for each patient — because a Warmth profile card and a Precision profile card need different tools, even when the incision is the same.