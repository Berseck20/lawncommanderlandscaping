import { useState } from "react";
import FAQItem from "./FAQItem";

interface FAQ {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
  readonly softCta?: string;
}

interface FAQAccordionProps {
  readonly faqs: readonly FAQ[];
  readonly theme?: "dark" | "light";
}

export default function FAQAccordion({
  faqs,
  theme = "dark",
}: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="mx-auto max-w-3xl">
      {faqs.map((faq) => (
        <FAQItem
          key={faq.id}
          id={faq.id} /* FIXED: Pass faq.id so FAQItem uses it for ARIA IDs instead of question text (QA-040) */
          question={faq.question}
          answer={faq.answer}
          isOpen={openId === faq.id}
          onToggle={() => handleToggle(faq.id)}
          theme={theme}
          softCta={faq.softCta}
        />
      ))}
    </div>
  );
}
