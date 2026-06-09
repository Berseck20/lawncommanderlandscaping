import { useState, useEffect, useRef, useCallback } from "react";

interface NavItem {
  readonly label: string;
  readonly href: string;
}

interface MobileMenuProps {
  readonly navItems: readonly NavItem[];
  readonly phone: string;
  readonly ctaLabel: string;
  readonly ctaHref: string;
}

export default function MobileMenu({
  navItems,
  phone,
  ctaLabel,
  ctaHref,
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstItemRef = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const lastItemRef = useRef<HTMLAnchorElement | HTMLButtonElement>(null);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const close = useCallback(() => {
    setIsOpen(false);
    toggleRef.current?.focus();
  }, []);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const mainEl = document.getElementById("main"); /* FIXED: Set aria-hidden on main content when menu open (AP-009) */
      const headerEl = document.querySelector("header");
      if (mainEl) mainEl.setAttribute("aria-hidden", "true");
      if (headerEl) headerEl.setAttribute("aria-hidden", "true");
      requestAnimationFrame(() => {
        firstItemRef.current?.focus();
      });
    } else {
      document.body.style.overflow = "";
      const mainEl = document.getElementById("main");
      const headerEl = document.querySelector("header");
      if (mainEl) mainEl.removeAttribute("aria-hidden");
      if (headerEl) headerEl.removeAttribute("aria-hidden");
    }
    return () => {
      document.body.style.overflow = "";
      const mainEl = document.getElementById("main");
      const headerEl = document.querySelector("header");
      if (mainEl) mainEl.removeAttribute("aria-hidden");
      if (headerEl) headerEl.removeAttribute("aria-hidden");
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        close();
      }

      if (e.key === "Tab" && isOpen && menuRef.current) {
        const focusable = menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, close]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        isOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !toggleRef.current?.contains(e.target as Node)
      ) {
        close();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, close]);

  const transitionClass = prefersReducedMotion
    ? ""
    : "transition-transform duration-300 ease-in-out";

  return (
    <div className="relative lg:hidden">
      <button
        ref={toggleRef}
        onClick={toggle}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        className="relative z-50 flex h-10 w-10 items-center justify-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-white"
          aria-hidden="true"
        >
          <line
            x1="3"
            y1="6"
            x2="21"
            y2="6"
            className={`${transitionClass} origin-center ${
              isOpen ? "translate-y-[6px] rotate-45" : ""
            }`}
          />
          <line
            x1="3"
            y1="12"
            x2="21"
            y2="12"
            className={`${transitionClass} ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <line
            x1="3"
            y1="18"
            x2="21"
            y2="18"
            className={`${transitionClass} origin-center ${
              isOpen ? "-translate-y-[6px] -rotate-45" : ""
            }`}
          />
        </svg>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60"
          aria-hidden="true"
          onClick={close}
        />
      )}

      <div
        ref={menuRef}
        className={`fixed inset-x-0 top-0 z-40 bg-[#1a1410] p-6 pt-20 shadow-xl ${
          prefersReducedMotion ? "" : "transition-all duration-300 ease-in-out"
        } ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <nav className="flex flex-col gap-1">
          {navItems.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              ref={i === 0 ? firstItemRef : undefined}
              onClick={close}
              className="block rounded-md px-4 py-3 text-lg font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {item.label}
            </a>
          ))}

          <a
            href={`tel:${phone.replace(/[^+\d]/g, "")}`}
            onClick={close}
            className="block rounded-md px-4 py-3 text-lg font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {phone}
          </a>
        </nav>

        <div className="mt-6 border-t border-white/10 pt-6">
          <a
            href={ctaHref}
            ref={lastItemRef}
            onClick={close}
            className="block w-full rounded-lg bg-accent px-6 py-3 text-center text-lg font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent" /* FIXED: bg-amber-600 → bg-accent, hover:bg-amber-700 → hover:bg-accent-hover, ring-amber-500 → ring-accent (QA-035/AP-018) */
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
