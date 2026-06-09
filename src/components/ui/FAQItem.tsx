import { useRef, useEffect, useState } from "react";

interface FAQItemProps {
  question: string;
  answer: string;
  id: string; /* FIXED: Added id prop to use faq.id instead of question text for IDs (QA-040) */
  isOpen: boolean;
  onToggle: () => void;
  theme?: "dark" | "light";
  softCta?: string;
}

const questionId = (id: string) => `faq-q-${id}`;
const answerId = (id: string) => `faq-a-${id}`;

export default function FAQItem({
  question,
  answer,
  id,
  isOpen,
  onToggle,
  theme = "dark",
  softCta,
}: FAQItemProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState(0);
  const itemId = id; /* FIXED: Use faq.id directly instead of generating from question text (QA-040) */

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (contentRef.current) {
      setMaxHeight(contentRef.current.scrollHeight);
    }
  }, [isOpen, answer, softCta]);

  const questionTextColor =
    theme === "dark" ? "text-white" : "text-stone-900";
  const borderColor =
    theme === "dark" ? "border-white/10" : "border-stone-200";
  const answerTextColor =
    theme === "dark" ? "text-stone-300" : "text-stone-600";
  const chevronColor = theme === "dark" ? "text-stone-400" : "text-stone-500";

  const transitionStyle = prefersReducedMotion
    ? undefined
    : {
        maxHeight: isOpen ? `${maxHeight}px` : "0px",
        transition: "max-height 300ms ease-in-out",
        overflow: "hidden",
      };

  const instantStyle = prefersReducedMotion
    ? {
        display: isOpen ? "block" : "none",
      }
    : undefined;

  return (
    <div className={borderColor + " border-b"}>
      <button
        id={questionId(itemId)}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={answerId(itemId)}
        className={`flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${questionTextColor}`} /* FIXED: ring-amber-500 → ring-accent (AP-018) */
      >
        <h3 className="text-lg font-semibold">{question}</h3> {/* FIXED: <span> → <h3> for heading hierarchy (AP-006) */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          className={`${chevronColor} flex-shrink-0 ${
            prefersReducedMotion ? "" : "transition-transform duration-300 ease-in-out"
          } ${isOpen ? "rotate-180" : "rotate-0"}`}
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
        id={answerId(itemId)}
        role="region"
        aria-labelledby={questionId(itemId)}
        style={prefersReducedMotion ? instantStyle : transitionStyle}
        className={prefersReducedMotion ? "" : ""}
      >
        <div ref={contentRef} className="pb-5">
          <p className={`text-lg leading-relaxed pr-8 ${answerTextColor}`}>{answer}</p> {/* FIXED: Added text-lg per Visual System FAQ answer text spec (QA-009) */}
          {isOpen && softCta && (
            <a
              href="#contact"
              className="mt-3 inline-block text-sm font-medium text-accent-hover hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" /* FIXED: amber-600/amber-500 → accent-hover/accent + ring-amber-500 → ring-accent (AP-005/AP-018) */
            >
              {softCta} &rarr;
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
