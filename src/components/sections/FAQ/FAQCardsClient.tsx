import { useState } from "react";

interface FAQCardData {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly softCta: string | null;
  readonly category: string;
}

interface FAQCardsProps {
  readonly faqs: readonly FAQCardData[];
}

const categoryIcons: Record<string, JSX.Element> = {
  objection: (
    <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  pricing: (
    <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  process: (
    <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  ),
  credibility: (
    <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
  "service-breadth": (
    <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
};

export default function FAQCardsClient({ faqs }: FAQCardsProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches; /* FIXED: Added prefers-reduced-motion check (AP-010) */

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        const icon = categoryIcons[faq.category] || categoryIcons.objection;

        return (
          <div
            key={faq.id}
            className="rounded-2xl bg-white border border-stone-200 shadow-[0_2px_8px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.04)] p-6 flex flex-col"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0 w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  {icon}
                </div>
                <h3 className="font-display text-base font-semibold text-stone-900">
                  {faq.question}
                </h3>
              </div>
          <button
            id={`faq-question-${faq.id}`} /* FIXED: Added id for aria-labelledby reference (AP-008) */
            onClick={() => handleToggle(faq.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-card-${faq.id}`}
                className="flex-shrink-0 mt-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  className={`text-stone-400 ${prefersReducedMotion ? "" : "transition-transform duration-300 ease-in-out"} ${isOpen ? "rotate-180" : "rotate-0"}`} /* FIXED: Conditional transition per prefers-reduced-motion (AP-010) */
                  aria-hidden="true"
                >
                  <path
                    d="M5 7.5L10 12.5L15 7.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

        <div
          id={`faq-card-${faq.id}`}
          role="region"
          aria-labelledby={`faq-question-${faq.id}`} /* FIXED: Missing aria-labelledby on region (AP-008) */
          style={prefersReducedMotion ? { display: isOpen ? "block" : "none" } : { /* FIXED: Instant display for reduced motion (AP-010) */
            maxHeight: isOpen ? "300px" : "0px",
            overflow: "hidden",
            transition: "max-height 300ms ease-in-out",
          }}
            >
              <p className="text-sm leading-relaxed text-stone-500 mt-3">
                {faq.answer}
              </p>
              {isOpen && faq.softCta && (
                <a
                  href="#contact"
                  className="mt-3 inline-block text-sm font-medium text-accent-hover hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" /* FIXED: amber-600/amber-500 → accent-hover/accent (AP-005) */
                >
                  {faq.softCta} &rarr;
                </a>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
