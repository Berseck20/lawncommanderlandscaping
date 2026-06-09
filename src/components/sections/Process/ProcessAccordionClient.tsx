import { useState } from "react";

interface ProcessStepData {
  readonly id: string;
  readonly step: number;
  readonly title: string;
  readonly description: string;
}

interface ProcessAccordionProps {
  readonly steps: readonly ProcessStepData[];
}

export default function ProcessAccordionClient({ steps }: ProcessAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches; /* FIXED: Added prefers-reduced-motion check (AP-011) */

  const handleToggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div>
      {steps.map((step, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={step.id} className="border-b border-stone-200">
            <button
              onClick={() => handleToggle(index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="flex items-center gap-4">
                <span className="text-2xl font-bold text-accent/40">
                  {String(step.step).padStart(2, "0")}
                </span>
                <span className="text-lg font-semibold text-stone-900">
                  {step.title}
                </span>
              </span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                className={`text-stone-500 shrink-0 ${prefersReducedMotion ? "" : "transition-transform duration-300 ease-in-out"} ${isOpen ? "rotate-180" : "rotate-0"}`} /* FIXED: Conditional transition per prefers-reduced-motion (AP-011) */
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
        <div
          style={prefersReducedMotion ? { display: isOpen ? "block" : "none" } : { /* FIXED: Instant display for reduced motion (AP-011) */
            maxHeight: isOpen ? "200px" : "0px",
            overflow: "hidden",
            transition: "max-height 300ms ease-in-out",
          }}
            >
              <p className="pb-5 text-stone-500 leading-relaxed pl-14">
                {step.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
